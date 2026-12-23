import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { Mail, Youtube } from "lucide-react";
import { navigationEN, navigationRU } from "@/content/navigation";
import { letterEN } from "@/content/letter";
import LetterModal from "@/components/letter/LetterModal";

const Footer = () => {
  const { language, langPath } = useLanguage();
  const c = language === "ru" ? navigationRU : navigationEN;
  const [letterOpen, setLetterOpen] = useState(false);

  const socials = [
    { name: "YouTube", href: c.social.youtube, icon: <Youtube className="w-4 h-4" /> },
  ];

  /*
   * The control is 44x44 and the circle inside it is the 38px Genia likes.
   *
   * The tap target used to be the circle itself, which measured 38px against
   * a 44px minimum — small enough to miss with a thumb, and the row sits at
   * the very bottom of the page where a miss scrolls instead. Growing the
   * circle would change the look, so the target grew around it: the visible
   * ring is the inner span, and the hover styles move with it via `group`.
   */
  const ICON_CONTROL = "group flex items-center justify-center w-11 h-11";
  const ICON_CIRCLE =
    "flex items-center justify-center w-[38px] h-[38px] rounded-full border border-olive-line " +
    "text-on-olive-soft group-hover:text-rose group-hover:border-rose/60 " +
    "transition-colors duration-200";

  return (
    <footer className="panel bg-olive text-on-olive my-[clamp(8px,1.6vw,24px)]">
      <div className="wrap py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <Link to={langPath("/")} className="font-display text-2xl text-on-olive hover:text-rose transition-colors mb-1 block">
              Human Heart
            </Link>
            <p className="font-body text-[15px] text-on-olive-soft">
              {language === "ru" ? "Терапия с Женей" : "Therapy with Genia"}
            </p>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-0">
            <Link
              to={langPath("/about")}
              className="font-body text-[15px] text-on-olive-soft hover:text-on-olive transition-colors inline-flex items-center min-h-[44px]"
            >
              {c.footerAbout}
            </Link>
            <Link
              to={langPath("/#services")}
              className="font-body text-[15px] text-on-olive-soft hover:text-on-olive transition-colors inline-flex items-center min-h-[44px]"
            >
              {c.footerServices}
            </Link>
            <Link
              to={langPath("/#contact")}
              className="font-body text-[15px] text-on-olive-soft hover:text-on-olive transition-colors inline-flex items-center min-h-[44px]"
            >
              {c.footerContact}
            </Link>
            <Link
              to={langPath("/offer-agreement")}
              className="font-body text-[15px] text-on-olive-soft hover:text-on-olive transition-colors inline-flex items-center min-h-[44px]"
            >
              {c.footerOfferAgreement}
            </Link>
            <Link
              to={langPath("/take")}
              className="font-body text-[15px] text-on-olive-soft hover:text-on-olive transition-colors inline-flex items-center min-h-[44px]"
            >
              {c.footerTakeWithYou}
            </Link>
          </div>
          
          <div className="text-center md:text-right">
            <a 
              href={`mailto:${c.footerEmail}`} 
              className="font-body text-[15px] text-on-olive underline underline-offset-4 hover:text-rose transition-colors"
            >
              {c.footerEmail}
            </a>
            <p className="font-body text-sm text-on-olive-soft mt-2">
              © {new Date().getFullYear()} Human Heart. {c.footerRights}
            </p>
          </div>
        </div>

        {/* Social links */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              title={s.name}
              aria-label={s.name}
              className={ICON_CONTROL}
            >
              <span className={ICON_CIRCLE}>{s.icon}</span>
            </a>
          ))}

          {/* An icon in the same row rather than a worded item in the links
              above: the letter is one more place to find Genia, and the words
              for it belong on its own page, not in the footer.

              `title` and `aria-label` carry the name, so an icon is still
              readable to a screen reader and on hover — see
              letterModal.test.tsx, which addresses it by name.

              The envelope is deliberate, and the ambiguity with it was raised
              and accepted rather than overlooked: it sits a few lines under
              the be@humanheart.life mailto, so "email me" competes with "a
              monthly letter by email". Newspaper and MailPlus were offered as
              glyphs that separate the two, and a visible caption under the
              row; Genia chose to keep the envelope, because the icon is mainly
              for people who already know what it is and a caption costs the
              brevity the icon was for. Do not swap it as a tidy-up.

              English-only. There is no Russian list and no Russian
              confirmation template, so a Russian reader is given the English
              page rather than a form that would subscribe them to a letter
              they did not ask for. */}
          {language === "en" ? (
            <button
              type="button"
              onClick={() => setLetterOpen(true)}
              title={letterEN.footerLink}
              aria-label={letterEN.footerLink}
              className={ICON_CONTROL}
            >
              <span className={ICON_CIRCLE}>
                <Mail className="w-4 h-4" />
              </span>
            </button>
          ) : (
            <Link
              to="/en/letter"
              title={letterEN.footerLink}
              aria-label={letterEN.footerLink}
              className={ICON_CONTROL}
            >
              <span className={ICON_CIRCLE}>
                <Mail className="w-4 h-4" />
              </span>
            </Link>
          )}
        </div>
      </div>

      {/* Opened by the click above and by nothing else — see LetterModal. */}
      <LetterModal open={letterOpen} onClose={() => setLetterOpen(false)} />
    </footer>
  );
};

export default Footer;
