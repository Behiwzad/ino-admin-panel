import Link from "next/link";
import { Instagram, Linkedin, Telegram } from "@/components/icons";
import { Logo } from "./chrome";
import { FOOTER, SOCIAL } from "./content";

const LINK = "text-sm text-ink-2 transition-colors hover:text-primary-500";

/* `home`: on the landing page, section links stay in-page so they scroll smoothly */
export function Footer({ home = false }: { home?: boolean }) {
  const social = [
    { url: SOCIAL.instagram, label: "اینستاگرام", icon: Instagram },
    { url: SOCIAL.telegram, label: "تلگرام", icon: Telegram },
    { url: SOCIAL.linkedin, label: "لینکدین", icon: Linkedin },
  ].filter((s) => s.url);
  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface pt-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo home={home} />
          <p className="mt-4 max-w-xs text-sm leading-7 text-ink-2">اینو، پلتفرم رزرو آنلاین نوبت سالن‌های زیبایی، آرایشگاه‌ها و مراکز مراقبت پوست در سراسر ایران.</p>
          {social.length > 0 && (
            <div className="mt-5 flex gap-2">
              {social.map(({ url, label, icon: Icon }) => (
                <a
                  key={label}
                  href={url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full bg-surface-2 text-ink-2 transition-colors hover:bg-primary-50 hover:text-primary-500"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          )}
        </div>
        {FOOTER.map((c) => (
          <div key={c.title}>
            <p className="text-sm font-black text-ink">{c.title}</p>
            <ul className="mt-4 space-y-3">
              {c.links.map((l) => (
                <li key={l.href}>
                  {l.href.startsWith("#") && home ? (
                    <a href={l.href} className={LINK}>
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href.startsWith("#") ? `/${l.href}` : l.href} className={LINK}>
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-14 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-line px-5 py-6 text-xs text-ink-2 md:flex-row">
        <span>© ۱۴۰۵ اینو. تمام حقوق محفوظ است.</span>
        <span>ساخته‌شده با ♥ برای زیبایی شما</span>
      </div>
      {/* landing only: under a text page it reads as empty space */}
      {home && (
        <div aria-hidden className="pointer-events-none select-none overflow-hidden">
          <p className="footer-word -mb-[0.28em] text-center font-black leading-none">اینو</p>
        </div>
      )}
    </footer>
  );
}
