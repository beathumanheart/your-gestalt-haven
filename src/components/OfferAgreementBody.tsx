import { Link } from "react-router-dom";
import type {
  AgreementParagraph,
  OfferAgreementContent,
  Section,
} from "@/content/offerAgreement";
import { withGestaltTooltip } from "@/components/GestaltTooltip";
import { useLanguage } from "@/contexts/LanguageContext";

interface BodyProps {
  content: OfferAgreementContent;
  /**
   * Open links to other pages in a new tab. Set inside the booking flow's
   * modal: following a link in the same tab would leave the booking form and
   * lose what the client has filled in.
   */
  linksInNewTab?: boolean;
}

const SectionBlock = ({
  section,
  renderParagraph,
}: {
  section: Section;
  renderParagraph: (p: AgreementParagraph, i: number) => JSX.Element;
}) => (
  <section>
    <h2 className="font-display text-xl text-foreground mb-4">{section.heading}</h2>
    {section.paragraphs?.map(renderParagraph)}
    {section.bullets && (
      <ul className="list-disc pl-6 space-y-2">
        {section.bullets.map((b, i) => (
          <li key={i}>{withGestaltTooltip(b)}</li>
        ))}
      </ul>
    )}
  </section>
);

/**
 * The agreement text itself, shared by the standalone page and the modal shown
 * inside the booking flow — so a client reading it mid-booking sees exactly the
 * same wording as the linked page, not a summary of it.
 */
const OfferAgreementBody = ({ content, linksInNewTab = false }: BodyProps) => {
  const { langPath } = useLanguage();

  const renderParagraph = (p: AgreementParagraph, i: number) => {
    if (typeof p === "string") return <p key={i}>{withGestaltTooltip(p)}</p>;
    return (
      <p key={i}>
        {p.map((part, j) =>
          typeof part === "string" ? (
            part
          ) : (
            <Link
              key={j}
              to={langPath("/take/first-session")}
              className="text-primary underline underline-offset-2 hover:text-foreground"
              {...(linksInNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {part.text}
            </Link>
          ),
        )}
      </p>
    );
  };

  return (
    <div className="prose prose-neutral max-w-none font-body text-muted-foreground space-y-6">
      {content.sections.map((section, i) => (
        <SectionBlock key={i} section={section} renderParagraph={renderParagraph} />
      ))}
    </div>
  );
};

export default OfferAgreementBody;
