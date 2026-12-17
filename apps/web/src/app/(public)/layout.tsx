export default function PublicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="min-h-dvh bg-bn-paper text-bn-ink">{children}</div>;
}
