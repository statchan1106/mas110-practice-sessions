import type { Metadata } from 'next';
import { ChapterOverview } from '@/components/chapter-overview';
import { MathText } from '@/components/math-text';
import { determinantLab } from '@/lib/chapter-eight/determinant';
import { sitePath } from '@/lib/site-path';

export const dynamic = 'force-static';
export const metadata: Metadata = {
  title: 'Chapter 8 · Determinants · KAIST MAS110',
  description:
    'A guided NumPy lab on cofactor expansion, triangular pivots, and the matrix determinant lemma, using the second difference matrix from Lecture 8.',
};

export default function ChapterEightHome() {
  return (
    <ChapterOverview
      chapter={8}
      topic="Signed volume"
      title="Determinants"
      question="What happens to the determinant when we change a matrix?"
      sections={[determinantLab]}
    >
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

      <aside id="notes-title" className="source-note">
        <span>Lecture reference</span>
        <p>
          Wooseok Ha, MAS110 Lecture 8, <cite>Determinants</cite>.{' '}
          <a className="text-link" href={sitePath('/chapter-8/lecture-notes')}>
            Review the derivations
          </a>
        </p>
      </aside>
    </ChapterOverview>
  );
}
