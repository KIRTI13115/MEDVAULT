export function parseError(err) {
  if (!err.response) return "Server not reachable. Please try again.";

  const data = err.response.data;
  let raw = data.detail || data.message || data.error || "";

  // If detail is array
  if (Array.isArray(raw)) raw = raw[0].msg;

  raw = raw.toString().toLowerCase();

  // Custom mappings
  if (raw.includes("already") || raw.includes("exists"))
    return "A user with this email already exists.";
  
  if (raw.includes("not found"))
    return "No account found with this email.";

  if (raw.includes("invalid credentials"))
    return "Incorrect email or password.";

  if (raw.includes("password"))
    return "Password must meet minimum security requirements.";

  if (raw.includes("email"))
    return "Please enter a valid email address.";

  return data.detail || "Something went wrong. Please try again.";
}
