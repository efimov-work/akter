export function requestHref(interest?: string) {
  const query = interest ? `?${new URLSearchParams({ interest })}` : '';
  return `/contacts${query}`;
}
