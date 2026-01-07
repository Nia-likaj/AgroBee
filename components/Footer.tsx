import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <div className="font-semibold text-(--primary-dark)">AgroBee.al</div>
            <p className="mt-2 text-sm text-black/65">
              Platformë për treg online, grante/subvencione, trajnime dhe rrjetim profesional në bujqësi.
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold text-(--primary-dark)">Navigim</div>
            <div className="mt-3 grid gap-2 text-sm">
              <Link className="text-black/65 hover:text-black" href="/farms">Fermat</Link>
              <Link className="text-black/65 hover:text-black" href="/blog">Blog</Link>
              <Link className="text-black/65 hover:text-black" href="/about">Rreth nesh</Link>
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold text-(--primary-dark)">Kontakt</div>
            <p className="mt-3 text-sm text-black/65">Email: info@agrobee.al</p>
            <p className="mt-1 text-sm text-black/65">Tiranë, Shqipëri</p>
          </div>
        </div>

        <div className="mt-8 text-xs text-black/50">
          © {new Date().getFullYear()} AgroBee. Të gjitha të drejtat e rezervuara.
        </div>
      </div>
    </footer>
  );
}
