import { syncPracticeNotebooks } from './practice-notebook.mjs';

await syncPracticeNotebooks(
  '/lib/chapter-eight/determinant.ts',
  'determinantLab',
  {
    determinant: {
      outputs: [
        String.raw`print("A_11 =\n", A11, "\nA_12 =\n", A12, "\nCofactors =", cofactors, "\nDeterminant =", det_cofactors)`,
        String.raw`print("D =\n", D, "\nPivots =", pivots, "\nProduct =", det_pivots)`,
        String.raw`print("A^{-1}u =", w, "\nv^T A^{-1}u =", correction, "\nUpdated A =\n", updated, "\nDeterminant by lemma =", det_lemma, "\nDirect determinant =", det_direct)`,
      ],
      checks: [
        'assert np.allclose(cofactors, [3, 2])',
        'assert np.allclose(pivots, [2, 3 / 2, 4 / 3])',
        'assert np.allclose(D, np.triu(D))',
        'assert np.allclose([det_cofactors, det_pivots], [4, 4])',
        'assert np.allclose(A @ w, u) and np.isclose(correction, 3 / 4)',
        'assert np.allclose([det_lemma, det_direct], [7, 7])',
      ],
      experiment:
        'In the update cell, add `v = np.array([0., 1., 0.])` just after the line that sets `u = v`. Which entry changes now? Read the matching coordinate of `w` to predict the new determinant, then rerun the update cell.',
    },
  },
);
