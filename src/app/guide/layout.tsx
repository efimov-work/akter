import './guide.css';

export default function GuideLayout({ children }: { children: React.ReactNode }) {
  return <div className="guide site-inner">{children}</div>;
}
