import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { topicsEN, topicsRU, type OwnEntry, type Topic, type TopicsContent } from "@/content/topics";
import { shelfEN, shelfRU } from "@/content/shelf";
import { takeEN, takeRU, takeItemBySlug } from "@/content/take";
import { useSessionTypes } from "@/hooks/useAvailability";
import { formatAmount, publishedScale } from "@/lib/pricing";
import type { Language } from "@/contexts/LanguageContext";

/** Reads a shelf item into the shape a panel shows, so its words live in one place. */
const ownEntry = (own: Topic["own"], language: Language): OwnEntry | undefined => {
  if (typeof own !== "string") return own;
  const take = language === "ru" ? takeRU : takeEN;
  const shelf = language === "ru" ? shelfRU : shelfEN;
  const item = takeItemBySlug(take, own);
  if (!item) return undefined;
  return {
    title: item.title,
    kind: `${item.kind}, ${item.status === "live" ? shelf.free : take.statuses[item.status]}`,
    description: item.description,
    action: shelf.actions[own],
    path: `/take/${own}`,
  };
};

const CARD = "rounded-3xl p-6 lg:p-8 flex flex-col items-start gap-3";

const TopicPanel = ({ topic, c, price }: { topic: Topic; c: TopicsContent; price: string }) => {
  const { language, langPath } = useLanguage();
  const own = ownEntry(topic.own, language);

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-[0.95fr_1fr_1fr] gap-3">
      <ul className={`${CARD} bg-card font-display text-[19px] leading-snug sm:max-lg:col-span-2`}>
        {topic.lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {own && (
        <div className={`${CARD} bg-secondary`}>
          <p className="font-semibold text-primary">{c.ownLabel}</p>
          <h3 className="font-medium text-[26px] leading-tight text-balance">{own.title}</h3>
          <p className="text-muted-foreground">{own.kind}</p>
          <p className="text-lg text-muted-foreground">{own.description}</p>
          <Link to={langPath(own.path)} className="link-action text-primary mt-auto">
            {own.action}
          </Link>
        </div>
      )}
      <div className={`${CARD} bg-rose text-on-rose`}>
        <p className="font-semibold text-rust-deep">{c.sessionLabel}</p>
        <h3 className="font-medium text-[26px] leading-tight text-balance text-foreground">
          {topic.session.title}
        </h3>
        <p>
          {c.sessionFacts}
          {price}
        </p>
        <p className="text-lg">{topic.session.description}</p>
        <Link to={langPath("/#contact")} className="link-action text-rust-deep mt-auto">
          {c.sessionAction}
        </Link>
      </div>
    </div>
  );
};

/**
 * "What brings you here?": four doors, each opening onto something to do alone
 * and a session.
 *
 * All four panels are in the document and three are `hidden`, rather than only
 * the chosen one being rendered. The page is prerendered with the first topic
 * selected, so a panel that was not rendered would be missing from the HTML a
 * crawler reads. topics.test.tsx holds it to that.
 */
const Topics = () => {
  const { language } = useLanguage();
  const c = language === "ru" ? topicsRU : topicsEN;
  const { sessionTypes } = useSessionTypes();
  const scale = publishedScale(sessionTypes);
  const price = scale
    ? c.sessionPrice(formatAmount(scale.min, scale.currency), String(scale.max))
    : "";
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const last = c.topics.length - 1;
    const next = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="topics" className="wrap band scroll-mt-10">
      <h2 className="heading-section">{c.title}</h2>
      <p className="text-lg text-muted-foreground mt-3">{c.subtitle}</p>

      <div role="tablist" aria-label={c.title} onKeyDown={onKeyDown} className="flex flex-wrap gap-2.5 mt-7 mb-6">
        {c.topics.map((topic, i) => (
          <button
            key={topic.id}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`topic-${topic.id}`}
            aria-selected={i === selected}
            aria-controls={`panel-${topic.id}`}
            tabIndex={i === selected ? 0 : -1}
            onClick={() => setSelected(i)}
            className={`font-display text-xl min-h-[54px] px-[22px] py-2 rounded-full border-[1.5px] border-primary transition-colors ${
              i === selected ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
            }`}
          >
            {topic.title}
          </button>
        ))}
      </div>

      {c.topics.map((topic, i) => (
        <div
          key={topic.id}
          role="tabpanel"
          id={`panel-${topic.id}`}
          aria-labelledby={`topic-${topic.id}`}
          hidden={i !== selected}
        >
          <TopicPanel topic={topic} c={c} price={price} />
        </div>
      ))}
    </section>
  );
};

export default Topics;
