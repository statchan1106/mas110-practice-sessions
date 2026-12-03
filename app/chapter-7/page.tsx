import type { Metadata } from 'next';
import { ChapterOverview } from '@/components/chapter-overview';
import { MathText } from '@/components/math-text';
import { chapterSevenSections } from '@/lib/chapter-seven-data';
import { sitePath } from '@/lib/site-path';

export const dynamic = 'force-static';
export const metadata: Metadata = {
  title: 'Chapter 7 · Positive Definite Matrices · KAIST MAS110',
  description:
    'Two small NumPy labs on quadratic forms, Cholesky factors, and how eigenvalues change after a rank-one update.',
};

export default function ChapterSevenHome() {
  return (
    <ChapterOverview
      chapter={7}
      topic="Quadratic forms"
      title="Positive Definite Matrices"
      question="How do we read a matrix through its factor and eigenvalues?"
      sections={chapterSevenSections}
    >
      <section
        className="lecture-bridge mb-8 flex flex-wrap items-center gap-x-10 gap-y-3"
        aria-labelledby="example-title"
      >
        <div>
          <h2 id="example-title" className="section-title">
            One matrix for both labs
          </h2>
          <p className="mt-3 max-w-xl text-base leading-7 text-muted-foreground">
            {
              'Lab 7.1 computes $x^\\top Ax$. Lab 7.2 divides the quadratic form by $x^\\top x$ to compare directions.'
            }
          </p>
        </div>
        <MathText tex={String.raw`A=\begin{pmatrix}5&4\\4&5\end{pmatrix}`}>
          {null}
        </MathText>
      </section>

      <aside className="source-note">
        <span>Lecture reference</span>
        <p>
          Wooseok Ha, MAS110 Lecture 7, <cite>Positive Definite Matrices</cite>.{' '}
          <a className="text-link" href={sitePath('/chapter-7/lecture-notes')}>
            Review the derivations and explore the ellipsoid
          </a>
        </p>
      </aside>
    </ChapterOverview>
  );
}
