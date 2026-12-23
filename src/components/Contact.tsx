import { useLanguage } from "@/contexts/LanguageContext";
import { bookingEN, bookingRU } from "@/content/booking";
import BookingWidget from "./booking/BookingWidget";
import GetInTouch from "./contact/GetInTouch";
import { BOOKING_ENABLED } from "@/config/booking";

/**
 * The #contact section, on the homepage and at the foot of the About page.
 *
 * With `BOOKING_ENABLED` off it is the invitation to write and nothing else;
 * the sessions themselves are listed in <Services />. The anchor stays
 * `#contact` — every CTA on the site points at it.
 */
const Contact = () => {
  const { language } = useLanguage();
  const t = language === "ru" ? bookingRU : bookingEN;

  if (!BOOKING_ENABLED) {
    return (
      <section id="contact" className="panel bg-rose scroll-mt-24">
        <GetInTouch variant="band" />
      </section>
    );
  }

  return (
    <section id="contact" className="wrap band scroll-mt-10">
      <h2 className="heading-section">
        {t.title1} {t.title2}
      </h2>
      <p className="text-lg text-muted-foreground mt-3 mb-10">{t.subtitle}</p>
      <BookingWidget />
      <div className="mt-8">
        <GetInTouch compact />
      </div>
    </section>
  );
};

export default Contact;
