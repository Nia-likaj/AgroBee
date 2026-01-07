import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 pt-10 pb-10 md:pt-16">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border bg-white/65 px-3 py-1 text-xs font-medium text-black/70">
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: "linear-gradient(90deg, var(--accent), var(--primary))" }}
            />
            Marketplace • Grante • Trajnime • Financim
          </div>

          <h1 className="text-5xl font-bold text-(--primary-dark)">
            AgroBee: një platformë e vetme për{" "}
            <span className="underline decoration-(--accent) decoration-4 underline-offset-4">
              fermerët shqiptarë
            </span>
            .
          </h1>

          <p className="text-lg text-(--primary-dark)">
            Shitje online B2C/B2B, asistencë për grante/subvencione, trajnime në shqip dhe rrjetim me ekspertë.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm"
              style={{ background: "linear-gradient(90deg, var(--primary), var(--accent))" }}
            >
              Krijo llogari
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-xl border bg-white/65 px-5 py-3 text-sm font-semibold hover:bg-white transition"
            >
              Hyr
            </Link>
            <Link
              href="/farms"
              className="inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-(--primary-dark) hover:underline"
            >
              Shiko fermat
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Stat label="Marketplace" value="B2C + B2B" />
            <Stat label="Grante" value="IPARD / AZHBR" />
            <Stat label="Trajnime" value="Online" />
          </div>
        </div>

        <div className="relative">
          <div className="glass rounded-3xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-black/55">Fusha • Monitorim</div>
                <div className="text-lg font-semibold text-(--primary-dark)">Panel demo</div>
                <div className="text-xs text-black/55">Pamje dinamike si në inspirim</div>
              </div>
              <span className="rounded-full border bg-white/70 px-3 py-1 text-xs font-semibold text-(--primary-dark)">
                Live
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Metric title="Plant Health" value="94%" />
              <Metric title="Humidity" value="75%" />
            </div>

            <div className="mt-4 glass rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-(--primary-dark)">Growth rate</div>
                <div className="text-xs text-black/55">Java</div>
              </div>

              <div className="mt-3 grid grid-cols-7 gap-2 items-end">
                {[42, 56, 34, 62, 48, 70, 58].map((h, i) => (
                  <div key={i} className="w-full rounded-lg border bg-white/70 overflow-hidden">
                    <div
                      className="rounded-lg"
                      style={{
                        height: `${h}px`,
                        background: "linear-gradient(180deg, var(--accent), var(--primary))",
                      }}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-3 text-xs text-black/55">
                UI demo. Më pas e lidhim me të dhëna reale.
              </div>
            </div>
          </div>

          <div className="absolute -bottom-4 -left-4 hidden md:block">
            <div className="glass rounded-2xl px-4 py-3 shadow-sm">
              <div className="text-xs text-black/55">Zona e përdoruesit</div>
              <div className="text-sm font-semibold text-(--primary-dark)">
                Favorites + Blog feed
              </div>
            </div>
          </div>

          <div className="absolute -top-4 -right-4 hidden md:block">
            <div className="glass rounded-2xl px-4 py-3 shadow-sm">
              <div className="text-xs text-black/55">Ekspertë</div>
              <div className="text-sm font-semibold text-(--primary-dark)">
                Agronomë & specialistë
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="text-xs text-black/55">{label}</div>
      <div className="mt-1 text-sm font-semibold text-(--primary-dark)">{value}</div>
    </div>
  );
}

function Metric({ title, value }: { title: string; value: string }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="text-xs text-black/55">{title}</div>
      <div className="mt-1 text-lg font-semibold text-(--primary-dark)">{value}</div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full border bg-white/70">
        <div
          className="h-full rounded-full"
          style={{
            width: value,
            background: "linear-gradient(90deg, var(--accent), var(--primary))",
          }}
        />
      </div>
    </div>
  );
}
