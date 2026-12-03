import { ChapterOverview } from '@/components/chapter-overview';
import { MathText } from '@/components/math-text';
import type { Metadata } from 'next';

import { chapterTwoSections } from '@/lib/chapter-two-data';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Chapter 2 · Matrices and Gaussian Elimination · KAIST MAS110',
  description:
    'Matrices and Gaussian elimination, traced from each Python line to a visible mathematical change.',
};

export const dynamic = 'force-static';

const concepts = [
  [
    'System',
    'Ax=b',
    'Rows represent equations. The coordinates of $x$ give the weights for combining the columns of $A$.',
  ],
  [
    'Product',
    String.raw`AB=[Ab_1\mid\cdots\mid Ab_\ell]`,
    'Matrix multiplication repeats one matrix–vector product by columns.',
  ],
  [
    'Elimination',
    String.raw`R_i\leftarrow R_i-mR_j`,
    'Choose $m$ so one target entry becomes exactly zero.',
  ],
  [
    'Factorization',
    'QA=LU',
    'A row order and all elimination multipliers can be stored and reused.',
  ],
];

export default function ChapterTwoHome() {
  return (
    <ChapterOverview
      chapter={2}
      topic="Computation"
      title="Matrices and Gaussian Elimination"
      question={'When, and how, can we solve $Ax=b$?'}
      sections={chapterTwoSections}
    >
      <section className="py-12 sm:py-16" aria-labelledby="concepts-title">
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">Before the code</p>
            <h2 id="concepts-title" className="section-title">
              Four ideas to keep in view
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-muted-foreground">
            Each active line shows its action, array shape, and mathematical
            change.
          </p>
        </div>
        <dl className="concept-ledger mt-8">
          {concepts.map(([term, relation, copy], index) => (
            <div key={term}>
              <dt>
                <span>0{index + 1}</span>
                {term}
              </dt>
              <dd>
                <MathText tex={relation}>{null}</MathText>
                <p>{copy}</p>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="lecture-bridge" aria-labelledby="bridge-title">
        <div>
          <p className="section-kicker">Lecture bridge</p>
          <h2 id="bridge-title" className="section-title mt-2">
            See the zeros before writing the loop
          </h2>
          <p className="mt-3 max-w-xl text-base leading-7 text-muted-foreground">
            One small system shows the pivot-and-cancel pattern used in the
            labs.
          </p>
        </div>
        <div className="bridge-flow">
          <figure
            className="lecture-matrix"
            aria-label="Initial augmented matrix: rows 0 2 2 10; 4 4 0 12; 2 3 2 14"
          >
            <figcaption>
              Start · <MathText tex={String.raw`[A\mid b]`}>{null}</MathText>
            </figcaption>
            {[
              [0, 2, 2, 10],
              [4, 4, 0, 12],
              [2, 3, 2, 14],
            ].map((row, rowIndex) => (
              <div key={rowIndex}>
                {row.map((value, columnIndex) => (
                  <span
                    key={columnIndex}
                    className={columnIndex === 3 ? 'is-rhs' : ''}
                  >
                    {value}
                  </span>
                ))}
              </div>
            ))}
          </figure>
          <ol className="bridge-operations">
            <li>
              <span>01</span>
              <MathText tex={String.raw`R_1\leftrightarrow R_2`}>
                {null}
              </MathText>
              <small>move 4 into the pivot</small>
            </li>
            <li>
              <span>02</span>
              <MathText tex={String.raw`R_3\leftarrow R_3-0.5R_1`}>
                {null}
              </MathText>
              <small>{'$2\\to0$'}</small>
            </li>
            <li>
              <span>03</span>
              <MathText tex={String.raw`R_3\leftarrow R_3-0.5R_2`}>
                {null}
              </MathText>
              <small>{'$1\\to0$'}</small>
            </li>
          </ol>
          <figure
            className="lecture-matrix is-result"
            aria-label="Upper triangular augmented matrix: rows 4 4 0 12; 0 2 2 10; 0 0 1 3"
          >
            <figcaption>
              Result ·{' '}
              <MathText tex={String.raw`[\mathtt{U\_raw}\mid c]`}>
                {null}
              </MathText>
            </figcaption>
            {[
              [4, 4, 0, 12],
              [0, 2, 2, 10],
              [0, 0, 1, 3],
            ].map((row, rowIndex) => (
              <div key={rowIndex}>
                {row.map((value, columnIndex) => (
                  <span
                    key={columnIndex}
                    className={cn(
                      columnIndex === 3 && 'is-rhs',
                      rowIndex > 0 && columnIndex < rowIndex && 'is-zero',
                    )}
                  >
                    {value}
                  </span>
                ))}
              </div>
            ))}
          </figure>
        </div>
        <p className="bridge-conclusion">
          <span>Back-substitution</span>
          <strong>{'$x = (1, 2, 3)$'}</strong>
        </p>
      </section>

      <aside className="source-note mt-14">
        <span>Source note</span>
        <p>
          Each lab adapts one notebook idea into a small teaching example. Run
          the full <em>Foundations of LADS</em> notebook in Colab for the larger
          version and extensions.
        </p>
      </aside>
    </ChapterOverview>
  );
}
