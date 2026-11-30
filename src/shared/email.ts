// Shared e-mail check used by the sign-up and invitation flows.
export const EMAIL_PATTERN = /.+@.+/;

export function isEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value);
}
