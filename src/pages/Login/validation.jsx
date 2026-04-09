export const validateEmail = (value) => {
  if (!value) return "Email is required";
  if (!value.includes("@")) return "Email must contain @";
  if (!value.includes(".")) return "Email must contain a dot (.)";
  if (!value.endsWith(".com")) return "Email should end with .com";

  return "";
};