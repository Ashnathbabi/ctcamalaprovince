const UPPERCASE = /[A-Z]/;
const LOWERCASE = /[a-z]/;
const NUMBER = /\d/;
const SPECIAL = /[^A-Za-z0-9]/;

export function passwordChangeError(newPassword, confirmPassword) {
  if (typeof newPassword !== "string" || typeof confirmPassword !== "string") {
    return "New password and confirmation do not match.";
  }

  if (newPassword !== confirmPassword) {
    return "New password and confirmation do not match.";
  }

  if (newPassword.length < 8 || newPassword.length > 72) {
    return "New password must be 8 to 72 characters.";
  }

  if (
    !UPPERCASE.test(newPassword) ||
    !LOWERCASE.test(newPassword) ||
    !NUMBER.test(newPassword) ||
    !SPECIAL.test(newPassword)
  ) {
    return "New password must include an uppercase letter, a lowercase letter, a number, and a special character.";
  }

  return "";
}
