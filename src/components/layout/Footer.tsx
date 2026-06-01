import { Container } from "@/components/ui/Container";
import Link from "next/link";

const footerLinks = {
  Produk: [
    { label: "POS", href: "#produk" },
    { label: "Inventory", href: "#produk" },
    { label: "Analytics", href: "#produk" },
    { label: "Multi Outlet", href: "#produk" },
  ],
  Perusahaan: [
    { label: "Tentang", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Karir", href: "#" },
    { label: "Kontak", href: "#" },
  ],
  Legal: [
    { label: "Privasi", href: "#" },
    { label: "Syarat & Ketentuan", href: "#" },
    { label: "Keamanan", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-16 lg:py-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-accent">
                <span className="text-sm font-bold text-white">S</span>
              </div>
              <span className="text-lg font-semibold text-white">Sare POS</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-500">
              Platform operasional cloud untuk coffee shop, cafe, retail, dan
              UMKM modern di Indonesia.
            </p>
            <p className="mt-8 text-xs text-zinc-600">
              © {new Date().getFullYear()} Sare POS. All rights reserved.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <p className="text-sm font-medium text-white">{title}</p>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-500 transition-colors hover:text-zinc-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-zinc-600">
            Dibuat dengan ❤️ untuk bisnis Indonesia
          </p>
          <div className="flex gap-6">
            {["Twitter", "Instagram", "LinkedIn"].map((social) => (
              <Link
                key={social}
                href="#"
                className="text-xs text-zinc-600 transition-colors hover:text-zinc-400"
              >
                {social}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
