import Link from "next/link";
import { ChevronDown, Mail, Phone } from "@/components/icons";
import { cn } from "@/lib/cn";
import { Footer } from "./footer";
import { COMPANY, LEGAL_NAV, type Block, type LegalDoc } from "./legal-content";
import { Nav } from "./nav";

function ContactCard() {
  const rows = [
    ["نام حقوقی", COMPANY.legalName],
    ["شماره ثبت", COMPANY.registrationNo],
    ["نشانی", COMPANY.address],
  ].filter((r) => r[1]);
  const row = "flex items-center gap-3 rounded-2xl bg-surface-2 p-4 font-semibold text-ink transition-colors hover:text-primary-500";
  return (
    <div className="lp-card mt-8 space-y-3 rounded-3xl bg-surface p-4">
      <a href={`mailto:${COMPANY.email}`} className={row}>
        <Mail className="size-5 shrink-0 text-primary-500" />
        <span dir="ltr" className="break-all">
          {COMPANY.email}
        </span>
      </a>
      {COMPANY.phone && (
        <a href={`tel:${COMPANY.phone}`} className={row}>
          <Phone className="size-5 shrink-0 text-primary-500" /> {COMPANY.phone}
        </a>
      )}
      {rows.map(([k, v]) => (
        <p key={k} className="px-1 text-sm text-ink-2">
          {k}: <b className="text-ink">{v}</b>
        </p>
      ))}
    </div>
  );
}

/* Documents with more sections than this show them as collapsible clauses */
const MAX_OPEN = 5;

function Body({ blocks }: { blocks: Block[] }) {
  return blocks.map((b, i) =>
    typeof b === "string" ? (
      <p key={i} className="mt-3 text-[15px] leading-8 text-ink-2 first:mt-0">
        {b}
      </p>
    ) : (
      <ul key={i} className="mt-3 list-disc space-y-2 ps-5 text-[15px] leading-8 text-ink-2 marker:text-primary-400 first:mt-0">
        {b.list.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    ),
  );
}

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <div className="legal-root relative flex min-h-dvh flex-col overflow-clip bg-surface text-ink">
      <Nav current={`/${doc.slug}`} />

      <main className="mx-auto flex w-full max-w-6xl flex-none flex-col gap-10 px-5 pb-16 pt-28 lg:flex-row lg:pt-36">
        <nav aria-label="صفحه‌های اطلاعات" className="lg:sticky lg:top-28 lg:w-[220px] lg:shrink-0 lg:self-start">
          <ul className="flex flex-wrap gap-1.5 lg:flex-col">
            {LEGAL_NAV.map((l) => {
              const on = l.href === `/${doc.slug}`;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={on ? "page" : undefined}
                    className={cn("block rounded-xl px-3.5 py-2 text-sm transition-colors", on ? "bg-primary-50 font-bold text-primary-500" : "font-medium text-ink-2 hover:bg-surface-2 hover:text-ink")}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <article className="min-w-0 max-w-3xl flex-1">
          <h1 className="text-balance text-3xl font-black leading-[1.4] md:text-4xl md:leading-[1.4]">{doc.title}</h1>
          {doc.updated && <p className="mt-2 text-sm text-ink-2">آخرین به‌روزرسانی: {doc.updated}</p>}
          <p className="mt-5 text-base leading-8 text-ink-2">{doc.intro}</p>
          {doc.slug === "contact" && <ContactCard />}
          {doc.highlights && (
            <div className="mt-8 rounded-3xl bg-primary-50 p-6">
              <p className="font-black">خلاصه</p>
              <ul className="mt-3 list-disc space-y-1.5 ps-5 text-sm leading-7 marker:text-primary-500">
                {doc.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          )}
          {doc.sections.length > MAX_OPEN ? (
            // long documents: one clause open at a time, which keeps the page short and easy to scan
            <div className="mt-8 divide-y divide-line border-y border-line">
              {doc.sections.map((s, i) => (
                <details key={s.id} id={s.id} name="clause" open={i === 0} className="group scroll-mt-28">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 transition-colors hover:text-primary-500 [&::-webkit-details-marker]:hidden">
                    <h2 className="text-base font-bold leading-7">{s.title}</h2>
                    <ChevronDown className="size-5 shrink-0 text-ink-2 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <div className="pb-6">
                    <Body blocks={s.body} />
                  </div>
                </details>
              ))}
            </div>
          ) : (
            doc.sections.map((s) => (
              <section key={s.id} id={s.id} className="mt-10 scroll-mt-28">
                <h2 className="mb-3 text-xl font-black leading-9">{s.title}</h2>
                <Body blocks={s.body} />
              </section>
            ))
          )}
        </article>
      </main>
      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
}
