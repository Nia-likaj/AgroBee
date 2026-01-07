import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Background like the inspiration: green gradients + soft field vibe */}
      <div
        className="relative overflow-hidden"
        style={{
          background:
            "radial-gradient(1200px 600px at 20% 10%, rgba(139,195,74,0.35), transparent 55%)," +
            "radial-gradient(1000px 600px at 85% 25%, rgba(31,122,58,0.22), transparent 55%)," +
            "linear-gradient(180deg, rgba(246,251,246,1) 0%, rgba(221,238,219,1) 70%, rgba(246,251,246,1) 100%)",
        }}
      >
        <div className="absolute inset-0 bg-grid opacity-[0.35]" />

        {/* HERO */}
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

              <h1 className="mt-4 text-3xl font-semibold leading-tight text-(--primary-dark) md:text-5xl">
                AgroBee: një platformë e vetme për{" "}
                <span className="underline decoration-(--accent) decoration-4 underline-offset-4">
                  fermerët shqiptarë
                </span>
                .
              </h1>

              <p className="mt-4 text-base leading-relaxed text-black/70 md:text-lg">
                Shitje online B2C/B2B, asistencë për grante/subvencione, trajnime në shqip dhe rrjetim me ekspertë e
                institucione financiare.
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

            {/* App-like preview cards (similar to your screenshots) */}
            <div className="relative">
              <div className="glass rounded-3xl p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-black/55">Fusha • Monitorim</div>
                    <div className="text-lg font-semibold text-(--primary-dark)">Basil plant</div>
                    <div className="text-xs text-black/55">Gjendja në kohë reale (demo UI)</div>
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
                    UI demo për pamje dinamike (si në inspirim).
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
      </div>

      {/* FEATURES (cards) */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-(--primary-dark)">Çfarë ofron AgroBee?</h2>
            <p className="mt-2 text-black/70">
              Një ekosistem i integruar: treg online + grante + edukim + financim + këshillim.
            </p>
          </div>
          <Link href="/about" className="hidden sm:inline text-sm font-semibold hover:underline">
            Më shumë
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Feature
            title="Treg online (B2C + B2B)"
            desc="Fermerët listojnë produkte; konsumatorët dhe bizneset blejnë drejtpërdrejt."
          />
          <Feature
            title="Aplikim i asistuar për grante"
            desc="IPARD/AZHBR: checklist, dokumentacion, plan-biznes dhe suport teknik."
          />
          <Feature
            title="Trajnime & edukim rural"
            desc="Kurse në shqip për rritje prodhimi, financa, marketing dhe transformim digjital."
          />
          <Feature
            title="Qasje në financime"
            desc="Ndërlidhje me banka dhe institucione mikrofinanciare për kredi të përshtatura."
          />
          <Feature
            title="Këshillim & rrjetim"
            desc="Ekspertë të fushës për zgjidhje konkrete dhe shkëmbim përvoje."
          />
          <Feature
            title="Pas login: Dashboard"
            desc="Shiko fermat më të pëlqyera, ruaj favorite dhe ndiq blogun profesional."
          />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="glass rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-semibold text-(--primary-dark)">Si funksionon?</h2>
          <p className="mt-2 text-black/70">
            Informim → regjistrim → personalizim → angazhim me fermat dhe përmbajtjen profesionale.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Step n="01" title="Shfleto" desc="Fermat, kategoritë dhe artikujt informues." />
            <Step n="02" title="Hyr / Regjistrohu" desc="Krijo profil për të ruajtur preferencat." />
            <Step n="03" title="Përfito" desc="Favorites, feed, dhe (më pas) grant/training modules." />
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm"
              style={{ background: "linear-gradient(90deg, var(--primary), var(--accent))" }}
            >
              Fillo tani
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center justify-center rounded-xl border bg-white/65 px-5 py-3 text-sm font-semibold hover:bg-white transition"
            >
              Lexo blogun
            </Link>
            <Link
              href="/farms"
              className="inline-flex items-center justify-center rounded-xl border bg-white/65 px-5 py-3 text-sm font-semibold hover:bg-white transition"
            >
              Shiko fermat
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div
          className="rounded-3xl p-8 text-white shadow-sm"
          style={{
            background:
              "linear-gradient(90deg, rgba(31,122,58,0.95), rgba(139,195,74,0.95))",
          }}
        >
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <div>
              <h3 className="text-2xl font-semibold">Gati për ta rritur agrobiznesin tënd?</h3>
              <p className="mt-2 text-white/90">
                Krijo llogari dhe fillo të ruash ferma, të ndjekësh blogun dhe të përgatitesh për shërbimet e tjera.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
              <Link
                href="/register"
                className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-(--primary-dark)"
              >
                Regjistrohu
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold"
              >
                Hyr
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ---------- UI helpers ---------- */
function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="text-xs text-black/55">{label}</div>
      <div className="mt-1 text-sm font-semibold text-(--primary-dark)">{value}</div>
    </div>
  );
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="glass rounded-3xl p-5 hover:shadow-sm transition">
      <div className="text-(--primary-dark) font-semibold">{title}</div>
      <div className="mt-2 text-sm leading-relaxed text-black/70">{desc}</div>
      <div className="mt-4 h-1.5 w-16 rounded-full"
           style={{ background: "linear-gradient(90deg, var(--accent), var(--primary))" }} />
    </div>
  );
}

function Step({ n, title, desc }: { n: string; title: string; desc: string }) {
  return (
    <div className="rounded-3xl border bg-white/60 p-5">
      <div className="text-xs font-semibold text-(--primary)">{n}</div>
      <div className="mt-2 font-semibold text-(--primary-dark)">{title}</div>
      <div className="mt-2 text-sm text-black/70">{desc}</div>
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
