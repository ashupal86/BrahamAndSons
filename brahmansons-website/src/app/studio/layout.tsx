import type { Metadata } from "next";

// The Studio is its own root layout so it never renders inside the public site shell.
export const metadata: Metadata = {
  title: "Content Studio | Braham & Sons",
  robots: { index: false, follow: false },
};

export default function StudioLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
