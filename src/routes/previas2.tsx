import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, LockKeyhole, Play } from "lucide-react";
import { useRef, useState } from "react";
import avatar from "@/assets/casal-avatar.jpg";
import { CHECKOUT_URL } from "@/lib/static-gallery";

export const Route = createFileRoute("/previas2")({
  head: () => ({
    meta: [
      { title: "Prévias e acesso | Casal Secrets Maringá" },
      { name: "description", content: "Assista à prévia do Casal Secrets Maringá e veja as opções de acesso ao conteúdo para maiores de 18 anos." },
      { name: "robots", content: "noindex, follow" },
    ],
  }),
  component: Previas2Page,
});

const plans = [
  { label: "1 mês", url: import.meta.env.VITE_SYNCPAY_1_MONTH_URL },
  { label: "3 meses", url: import.meta.env.VITE_SYNCPAY_3_MONTHS_URL },
  { label: "6 meses", url: import.meta.env.VITE_SYNCPAY_6_MONTHS_URL },
].filter(({ url }) => {
  if (typeof url !== "string" || !url) return false;

  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
});

function Previas2Page() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [confirmed, setConfirmed] = useState(false);

  function playPreview() {
    setConfirmed(true);
    void videoRef.current?.play().catch(() => {});
  }

  return (
    <main className="min-h-screen bg-hero px-4 py-7 text-foreground sm:px-6 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> Início
        </Link>

        <header className="mt-6 flex flex-col items-start gap-5 rounded-3xl border border-rose/20 bg-card/70 p-6 sm:flex-row sm:items-center sm:p-8">
          <img src={avatar} alt="" width={96} height={96} className="size-24 shrink-0 rounded-full object-cover ring-2 ring-rose/40" />
          <div>
            <p className="text-sm text-rose">Maringá, PR</p>
            <h1 className="mt-1 text-4xl font-semibold italic leading-none sm:text-5xl">Casal Secrets Maringá</h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Confira a prévia do casal e veja as opções de acesso completo. Conteúdo para maiores de 18 anos.
            </p>
          </div>
        </header>

        <section aria-labelledby="plans-title" className="mt-7">
          <h2 id="plans-title" className="text-2xl font-semibold">Acesso completo</h2>
          {plans.length > 0 ? (
            <>
              <p className="mt-1 text-sm text-muted-foreground">Confira o valor e as condições de acesso no checkout antes de pagar.</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {plans.map(({ label, url }) => (
                  <a key={label} href={url} className="group rounded-2xl border border-rose/25 bg-card/75 p-4 hover:border-rose">
                    <span className="block text-xl font-semibold">{label}</span>
                    <span className="mt-2 flex items-center gap-1 text-sm text-rose">
                      Ver plano no Pix <ArrowUpRight className="size-4" />
                    </span>
                  </a>
                ))}
              </div>
            </>
          ) : (
            <a href={CHECKOUT_URL} className="bg-button-gradient mt-3 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white">
              Ver assinatura no Privacy <ArrowUpRight className="size-4" />
            </a>
          )}
        </section>

        <section aria-labelledby="preview-title" className="mt-8 grid gap-5 rounded-3xl border border-rose/20 bg-card/70 p-5 sm:grid-cols-[1fr_13rem] sm:p-7">
          <div>
            <h2 id="preview-title" className="text-2xl font-semibold">Veja a prévia</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Assista ao vídeo de apresentação ou veja as outras prévias na galeria.
            </p>
            <Link to="/previas" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-rose underline">
              Abrir a galeria <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="relative mx-auto aspect-[9/16] w-full max-w-60 overflow-hidden rounded-2xl bg-black sm:max-w-none">
            <video
              ref={videoRef}
              src="/videos/previa.mp4"
              aria-label="Vídeo de prévia"
              className={confirmed ? "size-full object-contain" : "invisible size-full"}
              playsInline
              controls={confirmed}
              preload="none"
            />
            {!confirmed && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-3 text-center">
                <LockKeyhole className="size-6 text-rose" aria-hidden="true" />
                <button type="button" onClick={playPreview} className="bg-button-gradient inline-flex items-center gap-1 rounded-lg px-3 py-2.5 text-sm font-semibold text-white">
                  <Play className="size-4" aria-hidden="true" /> Tenho +18 anos
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
