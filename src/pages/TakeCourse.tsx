import { Link, useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import Cover from "@/components/covers";
import WaitlistForm from "@/components/waitlist/WaitlistForm";
import {
  COURSE_BURNOUT_TEXT,
  COURSE_EMIGRATION_TEXT,
  type RouteText,
} from "@/config/pageMetadata";
import type { SignupSource } from "@/config/signup";
import { shelfEN, shelfRU } from "@/content/shelf";
import { takeEN, takeRU, takeItemBySlug } from "@/content/take";
import { waitlistEN, waitlistRU } from "@/content/waitlist";
import { useLanguage } from "@/contexts/LanguageContext";

const COURSES: Record<"course" | "emigration", { source: SignupSource; text: RouteText }> = {
  course: { source: "waitlist-burnout", text: COURSE_BURNOUT_TEXT },
  emigration: { source: "waitlist-emigration", text: COURSE_EMIGRATION_TEXT },
};

/**
 * A course that is not written yet: what it is about, and its waiting list.
 *
 * ?waitlist=confirmed is where Brevo returns someone after the link in the
 * confirmation email; the page then says so in place of the form.
 */
const TakeCourse = ({ slug }: { slug: keyof typeof COURSES }) => {
  const { language, langPath } = useLanguage();
  const [params] = useSearchParams();
  const ru = language === "ru";
  const c = ru ? waitlistRU : waitlistEN;
  const take = ru ? takeRU : takeEN;
  const shelf = ru ? shelfRU : shelfEN;
  const item = takeItemBySlug(take, slug)!;
  const { source, text } = COURSES[slug];

  return (
    <div className="min-h-screen flex flex-col">
      <PageMeta {...text} canonicalPath={`/${language}/take/${slug}`} />
      <Header />
      <main className="flex-1 wrap pt-28 lg:pt-32 pb-16 lg:pb-24">
        <div className="intro intro-photo-first">
          <h1 className="intro-title font-normal text-[clamp(26px,8vw,46px)] lg:text-[clamp(46px,4.6vw,68px)] leading-[1.06] tracking-[-0.025em] text-balance">
            {item.title}
          </h1>
          <div className="intro-photo rounded-3xl lg:rounded-4xl bg-olive p-3 sm:p-6 w-full max-w-[480px]">
            <Cover slug={slug} label={shelf.covers[slug]} />
          </div>
          <div className="intro-body flex flex-col items-start gap-5 max-w-[620px]">
            {params.get("waitlist") === "confirmed" ? (
              <div role="status">
                <h2 className="font-medium text-[28px] leading-tight">{c.confirmedTitle}</h2>
                <p className="text-[19px] leading-relaxed mt-2">{c.confirmedBody}</p>
              </div>
            ) : (
              <>
                <p className="text-[21px] leading-relaxed">
                  {item.description} {c.notWritten}
                </p>
                <p className="text-[19px] leading-relaxed text-muted-foreground">{c.invitation}</p>
                <WaitlistForm key={slug} source={source} />
              </>
            )}
            <Link to={langPath("/take")} className="link-action text-primary">
              {c.meanwhile}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TakeCourse;
