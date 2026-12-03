import { line, maintainedNotebook } from '@/lib/chapter-four/common';
import {
  sourceLinks,
  toneCells,
  type ChapterSection,
} from '@/lib/chapter/shared';

const notebook = maintainedNotebook('Ch8 Determinant.ipynb');
const original = sourceLinks(notebook.filename);

export const determinantLab: ChapterSection = {
  ...notebook,
  slug: 'determinant',
  number: '8.1',
  title: 'From Cofactors to a Rank-One Update',
  shortTitle: 'Determinants',
  summary:
    'Follow one second-difference matrix from a first-row expansion to an elimination trace and a rank-one update.',
  focus: 'Cofactors · Pivots · Update',
  learningGoal:
    'Compute the determinant of the lecture’s second-difference matrix two ways, then use one solve to predict how an update changes it.',
  lectureConcepts: [
    'First-row cofactor expansion',
    'Determinant-preserving row addition',
    'Matrix determinant lemma',
  ],
  notebookNote:
    'Run the same three NumPy steps in Colab, then try updating a different entry of the same matrix.',
  lectureNotes: {
    reference:
      'Wooseok Ha, MAS110 Lecture 8, printed slides 4–8 for row operations, 14–16 for cofactors and Example 8.1, and 19–20 for the determinant lemma.',
    introduction:
      'Keep the lecture’s second-difference matrix at $n=3$. A first-row expansion selects two small submatrices. Elimination records the same determinant in three diagonal entries. The rank-one determinant lemma reuses that value when one matrix entry changes.',
    notation: [
      {
        symbol: '$a_{ij},\\ A_{ij},\\ C_{ij}$',
        meaning:
          'In the cofactor expansion, $a_{ij}$ is one entry, $A_{ij}$ is the submatrix left after deleting row $i$ and column $j$, and $C_{ij}=(-1)^{i+j}\\det(A_{ij})$ is the signed number. The later block-matrix section uses $A_{ij}$ for blocks.',
      },
      {
        symbol: '$D$',
        meaning:
          'In Example 8.1, $D$ is the upper triangular matrix after elimination. It keeps the entries $-1$ immediately above the diagonal. The code stores its three diagonal entries separately in `pivots`.',
      },
      {
        symbol: '$u,v,\\ A^{-1}u$',
        meaning:
          'The two vectors form the update $uv^\\top$. In the code, `np.linalg.solve(A, u)` gives the vector $w=A^{-1}u$ by solving $Aw=u$.',
      },
    ],
    reasoningTitle: 'Why the three calculations work',
    reasoning: [
      {
        title: 'A cofactor carries the sign of its position',
        paragraphs: [
          'The signs for row one are $+,-,+$. Here $\\det(A_{12})=-2$, so the negative sign makes $C_{12}=2$. The corresponding entry of $A$ is $a_{12}=-1$, which makes the final contribution $-2$.',
        ],
        equation: '$\\det(A)=2(3)+(-1)(2)+0=4$',
      },
      {
        title: 'Row addition preserves the determinant',
        paragraphs: [
          'The two elimination operations add a multiple of an earlier row to a later row. The determinant stays the same in each operation. Once $D$ is triangular, its determinant is the product of the diagonal entries. For another input that needs row swaps, account for one sign change per swap.',
        ],
        equation:
          '$\\det(A)=\\det(D)=2\\cdot\\tfrac{3}{2}\\cdot\\tfrac{4}{3}=4$',
      },
      {
        title: 'A rank-one update changes the determinant by one factor',
        paragraphs: [
          'For invertible $A$, equation (8.7) reduces the update to one dot product. The solve gives $w=A^{-1}u$. With $v=e_1$, the dot product $v^\\top w$ selects the first component of $w$.',
        ],
        equation: '$\\det(A+uv^\\top)=\\det(A)(1+v^\\top A^{-1}u)$',
      },
    ],
    checks: [
      {
        question: 'Why can this first-row expansion skip $A_{13}$?',
        answer:
          'Its cofactor is multiplied by $a_{13}=0$, so this term contributes zero.',
      },
      {
        question: 'With $u=e_1$, what changes if you use $v=e_2$?',
        answer:
          'Now the outer product adds one to entry $(1,2)$. The dot product selects the second component of $w$, which is $1/2$, so the new determinant is $4(1+1/2)=6$.',
      },
    ],
    references: [
      { title: 'Original Chapter 8 notebook', url: original.githubUrl },
    ],
  },
  primer: [
    {
      term: 'Cofactor',
      definition:
        'Delete a row and column, take the determinant, and attach the position sign.',
      relation: '$C_{ij}=(-1)^{i+j}\\det(A_{ij})$',
      watchFor:
        'The negative sign at position $(1,2)$ is applied to the submatrix determinant first.',
    },
    {
      term: 'Triangular determinant',
      definition:
        'After row additions eliminate the lower entries, multiply the diagonal pivots.',
      relation: '$\\det(A)=\\det(D)$',
      watchFor:
        'The two row additions preserve the determinant of the running matrix.',
    },
    {
      term: 'Rank-one update',
      definition:
        'Form an outer product from two vectors. One linear solve and one dot product give the determinant multiplier.',
      relation: '$1+v^\\top A^{-1}u$',
      watchFor: 'With $u=v=e_1$, exactly one entry of $A$ increases by one.',
    },
  ],
  walkthrough: {
    eyebrow: 'Lab 8.1 · NumPy',
    title: 'Compute a determinant, then update it',
    objective:
      'Trace the signs, row operations, and one solve on the same $3\\times3$ matrix.',
    source: {
      filename: notebook.filename,
      url: original.githubUrl,
      label: 'Related practice notebook',
      note: 'The walkthrough starts from Lecture 8 Example 8.1 at $n=3$. It adds a cofactor calculation and a specific rank-one update using the lecture’s formulas. The linked notebook has its own pivoted LU and determinant lemma examples.',
    },
    initial: {
      title: 'The second-difference matrix for three coordinates',
      description:
        'The first row contains two nonzero entries. They give two terms in its cofactor expansion.',
      matrices: [
        {
          label: '$A$',
          values: [
            [2, -1, 0],
            [-1, 2, -1],
            [0, -1, 2],
          ],
          cellTones: toneCells(
            [
              [0, 0],
              [0, 1],
            ],
            'source',
          ),
        },
      ],
    },
    steps: [
      {
        title: 'Expand along the first row',
        explanation:
          'Apply the first-row expansion from printed slides 14–15 to the second-difference matrix on slide 16. The last entry is zero, so only two submatrices contribute.',
        watchFor:
          'What are $\\det(A_{11})$ and $\\det(A_{12})$ before applying the position signs?',
        code: [
          'import numpy as np',
          'A = np.array([[2., -1., 0.], [-1., 2., -1.], [0., -1., 2.]])',
          'A11 = A[1:, 1:]',
          'A12 = A[1:, [0, 2]]',
          'minors = np.array([np.linalg.det(A11), np.linalg.det(A12)])',
          'cofactors = np.array([1., -1.]) * minors',
          'det_cofactors = A[0, :2] @ cofactors',
        ].join('\n'),
        lineNotes: [
          line(
            'Import NumPy.',
            'Module',
            'Use arrays and linear algebra functions.',
          ),
          line(
            'Enter the second-difference matrix.',
            'A: (3, 3)',
            'Put $2$ on the diagonal and $-1$ on its neighboring diagonals.',
          ),
          line(
            'Delete row one and column one.',
            '(3, 3) → (2, 2)',
            'Each slice starts at Python index 1 and keeps the remaining rows or columns.',
          ),
          line(
            'Delete row one and column two.',
            '(3, 3) → (2, 2)',
            'Keep the last two rows and choose columns at Python indices 0 and 2.',
          ),
          line(
            'Find both submatrix determinants.',
            '(2, 2) twice → (2,)',
            'The two-by-two determinants are $2\\cdot2-(-1)(-1)=3$ and $(-1)\\cdot2-(-1)\\cdot0=-2$.',
          ),
          line(
            'Apply the position signs.',
            '(2,) by (2,) → (2,)',
            'The first sign keeps $3$. The second sign turns $-2$ into $2$.',
          ),
          line(
            'Weight the cofactors by the first-row entries.',
            '(2,) dot (2,) → scalar',
            'The dot product adds the contributions $2(3)$ and $(-1)(2)$.',
          ),
        ],
        after: {
          title: 'The cofactor expansion gives 4',
          description:
            'The submatrix $A_{11}$ has determinant $3$. The submatrix $A_{12}$ has determinant $-2$, and the position sign makes its cofactor $2$.',
          equation: '$\\det(A)=2(3)+(-1)(2)=4$',
          matrices: [
            {
              label: '$A_{11}$',
              values: [
                [2, -1],
                [-1, 2],
              ],
            },
            {
              label: '$A_{12}$',
              values: [
                [-1, -1],
                [0, 2],
              ],
            },
          ],
        },
      },
      {
        title: 'Eliminate below the diagonal and multiply pivots',
        explanation:
          'Clear the subdiagonal from top to bottom. Each row addition preserves the determinant, and the next one uses the pivot that the first operation leaves behind.',
        watchFor:
          'After clearing the first $-1$ below the diagonal, what does the middle diagonal entry become?',
        code: [
          'D = A.copy()',
          'D[1] -= (D[1, 0] / D[0, 0]) * D[0]',
          'D[2] -= (D[2, 1] / D[1, 1]) * D[1]',
          'pivots = np.diag(D)',
          'det_pivots = np.prod(pivots)',
        ].join('\n'),
        lineNotes: [
          line(
            'Copy the matrix before elimination.',
            '(3, 3) → (3, 3)',
            'Keep $A$ available for the solve in the next step.',
          ),
          line(
            'Clear the first entry in row two.',
            'Length-3 rows → length-3 row',
            'The multiplier is $-1/2$, so subtracting it adds half of row one. The middle pivot becomes $3/2$.',
          ),
          line(
            'Clear the second entry in row three.',
            'Length-3 rows → length-3 row',
            'Use the updated second row. Subtracting the multiplier $-2/3$ times row two leaves the last pivot $4/3$.',
          ),
          line(
            'Read the three diagonal pivots.',
            '(3, 3) → (3,)',
            'Collect the entries $2$, $3/2$, and $4/3$ in order.',
          ),
          line(
            'Multiply the pivots.',
            '(3,) → scalar',
            'Their product is the determinant of the upper triangular $D$.',
          ),
        ],
        after: {
          title: 'The triangular product also gives 4',
          description:
            'The zeros below the diagonal turn $D$ into an upper triangular matrix. The original $A$ stays available for the update.',
          equation: '$\\det(D)=2\\cdot\\tfrac{3}{2}\\cdot\\tfrac{4}{3}=4$',
          matrices: [
            {
              label: '$D$',
              values: [
                [2, -1, 0],
                [0, '3/2', -1],
                [0, 0, '4/3'],
              ],
              cellTones: toneCells(
                [
                  [0, 0],
                  [1, 1],
                  [2, 2],
                ],
                'result',
              ),
            },
          ],
        },
      },
      {
        title: 'Update the determinant with one solve',
        explanation:
          'To practice equation (8.7) from printed slide 20, we choose $u=v=e_1$ for this lab. The equation multiplies the known determinant by $1+v^\\top A^{-1}u$. Compute $A^{-1}u$ as the solution of a linear system.',
        watchFor:
          'Which entry of $A$ will $e_1e_1^\\top$ change? Which coordinate of the solved vector will $v^\\top w$ select?',
        code: [
          'u = v = np.array([1., 0., 0.])',
          'w = np.linalg.solve(A, u)',
          'correction = v @ w',
          'updated = A + np.outer(u, v)',
          'det_lemma = det_pivots * (1 + correction)',
          'det_direct = np.linalg.det(updated)',
        ].join('\n'),
        lineNotes: [
          line(
            'Set both update vectors to the first coordinate direction.',
            'u and v: each (3,)',
            'Both names refer to the same fixed vector $e_1=(1,0,0)^\\top$.',
          ),
          line(
            'Solve the system with right-hand side $u$.',
            '(3, 3) with (3,) → (3,)',
            'Solve $Aw=u$ to obtain $w=(3/4,1/2,1/4)^\\top$.',
          ),
          line(
            'Take the dot product with $v$.',
            '(3,) dot (3,) → scalar',
            'Only the first coordinate survives because $v=e_1$.',
          ),
          line(
            'Form the outer product and add it to $A$.',
            '(3,) outer (3,) → (3, 3)',
            'The only nonzero outer-product entry is a $1$ in position $(1,1)$.',
          ),
          line(
            'Apply the rank-one determinant lemma.',
            'Two scalars → scalar',
            'Multiply the known determinant $4$ by $1+3/4$.',
          ),
          line(
            'Check against a direct determinant.',
            '(3, 3) → scalar',
            'Both computations produce $7$ to floating-point precision.',
          ),
        ],
        after: {
          title: 'Increasing the first diagonal entry gives 7',
          description:
            'The solve gives $w=A^{-1}u$. Its first coordinate supplies the determinant correction, and the direct computation agrees.',
          equation: '$\\det(A+uv^\\top)=4\\left(1+\\tfrac{3}{4}\\right)=7$',
          matrices: [
            {
              label: '$w$',
              values: [[0.75], [0.5], [0.25]],
              cellTones: toneCells([[0, 0]], 'source'),
            },
            {
              label: '$A+uv^\\top$',
              values: [
                [3, -1, 0],
                [-1, 2, -1],
                [0, -1, 2],
              ],
              cellTones: toneCells([[0, 0]], 'result'),
            },
          ],
        },
      },
    ],
  },
};
