import { story } from "@content/site";

/** Section 3 — empathy / story block right below the hero. */
export default function StoryBlock() {
  return (
    <section className="section">
      <div className="container-narrow text-center">
        {story.paragraphs.map((p, i) => {
          const parts =
            story.emphasis && p.includes(story.emphasis)
              ? p.split(story.emphasis)
              : null;
          const body = parts ? (
            <>
              {parts[0]}
              <em className="not-italic font-medium text-ink">{story.emphasis}</em>
              {parts[1]}
            </>
          ) : (
            p
          );
          return (
            <p
              key={i}
              className={
                i === 0
                  ? "font-serif text-2xl leading-snug text-ink text-balance sm:text-3xl"
                  : "mt-5 text-lg leading-relaxed text-ink-soft text-pretty"
              }
            >
              {body}
            </p>
          );
        })}
        <p className="mt-6 font-serif italic text-ink-faint">{story.aside}</p>
      </div>
    </section>
  );
}
