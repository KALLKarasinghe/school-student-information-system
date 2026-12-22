const AUTH_UNAVAILABLE_MESSAGE =
  "Sign-in is not connected yet. Please contact your school administrator.";

export async function login(_credentials) {
  await new Promise((resolve) => window.setTimeout(resolve, 450));
  throw new Error(AUTH_UNAVAILABLE_MESSAGE);
}
