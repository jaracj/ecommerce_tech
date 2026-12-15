const messages = {
  "auth/invalid-email": "El email no es válido.",
  "auth/missing-password": "Ingresá una contraseña.",
  "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
  "auth/email-already-in-use": "Ya existe una cuenta con ese email.",
  "auth/invalid-credential": "Email o contraseña incorrectos.",
  "auth/user-not-found": "Email o contraseña incorrectos.",
  "auth/wrong-password": "Email o contraseña incorrectos.",
  "auth/too-many-requests": "Demasiados intentos. Intentá más tarde.",
  "auth/network-request-failed": "Error de conexión. Verificá tu internet.",
};

export const getAuthErrorMessage = (error) =>
  messages[error.code] || "Ocurrió un error. Intentá nuevamente.";