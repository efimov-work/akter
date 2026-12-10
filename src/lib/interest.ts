export function requestHref(interest: string) {
  return `/contacts?${new URLSearchParams({ interest })}#lead`;
}
