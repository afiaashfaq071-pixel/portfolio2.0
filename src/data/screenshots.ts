/**
 * Real screenshots live in src/assets/screenshots/ and are named after the project id
 * (e.g. supermart.jpg, atmosphere.png). They are bundled with the site, so there is no
 * dependency on an outside screenshot service. Projects without a file show a plain tile.
 */
const files = import.meta.glob<string>('../assets/screenshots/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const BY_ID = new Map<string, string>(
  Object.entries(files).map(([path, url]) => [(path.split('/').pop() ?? '').replace(/\.[^.]+$/, ''), url]),
);

export function getScreenshot(projectId: string): string | undefined {
  return BY_ID.get(projectId);
}
