export const email = 'di.wang@zeeyatech.com';

export function composeEmail(subject: string, body: string) {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${email}?${params.toString().replace(/\+/g, '%20')}`;
}
