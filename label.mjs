export const releaseLabel = 'sandbox-f-910-t02';

export function renderPage(label = releaseLabel) {
  if (!/^sandbox-[a-z0-9-]+$/.test(label)) {
    throw new TypeError('Invalid synthetic release label');
  }
  return `<!doctype html><meta charset="utf-8"><title>Synthetic Sandbox</title><p>${label}</p>`;
}
