import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { renderMathProse } from '@/components/math-prose';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import type { ChapterSection } from '@/lib/chapter/shared';
import { sitePath } from '@/lib/site-path';

export function ChapterOverview({
  chapter,
  topic,
  title,
  question,
  sections,
  children,
}: {
  chapter: number;
  topic: string;
  title: string;
  question: ReactNode;
  sections: readonly Pick<
    ChapterSection,
    'slug' | 'number' | 'title' | 'summary' | 'focus' | 'optional'
  >[];
  children: ReactNode;
}) {
  const hasOneLab = sections.length === 1;
  const labsHeadingId = hasOneLab ? 'lab-title' : 'labs-title';

  return renderMathProse(
    <div className="min-h-screen">
      <SiteHeader />
      <main
        id="main-content"
        className="mx-auto max-w-[108rem] px-4 pb-20 pt-8 sm:px-6 sm:pt-10 lg:px-8"
      >
        <nav className="course-breadcrumb" aria-label="Breadcrumb">
          <a href={sitePath('/#chapters')}>Practice sessions</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Chapter {chapter}</span>
        </nav>
        <header className="chapter-header">
          <div>
            <p className="section-kicker">
              Chapter {chapter} · {topic}
            </p>
            <h1 className="course-title mt-4 max-w-5xl">{title}</h1>
          </div>
          <div className="chapter-question">
            <span>One question</span>
            <p>{question}</p>
          </div>
        </header>

        <section className="py-8 sm:py-10" aria-labelledby={labsHeadingId}>
          <h2 id={labsHeadingId} className="section-title">
            Guided Python {hasOneLab ? 'lab' : 'labs'}
          </h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Read each active Python line, predict the result, then reveal the
            change.
          </p>
          <ol className="syllabus-list mt-6">
            {sections.map((section) => (
              <li key={section.slug}>
                <a
                  className="chapter-lab-row group"
                  href={sitePath(`/chapter-${chapter}/${section.slug}`)}
                >
                  <span className="syllabus-number">{section.number}</span>
                  <span className="min-w-0">
                    <strong>
                      {section.title}
                      {section.optional && (
                        <span className="ml-2 text-xs font-normal text-muted-foreground">
                          Optional
                        </span>
                      )}
                    </strong>
                    <small>{section.summary}</small>
                  </span>
                  <span className="syllabus-focus">{section.focus}</span>
                  <span className="syllabus-action">
                    Open lab{' '}
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        {children}
      </main>
      <SiteFooter />
    </div>,
  );
}
