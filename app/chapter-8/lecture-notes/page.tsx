import type { Metadata } from 'next';
import { renderMathProse } from '@/components/math-prose';
import { MathText } from '@/components/math-text';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { chapterEightNotes } from '@/lib/chapter-eight/lecture-notes';
import { sitePath } from '@/lib/site-path';

export const dynamic = 'force-static';
export const metadata: Metadata = {
  title: 'Chapter 8 Lecture Notes · Determinants · KAIST MAS110',
  description:
    'Review signed volume, cofactor expansion, Schur complements, and low-rank determinant and inverse updates from MAS110 Lecture 8.',
};

function Formula({ children }: { children: string }) {
  return (
    <div className="max-w-full [&>.math-text]:px-1">
      <MathText tex={String.raw`\displaystyle ` + children}>{null}</MathText>
    </div>
  );
}

export default function ChapterEightLectureNotes() {
  return renderMathProse(
    <div className="min-h-screen">
      <SiteHeader />
      <main
        id="main-content"
        className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pt-10 lg:px-8"
      >
        <nav className="course-breadcrumb" aria-label="Breadcrumb">
          <a href={sitePath('/#chapters')}>Practice sessions</a>
          <span aria-hidden="true">/</span>
          <a href={sitePath('/chapter-8')}>Chapter 8</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Lecture notes</span>
        </nav>
        <header className="chapter-header">
          <div>
            <p className="section-kicker">Chapter 8 · Lecture notes</p>
            <h1 className="course-title mt-4">Determinants</h1>
          </div>
          <div className="chapter-question">
            <span>Guiding question</span>
            <p>What happens to the determinant when we change a matrix?</p>
          </div>
        </header>
        <div className="mx-auto max-w-3xl">
          <nav className="mt-8" aria-label="On this page">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm leading-6">
              {chapterEightNotes.map(({ id, title }) => (
                <li key={id}>
                  <a className="text-link" href={'#' + id}>
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <aside
            className="mt-8 rounded-2xl border bg-card p-4 sm:p-6"
            aria-labelledby="example-title"
          >
            <h2 id="example-title" className="text-lg font-semibold">
              The second difference matrix
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {'The guided lab uses the $n=3$ case of Example 8.1.'}
            </p>
            <Formula>
              {String.raw`A=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}`}
            </Formula>
          </aside>

          {chapterEightNotes.map(
            ({ id, title, slides, paragraphs, equations }) => (
              <section
                key={id}
                id={id}
                className="lecture-reasoning scroll-mt-24 border-t pt-8"
                aria-labelledby={id + '-title'}
              >
                <p className="section-kicker">{slides}</p>
                <h2 id={id + '-title'} className="section-title mt-3">
                  {title}
                </h2>
                <div className="mt-5 space-y-4">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <div className="reasoning-equation my-4 space-y-1 py-2">
                    {equations.map((equation) => (
                      <Formula key={equation}>{equation}</Formula>
                    ))}
                  </div>
                </div>
              </section>
            ),
          )}

          <aside className="source-note">
            <span>Lecture reference</span>
            <p>
              Wooseok Ha, KAIST MAS110 Lecture 8, <cite>Determinants</cite>,
              Fall 2026. Slide references use the printed slide numbers. The
              lecture follows Kang and Cho, Sections 8.1, 8.2, and 8.4.
            </p>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </div>,
  );
}
