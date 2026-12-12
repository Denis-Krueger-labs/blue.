export const moduleCounts = [1, 2, 4, 6, 8] as const;
export type ModuleCount = (typeof moduleCounts)[number];

export const eventTypes = ['Privat', 'Öffentlich'] as const;
export type EventType = (typeof eventTypes)[number];

export const addonOptions = [
  'Wetterschutz', 'Sichtschutz', 'Ticketing', 'Toiletten',
  'Sitzflächen', 'Bühne', 'Ton- und Lichttechnik', 'Sonstiges',
] as const;
export type Addon = (typeof addonOptions)[number];

export type ProjectRequest = {
  name: string;
  eventType: EventType;
  count: ModuleCount;
  addons: Addon[];
  other: string;
};

export function isRequestComplete(request: ProjectRequest): boolean {
  return Boolean(request.name.trim()) &&
    (!request.addons.includes('Sonstiges') || Boolean(request.other.trim()));
}

export function createProjectEmail(request: ProjectRequest) {
  const name = request.name.trim().replace(/\s+/g, ' ');
  const selected = addonOptions
    .filter((addon) => request.addons.includes(addon))
    .map((addon) => addon === 'Sonstiges' ? `Sonstiges: ${request.other.trim()}` : addon);

  const subject = `Projektanfrage – ${name || 'Veranstaltung'}`;
  const body = [
    'Guten Tag liebes blue.-Team,', '',
    'ich möchte folgende Veranstaltung unverbindlich anfragen:', '',
    `Veranstaltungsname: ${name}`,
    `Veranstaltungsart: ${request.eventType}`,
    `Plattformgröße: ${request.count} ${request.count === 1 ? 'Modul' : 'Module'}`, '',
    'Gewünschte Zusatzausstattung:',
    ...(selected.length ? selected.map((addon) => `- ${addon}`) : ['Keine']), '',
    'Ich freue mich auf Ihre Rückmeldung.', '', 'Mit freundlichen Grüßen',
  ].join('\n');
  return { subject, body };
}
