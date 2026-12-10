import { ViewTransition, type ReactNode } from 'react';

export default function RouteFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <ViewTransition name="akter-page" share="route-swap">
      <main className={className} id="content">{children}</main>
    </ViewTransition>
  );
}
