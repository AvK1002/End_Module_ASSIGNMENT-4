export function uniqueEmail(baseEmail) {
  const [local, domain] = String(baseEmail).split('@');
  return `${local}.${Date.now()}@${domain || 'example.test'}`;
}
