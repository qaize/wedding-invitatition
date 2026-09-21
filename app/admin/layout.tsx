"use client";

// app/admin/layout.tsx
// Layout khusus halaman admin.
// Set data-page="admin" di <html> agar CSS tema override TIDAK berlaku di admin,
// sehingga warna Tailwind biru standar tetap dipakai di dashboard admin.

import { useEffect } from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.setAttribute("data-page", "admin");
    return () => {
      document.documentElement.removeAttribute("data-page");
    };
  }, []);

  return <>{children}</>;
}
