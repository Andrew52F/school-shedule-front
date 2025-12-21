// Универсальная функция декодирования JWT payload (работает и в Edge, и в Node.js)
function decodeJwtPayload(
  token: string | undefined,
): Record<string, any> | null {
  if (!token) return null;

  try {
    const payloadBase64 = token.split(".")[1];
    if (!payloadBase64) return null;

    // Правильно обрабатываем base64url → base64
    const normalizedBase64 = payloadBase64
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    // Дополняем паддинг, если нужно
    const paddedBase64 = normalizedBase64.padEnd(
      normalizedBase64.length + ((4 - (normalizedBase64.length % 4)) % 4),
      "=",
    );

    // Декодируем в Node.js / Edge (Buffer — работает везде)
    const jsonPayload = Buffer.from(paddedBase64, "base64").toString("utf-8");

    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error("Failed to decode JWT:", error);
    return null;
  }
}

// Проверка, истёк ли токен
export function isTokenExpired(token: string | undefined): boolean {
  const payload = decodeJwtPayload(token);
  if (!payload) return true;

  const exp = payload.exp;
  if (typeof exp !== "number") return true;

  const now = Math.floor(Date.now() / 1000);
  return now >= exp;
}
