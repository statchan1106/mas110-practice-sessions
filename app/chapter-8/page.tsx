import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { renderMathProse } from '@/components/math-prose';
import { MathText } from '@/components/math-text';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { determinantLab } from '@/lib/chapter-eight/determinant';
import { chapterEightNotes } from '@/lib/chapter-eight/lecture-notes';
import { sitePath } from '@/lib/site-path';

export const dynamic = 'force-static';
export const metadata: Metadata = {
  title: 'Chapter 8 · Determinants · KAIST MAS110',
  description:
    'A guided NumPy lab on cofactor expansion, triangular pivots, and the matrix determinant lemma, using the second difference matrix from Lecture 8.',
};

export default function ChapterEightHome() {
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
          <span aria-current="page">Chapter 8</span>
        </nav>
        <header className="chapter-header">
          <div>
            <p className="section-kicker">Chapter 8</p>
            <h1 className="course-title mt-4">Determinants</h1>
          </div>
          <div className="chapter-question">
            <span>One question</span>
            <p>What happens to the determinant when we change a matrix?</p>
          </div>
        </header>

        <section className="py-8 sm:py-10" aria-labelledby="lab-title">
          <h2 id="lab-title" className="section-title">
            Guided Python lab
          </h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Read each active Python line, predict the result, then reveal the
            change.
          </p>
          <ol className="syllabus-list mt-6">
            <li>
              <a
                className="chapter-lab-row group"
                href={sitePath('/chapter-8/' + determinantLab.slug)}
              >
                <span className="syllabus-number">{determinantLab.number}</span>
                <span className="min-w-0">
                  <strong>{determinantLab.title}</strong>
                  <small>{determinantLab.summary}</small>
                </span>
                <code>{determinantLab.focus}</code>
                <span className="syllabus-action">
                  Open lab{' '}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </span>
              </a>
            </li>
          </ol>
        </section>

        <section
          className="lecture-bridge mb-8 flex flex-wrap items-center gap-x-10 gap-y-3"
          aria-labelledby="example-title"
        >
          <div>
            <h2 id="example-title" className="section-title">
              The second difference matrix
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-muted-foreground">
              {
                'The lab uses the $n=3$ case of Example 8.1. Its zero in the first row simplifies the cofactor expansion, and its tridiagonal structure simplifies elimination.'
              }
            </p>
          </div>
          <MathText
            tex={String.raw`A=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}`}
          >
            {null}
          </MathText>
        </section>

        <section
          className="lecture-self-checks pb-10"
          aria-labelledby="notes-title"
        >
          <h2 id="notes-title" className="section-title">
            Lecture reference
          </h2>
          <div className="mt-4 max-w-3xl">
            {chapterEightNotes.map(
              ({ title, slides, paragraphs, equations }) => (
                <details key={title}>
                  <summary>
                    {title}{' '}
                    <span className="ml-2 text-xs font-normal text-muted-foreground">
                      {slides}
                    </span>
                  </summary>
                  <div className="mt-3">
                    {paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <div className="reasoning-equation mt-4 space-y-1 py-2">
                      {equations.map((equation) => (
                        <div
                          key={equation}
                          className="max-w-full [&>.math-text]:px-1"
                        >
                          <MathText tex={String.raw`\displaystyle ` + equation}>
                            {null}
                          </MathText>
                        </div>
                      ))}
                    </div>
                  </div>
                </details>
              ),
            )}
          </div>
        </section>

        <aside className="source-note">
          <span>Source</span>
          <p>
            Wooseok Ha, KAIST MAS110 Lecture 8, <cite>Determinants</cite>, Fall
            2026. References use the printed slide numbers. The lecture follows
            Kang and Cho, Sections 8.1, 8.2, and 8.4.
          </p>
        </aside>
      </main>
      <SiteFooter />
    </div>,
  );
}
