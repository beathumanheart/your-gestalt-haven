import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { credentialsEN, credentialsRU, type CredentialItem } from "@/content/credentials";

const Item = ({ item }: { item: CredentialItem }) => {
  if (!item.link) return <>{item.text}</>;
  const linkText = item.linkText ?? item.text;
  const [before, after = ""] = item.text.split(linkText);
  return (
    <>
      {before}
      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-4 hover:text-foreground"
      >
        {linkText}
      </a>
      {after}
    </>
  );
};

/**
 * Training, ethics and working alongside other care, folded away.
 *
 * Native `<details>`, not the Radix accordion in components/ui: Radix unmounts
 * a closed panel, so the text would be missing from the prerendered HTML and
 * from the page a search engine reads. A closed `<details>` keeps its content
 * in the document, and any reader can open it — which is also what makes the
 * credentials in the structured data honest. credentials.test.tsx fails if the
 * closed text stops being there.
 */
const Credentials = () => {
  const { language } = useLanguage();
  const c = language === "ru" ? credentialsRU : credentialsEN;

  const sections = [
    { title: c.trainingTitle, items: [...c.training.items, ...c.education.items] },
    { title: c.ethics.title, items: c.ethics.items },
    { title: c.clinical.title, items: c.clinical.items },
  ];

  return (
    <div className="self-start rounded-3xl bg-card px-6 lg:px-8 py-2 divide-y divide-border/60">
      {sections.map((section) => (
        <details key={section.title} className="group">
          <summary className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-display text-[22px] leading-tight py-5">
            {section.title}
            <ChevronDown
              aria-hidden="true"
              className="w-5 h-5 shrink-0 text-primary transition-transform group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>
          <ul className="pb-7 space-y-3 text-[17px] leading-relaxed text-muted-foreground">
            {section.items.map((item) => (
              <li key={item.text}>
                <Item item={item} />
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
};

export default Credentials;
