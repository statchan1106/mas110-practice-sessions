export const chapterEightNotes = [
  {
    title: 'Signed volume and the determinant rules',
    slides: 'Printed slides 2–13',
    paragraphs: [
      'The rows of $A$ form the edges of a parallelepiped with volume $|\\det A|$. The determinant assigns a sign to that volume. The three axioms give $\\det(I_n)=1$, flip the sign after a row swap, and make $\\det$ linear in each row. Equal rows force zero, so adding a multiple of one row to another preserves $\\det A$. For a triangular matrix, the determinant is the product of the diagonal entries.',
      'Expand each row in the standard basis. Terms with a repeated basis row vanish, leaving one term for each permutation $\\sigma$. Its coefficient is multiplied by $\\operatorname{sign}(\\sigma)$, the sign of the row swaps. Reindexing by $\\sigma^{-1}$ gives the column version and proves the transpose rule. Multiplicativity gives $\\det(A^{-1})=1/\\det A$ when $A$ is invertible.',
    ],
    equations: [
      '\\det A=\\sum_{\\sigma}\\operatorname{sign}(\\sigma)\\prod_{i=1}^{n}a_{i\\sigma(i)}\\qquad (8.2)',
      '\\begin{gathered}\\det(AB)=\\det(A)\\det(B)\\\\ \\det(A^\\top)=\\det A\\\\ A\\text{ invertible}\\iff\\det A\\ne 0\\end{gathered}',
    ],
  },
  {
    title: 'Cofactors and the second-difference matrix',
    slides: 'Printed slides 14–16',
    paragraphs: [
      'Delete row $i$ and column $j$ to form the minor matrix $A_{ij}$. The cofactor $C_{ij}$ is its determinant with sign $(-1)^{i+j}$. Grouping the permutation terms by the entry selected from one row gives the expansion along that row. The transpose rule gives the corresponding expansion along a column.',
      'In Example 8.1, the second-difference matrix has $2$ on its diagonal and $-1$ immediately above and below it. Elimination preserves the determinant and leaves an upper triangular matrix. If the previous pivot is $d_{i-1}$, adding $1/d_{i-1}$ times the previous row to row $i$ clears its entry below the diagonal. The new pivot is $d_i$ and the diagonal product telescopes.',
    ],
    equations: [
      '\\begin{gathered}C_{ij}=(-1)^{i+j}\\det(A_{ij})\\\\ \\det A=\\sum_{j=1}^n a_{ij}C_{ij}\\\\ \\phantom{\\det A}=\\sum_{j=1}^n a_{ji}C_{ji}\\end{gathered}',
      'd_1=2,\\qquad d_i=2-\\frac{1}{d_{i-1}}=\\frac{i+1}{i}',
      '\\det A=2\\cdot\\frac{3}{2}\\cdot\\frac{4}{3}\\cdots\\frac{n+1}{n}=n+1',
    ],
  },
  {
    title: 'Schur complements and low-rank determinants',
    slides: 'Printed slides 17–20',
    paragraphs: [
      'For a block matrix $A$, assume $A_{11}$ is invertible. Subtract $A_{21}A_{11}^{-1}$ times the first block row from the second to eliminate $A_{21}$. The resulting block upper triangular matrix has diagonal blocks $A_{11}$ and the Schur complement $A_{22}-A_{21}A_{11}^{-1}A_{12}$. Equation (8.4) multiplies their determinants.',
      'For $U,V\\in\\mathbb R^{n\\times k}$, the identity (8.5) moves the determinant from size $n$ to size $k$. With invertible $A$, factor $A+UV^\\top=A(I_n+A^{-1}UV^\\top)$ and apply (8.5) to $A^{-1}U$ and $V$. For $k=1$, take $U=u$ and $V=v$.',
    ],
    equations: [
      '\\begin{gathered}\\det A=\\det(A_{11})\\\\ {}\\times\\det(A_{22}-A_{21}A_{11}^{-1}A_{12})\\end{gathered}',
      '\\begin{gathered}\\det(I_n+UV^\\top)\\\\ =\\det(I_k+V^\\top U)\\quad (8.5)\\end{gathered}',
      '\\begin{gathered}\\det(A+UV^\\top)=\\det A\\\\ {}\\times\\det(I_k+V^\\top A^{-1}U)\\quad (8.6)\\\\[4pt] \\det(A+uv^\\top)=\\det A\\\\ {}\\times(1+v^\\top A^{-1}u)\\quad (8.7)\\end{gathered}',
    ],
  },
  {
    title: 'Woodbury and Sherman–Morrison',
    slides: 'Printed slides 21–24',
    paragraphs: [
      'Assume $A$ is invertible and set $K=I_k+V^\\top A^{-1}U$. The determinant lemma shows that $A+UV^\\top$ is invertible exactly when $K$ is. For $A=I_n$, multiplying the candidate $I_n+UBV^\\top$ by the update gives a correction that vanishes if $(I_k+V^\\top U)B=-I_k$. Factor out $A$ to extend the resulting inverse to Woodbury. When $k=1$, the condition is $1+v^\\top A^{-1}u\\ne0$.',
      'To solve $(A+UV^\\top)x=b$, first solve $AW=U$ and $Az=b$. The remaining solve uses $K=I_k+V^\\top W$. Its output $c$ gives the correction $Wc$ to $z$. These steps compute $x$ using linear solves without forming an inverse matrix.',
    ],
    equations: [
      '\\begin{gathered}(A+UV^\\top)^{-1}=A^{-1}\\\\ {}-A^{-1}UK^{-1}V^\\top A^{-1}\\quad (8.10)\\end{gathered}',
      '\\begin{gathered}(A+uv^\\top)^{-1}=A^{-1}\\\\ {}-\\frac{A^{-1}uv^\\top A^{-1}}{1+v^\\top A^{-1}u}\\quad (8.11)\\end{gathered}',
      'Kc=V^\\top z,\\qquad x=z-Wc',
    ],
  },
];
