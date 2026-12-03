import { ChapterOverview } from '@/components/chapter-overview';
import { MathText } from '@/components/math-text';
import type { Metadata } from 'next';

import { chapterThreeSections } from '@/lib/chapter-three-data';

export const metadata: Metadata = {
  title: 'Chapter 3 · Vector Spaces and Linear Transformations · KAIST MAS110',
  description:
    'Vector spaces, null spaces, rank, and linear transformations traced from code to geometry.',
};

export const dynamic = 'force-static';

const concepts = [
  [
    'Reachability',
    String.raw`b\in\operatorname{Col}(A)`,
    'A solution exists exactly when $b$ is reachable from the columns of $A$.',
  ],
  [
    'Uniqueness',
    String.raw`\operatorname{Null}(A)=\{0\}`,
    'If a solution exists, it is unique exactly when no nonzero input direction disappears.',
  ],
  [
    'Dimension',
    String.raw`\operatorname{rank}(A)+\operatorname{nullity}(A)=n`,
    'For $A\\in\\mathbb R^{m\\times n}$, the number of pivots plus the number of free variables equals $n$, the number of input coordinates.',
  ],
  [
    'Linear map',
    'A(cx+y)=cAx+Ay',
    'A matrix preserves vector addition and scalar multiplication.',
  ],
];

export default function ChapterThreeHome() {
  return (
    <ChapterOverview
      chapter={3}
      topic="Structure"
      title="Vector Spaces and Linear Transformations"
      question="What does a matrix keep, collapse, and reach?"
      sections={chapterThreeSections}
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
            Follow an input through the matrix and ask what survives at the
            output.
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
          <p className="section-kicker">Structure bridge</p>
          <h2 id="bridge-title" className="section-title mt-2">
            Different inputs can reach the same output
          </h2>
          <p className="mt-3 max-w-xl text-base leading-7 text-muted-foreground">
            {
              'For $A=\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$, the nonzero direction $z=(-2,1)^\\top$ disappears. Adding $z$ to an input cannot change the output. Each row in the display below lists one vector’s coordinates.'
            }
          </p>
        </div>
        <div className="bridge-flow">
          <figure
            className="lecture-matrix"
            aria-label="Two inputs: 3, 0 and 1, 1"
          >
            <figcaption>{'Inputs · $x$ and $x+z$'}</figcaption>
            {[
              [3, 0],
              [1, 1],
            ].map((row, rowIndex) => (
              <div key={rowIndex}>
                {row.map((value, columnIndex) => (
                  <span key={columnIndex}>{value}</span>
                ))}
              </div>
            ))}
          </figure>
          <ol className="bridge-operations">
            <li>
              <span>01</span>
              <MathText tex={String.raw`z=(-2,1)^\top`}>{null}</MathText>
              <small>a null direction</small>
            </li>
            <li>
              <span>02</span>
              <MathText tex="Az=0">{null}</MathText>
              <small>the direction disappears</small>
            </li>
            <li>
              <span>03</span>
              <MathText tex="A(x+z)=Ax">{null}</MathText>
              <small>the output stays fixed</small>
            </li>
          </ol>
          <figure
            className="lecture-matrix is-result"
            aria-label="The same output 3, 6 appears twice"
          >
            <figcaption>{'Outputs · same $b$'}</figcaption>
            {[
              [3, 6],
              [3, 6],
            ].map((row, rowIndex) => (
              <div key={rowIndex}>
                {row.map((value, columnIndex) => (
                  <span key={columnIndex}>{value}</span>
                ))}
              </div>
            ))}
          </figure>
        </div>
        <p className="bridge-conclusion">
          <span>Chapter 3</span>
          <strong>
            Null space controls uniqueness; column space controls existence.
          </strong>
        </p>
      </section>

      <aside className="source-note mt-14">
        <span>Source note</span>
        <p>
          Labs 3.1–3.2 adapt the <em>Foundations of LADS</em> notebooks. Lab 3.3
          follows the running example in Lecture 3, printed slides 17–31, with a
          companion notebook maintained in this project’s GitHub repository.
        </p>
      </aside>
    </ChapterOverview>
  );
}
