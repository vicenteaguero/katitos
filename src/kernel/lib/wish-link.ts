export function validLink(value: string) {
  const text = value.trim();
  if (!text) return null;
  try {
    if (/[\s\\]/.test(text)) return null;
    const bareHost = /^(?:[\p{L}\p{N}-]+\.)+[\p{L}]{2,}(?::\d+)?(?:[/?#]|$)/iu;
    if (!/^https?:\/\//i.test(text) && !bareHost.test(text)) return null;
    const url = new URL(/^https?:\/\//i.test(text) ? text : 'https://' + text);
    if (
      !['https:', 'http:'].includes(url.protocol) ||
      url.username ||
      url.password
    )
      return null;
    return url.href;
  } catch {
    return null;
  }
}
