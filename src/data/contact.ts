// Bestehende Adresse des Prototyps. Vor Veröffentlichung bestätigen.
export const contactEmail = 'concept@blue-project.com';

export function createMailto(subject: string, body: string): string {
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))}`;
}
