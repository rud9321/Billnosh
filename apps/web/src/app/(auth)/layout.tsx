import { WireframeBanner } from "@/components/common/wireframe-banner";

export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-dvh bg-bn-paper">
      <WireframeBanner />
      <div className="flex min-h-[calc(100dvh-2.25rem)] items-center justify-center px-4 py-10">
        <div className="w-full max-w-lg">{children}</div>
      </div>
    </div>
  );
}
