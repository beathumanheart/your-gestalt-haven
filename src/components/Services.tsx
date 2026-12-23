import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { servicesEN, servicesRU } from "@/content/services";
import { useSessionTypes } from "@/hooks/useAvailability";
import { formatAmount, publishedScale } from "@/lib/pricing";

/**
 * The sessions, each a door into its own page, and what they cost.
 *
 * The rows and the scale both come from `session_types`. ⚠️ **The price is not
 * a booking feature and must never be gated by `BOOKING_ENABLED`**: with the
 * calendar off, this line and the slider on the service pages are the only
 * places the site states what a session costs. bookingFlag.test.tsx holds it
 * to that.
 *
 * No scale published means no line: a reader sees nothing rather than a figure
 * the markup would contradict.
 */
const Services = () => {
  const { language, langPath } = useLanguage();
  const c = language === "ru" ? servicesRU : servicesEN;
  const { sessionTypes } = useSessionTypes();
  const scale = publishedScale(sessionTypes);

  return (
    <section id="services" className="wrap band scroll-mt-10">
      <h2 className="heading-section">{c.title}</h2>

      {sessionTypes.length > 0 && (
        <ul className="mt-8 rounded-3xl bg-card px-5 lg:px-8 py-2 divide-y divide-border/60">
          {sessionTypes.map((st) => {
            const name = language === "ru" && st.name_ru ? st.name_ru : st.name;
            const description =
              language === "ru" && st.description_ru ? st.description_ru : st.description;
            const blurb = st.slug ? c.blurbs[st.slug] : undefined;

            return (
              <li key={st.id}>
                <Link
                  to={langPath(`/book/${st.slug ?? st.id}`)}
                  className="group grid sm:grid-cols-[1fr_1.3fr] lg:grid-cols-[1fr_1.4fr_auto] gap-x-8 lg:gap-x-10 gap-y-1.5 items-center py-5 lg:py-6"
                >
                  <span>
                    <h3 className="font-medium text-2xl leading-tight">{name}</h3>
                    <span className="block text-muted-foreground mt-1">
                      {st.duration_minutes} {c.minutes}
                    </span>
                  </span>
                  <span className={`text-lg text-muted-foreground ${blurb ? "" : "line-clamp-2"}`}>
                    {blurb ?? description}
                  </span>
                  <span className="link-action text-primary sm:max-lg:col-start-2 justify-self-start group-hover:decoration-2">{c.readMore}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      {scale && (
        <div
          data-testid="price-band"
          className="mt-6 rounded-3xl bg-secondary px-5 lg:px-8 py-7 grid sm:grid-cols-[1fr_1.3fr] lg:grid-cols-[1fr_1.4fr] gap-x-8 lg:gap-x-10 gap-y-3 items-center"
        >
          <p className="font-display text-[clamp(25px,2.4vw,32px)] leading-tight">
            {c.bandTitle(formatAmount(scale.min, scale.currency), formatAmount(scale.max, scale.currency))}
          </p>
          <p className="text-lg text-foreground/85">{c.bandNote}</p>
        </div>
      )}
    </section>
  );
};

export default Services;
