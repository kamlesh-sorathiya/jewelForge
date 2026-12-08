import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { readFileSync, writeFileSync } from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { fileURLToPath } from 'node:url';

const EQUIPMENT_FILE = fileURLToPath(new URL('./src/mocks/equipment.ts', import.meta.url));
const OPERATORS_FILE = fileURLToPath(new URL('./src/mocks/operators.ts', import.meta.url));
const VALID_STATUSES = new Set(['Free', 'Operational', 'Error', 'Critical', 'Maintenance']);

function serialize(value: unknown, indent: number): string {
  const pad = ' '.repeat(indent);
  if (value === null) return 'null';
  if (typeof value === 'string') return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  if (Array.isArray(value)) {
    if (value.length === 0) return '[]';
    const items = value.map((entry) => `${' '.repeat(indent + 2)}${serialize(entry, indent + 2)}`);
    return `[\n${items.join(',\n')}\n${pad}]`;
  }
  const fields = Object.entries(value as Record<string, unknown>)
    .map(([key, entry]) => `${' '.repeat(indent + 2)}${key}: ${serialize(entry, indent + 2)}`);
  return `{\n${fields.join(',\n')}\n${pad}}`;
}

function updateEquipmentFile(item: Record<string, unknown>) {
  const lines = readFileSync(EQUIPMENT_FILE, 'utf8').split('\n');
  const idLine = lines.findIndex((line) => line.trimStart().startsWith('id: ') && line.includes(`'${item.id}'`));
  if (idLine === -1) throw new Error(`Equipment ${String(item.id)} not found in mock file.`);
  const openBrace = idLine - 1;
  if (lines[openBrace] !== '  {') throw new Error('Unexpected mock file format.');
  // Equipment entries sit at two-space indent; nested objects (e.g. recentEvents)
  // close deeper, so match the item-level closing brace exactly.
  let closeBrace = -1;
  for (let i = idLine; i < lines.length; i += 1) {
    if (lines[i] === '  },' || lines[i] === '  }') { closeBrace = i; break; }
  }
  if (closeBrace === -1) throw new Error('Could not locate the end of the equipment entry.');
  const serialized = serialize(item, 2).split('\n');
  const replacement = [`  ${serialized[0]}`, ...serialized.slice(1, -1), `${serialized[serialized.length - 1]},`];
  lines.splice(openBrace, closeBrace - openBrace + 1, ...replacement);
  writeFileSync(EQUIPMENT_FILE, lines.join('\n'));
}

function serializeInline(item: Record<string, unknown>): string {
  const fields = Object.entries(item).map(([key, value]) => `${key}: ${serialize(value, 0)}`);
  return `{ ${fields.join(', ')} }`;
}

function updateOperatorFile(item: Record<string, unknown>) {
  const lines = readFileSync(OPERATORS_FILE, 'utf8').split('\n');
  const index = lines.findIndex((line) => line.trimStart().startsWith('{') && line.includes(`id: '${item.id}'`));
  if (index === -1) throw new Error(`Operator ${String(item.id)} not found in mock file.`);
  lines[index] = `  ${serializeInline(item)},`;
  writeFileSync(OPERATORS_FILE, lines.join('\n'));
}

function readJsonBody(req: IncomingMessage, onBody: (raw: string) => void) {
  let raw = '';
  req.on('data', (chunk: Buffer) => { raw += chunk; });
  req.on('end', () => onBody(raw));
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

// Dev-server only endpoint that persists equipment mutations back into the mock .ts file.
function mockDataPlugin(): Plugin {
  return {
    name: 'forgeops-mock-data',
    configureServer(server) {
      server.middlewares.use('/api/mocks/equipment', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end();
          return;
        }
        readJsonBody(req, (raw) => {
          try {
            const item: unknown = JSON.parse(raw);
            if (!item || typeof item !== 'object' || typeof (item as { id?: unknown }).id !== 'string'
              || !VALID_STATUSES.has((item as { status?: unknown }).status as string)) {
              throw new Error('Invalid equipment payload.');
            }
            updateEquipmentFile(item as Record<string, unknown>);
            sendJson(res, 200, { ok: true });
          } catch (error) {
            sendJson(res, 400, { ok: false, error: error instanceof Error ? error.message : 'Update failed.' });
          }
        });
      });
      server.middlewares.use('/api/mocks/operators', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end();
          return;
        }
        readJsonBody(req, (raw) => {
          try {
            const item: unknown = JSON.parse(raw);
            if (!item || typeof item !== 'object' || typeof (item as { id?: unknown }).id !== 'string'
              || typeof (item as { equipmentId?: unknown }).equipmentId !== 'string') {
              throw new Error('Invalid operator payload.');
            }
            updateOperatorFile(item as Record<string, unknown>);
            sendJson(res, 200, { ok: true });
          } catch (error) {
            sendJson(res, 400, { ok: false, error: error instanceof Error ? error.message : 'Update failed.' });
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), mockDataPlugin()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test-setup.ts',
    css: true,
  },
});
