import type { Metadata } from 'next';
import { ChapterOverview } from '@/components/chapter-overview';
import { MathText } from '@/components/math-text';
import { chapterFourSections } from '@/lib/chapter-four-data';

export const dynamic = 'force-static';
export const metadata: Metadata = {
  title: 'Chapter 4 · Orthogonality and Approximation · KAIST MAS110',
  description:
    'Four guided Lecture 4 labs with consistent notation, runnable notebooks, and interactive geometry: inner products, polynomials, QR, and least squares.',
};

const concepts = [
  [
    'Inner product',
    String.raw`\langle u,v\rangle=u^\top v`,
    'Use the standard Euclidean inner product to measure length and perpendicularity in this lab.',
  ],
  [
    'Polynomial metric',
    String.raw`\langle f,g\rangle=\int_{-1}^{1}f(t)g(t)\,dt=c^\top Gd`,
    'Change the inner product from a dot product to an integral while keeping the same projection logic.',
  ],
  [
    'Reduced QR',
    String.raw`A=QR,\quad Q^\top Q=I_n`,
    'Orthonormal columns give simple projection coordinates. For $m>n$, the matrix $QQ^\\top$ projects onto an $n$-dimensional subspace of $\\mathbb R^m$.',
  ],
  [
    'Least squares',
    String.raw`A^\top(b-A\hat{\theta})=0`,
    'Choose the nearest reachable output. Independent columns make the coefficients unique.',
  ],
];

export default function ChapterFourHome() {
  return (
    <ChapterOverview
      chapter={4}
      topic="Geometry"
      title="Orthogonality and Approximation"
      question={'When $b$ is out of reach, which output is closest?'}
      sections={chapterFourSections}
    >
      <section className="py-12 sm:py-16" aria-labelledby="concepts-title">
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">Lecture 4</p>
            <h2 id="concepts-title" className="section-title">
              Four ideas behind the fit
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-muted-foreground">
            Read the geometry first, then follow the same matrix through the
            code.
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
          <p className="section-kicker">
            The running example · printed slide 67
          </p>
          <h2 id="bridge-title" className="section-title mt-2">
            A best fit still has a residual
          </h2>
          <p className="mt-3 max-w-xl text-base leading-7 text-muted-foreground">
            {
              'For $A=\\begin{pmatrix}-1&1\\\\0&1\\\\1&0\\end{pmatrix}$ and $b=(1,1,1)^\\top$, no coefficient gives an exact fit. The nearest reachable output is $\\hat b=(2/3,4/3,2/3)^\\top$.'
            }
          </p>
        </div>
        <div className="bridge-flow">
          <figure
            className="lecture-matrix"
            aria-label="Observed output b: 1, 1, 1"
          >
            <figcaption>{'$b$ · observed'}</figcaption>
            {[[1], [1], [1]].map((row, i) => (
              <div key={i}>
                {row.map((value, j) => (
                  <span key={j}>{value}</span>
                ))}
              </div>
            ))}
          </figure>
          <ol className="bridge-operations">
            <li>
              <span>01</span>
              <MathText tex={String.raw`\hat\theta=(2/3,4/3)^\top`}>
                {null}
              </MathText>
              <small>two coefficients</small>
            </li>
            <li>
              <span>02</span>
              <MathText tex={String.raw`\hat b=A\hat\theta`}>{null}</MathText>
              <small>three fitted values</small>
            </li>
            <li>
              <span>03</span>
              <MathText tex={String.raw`A^\top(b-\hat b)=0`}>{null}</MathText>
              <small>a perpendicular residual</small>
            </li>
          </ol>
          <figure
            className="lecture-matrix is-result"
            aria-label="Residual e: 1/3, minus 1/3, 1/3"
          >
            <figcaption>
              <MathText tex={String.raw`e=b-\hat b`}>{null}</MathText>
            </figcaption>
            {[['1/3'], ['−1/3'], ['1/3']].map((row, i) => (
              <div key={i}>
                {row.map((value, j) => (
                  <span key={j}>{value}</span>
                ))}
              </div>
            ))}
          </figure>
        </div>
        <p className="bridge-conclusion">
          <span>Chapter 4</span>
          <strong>
            {
              'The fit lies in $\\operatorname{Col}(A)$ and the residual lies in its orthogonal complement.'
            }
          </strong>
        </p>
      </section>
      <section
        className="lecture-notation"
        aria-labelledby="chapter-notation-heading"
      >
        <p className="section-kicker">One notation across the chapter</p>
        <h2 id="chapter-notation-heading" className="section-title mt-3">
          Keep the object and its coordinates separate
        </h2>
        <dl className="notation-ledger">
          <div>
            <dt>
              <MathText>
                {'$\\langle\\cdot,\\cdot\\rangle$ and $\\lVert\\cdot\\rVert$'}
              </MathText>
            </dt>
            <dd>
              {
                'The stated inner product determines the norm. Labs 4.1, 4.3, and 4.4 use the Euclidean dot product. Lab 4.2 uses the integral on $[-1,1]$. The lecture’s $|v|$ is written $\\Vert v\\Vert$ here.'
              }
            </dd>
          </div>
          <div>
            <dt>
              <MathText>{'$\\varphi$ and $\\hat\\theta$'}</MathText>
            </dt>
            <dd>
              {
                '$\\varphi$ denotes an angle. $\\theta$ and $\\hat{\\theta}$ are candidate and minimizing model coefficients. Polynomial coordinate vectors use $c,d$ and the function argument is $t$.'
              }
            </dd>
          </div>
          <div>
            <dt>
              <MathText>{'$A$ and $G$'}</MathText>
            </dt>
            <dd>
              {
                '$A$ stores Euclidean input columns. The Gram matrix $G$ represents the polynomial metric in 4.2 and equals $A^\\top A$ in 4.4. We write $G$ for the polynomial Gram matrix that the lecture calls $A$.'
              }
            </dd>
          </div>
          <div>
            <dt>
              <MathText>{'$Q$, $R$, $P$'}</MathText>
            </dt>
            <dd>
              {
                '$Q$ stores orthonormal columns, $R$ stores reconstruction coefficients, and $P$ acts on ambient vectors as a projection. For reduced $Q$ with more rows than columns, $Q^\\top Q=I_n$ and $QQ^\\top$ projects onto the column space of $Q$.'
              }
            </dd>
          </div>
        </dl>
      </section>
      <aside className="source-note">
        <span>Lecture reference</span>
        <p>
          All four labs follow Wooseok Ha’s Lecture 4 with section-specific
          slide references. Read them in order or open any lab directly. Each
          page has an interactive explorer, a code trace, and a maintained
          notebook in this project’s GitHub repository.
        </p>
      </aside>
    </ChapterOverview>
  );
}
