import { forwardRef } from 'react';
import Button from '@mui/material/Button';
import type { ButtonProps } from '@mui/material/Button';

export interface AppButtonProps extends ButtonProps {
  /** Shows a spinner, disables interaction and keeps layout stable while an async action runs. */
  loading?: boolean;
  /** Where the loading indicator is rendered relative to the label. */
  loadingPosition?: 'start' | 'end' | 'center';
}

/**
 * Standard button for the whole app. Wraps MUI Button and enforces consistent
 * defaults; supports all MUI Button props (variant, color, size, startIcon,
 * endIcon, fullWidth, href, ...) plus a `loading` state.
 *
 * Typical usage:
 *   <AppButton variant="contained">Save</AppButton>
 *   <AppButton variant="outlined" size="small" startIcon={<AddIcon />}>Create</AppButton>
 *   <AppButton loading={isSaving} onClick={handleSave}>Save changes</AppButton>
 */
export const AppButton = forwardRef<HTMLButtonElement, AppButtonProps>(function AppButton(
  { loading = false, loadingPosition = 'center', disabled, children, ...rest },
  ref,
) {
  return (
    <Button
      ref={ref}
      disabled={disabled || loading}
      loading={loading}
      loadingPosition={loadingPosition}
      {...rest}
    >
      {children}
    </Button>
  );
});
