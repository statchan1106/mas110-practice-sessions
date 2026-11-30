import { syncPracticeNotebooks } from './practice-notebook.mjs';

const notebookExamples = {
  'positive-definite': {
    outputs: [
      String.raw`print("Ax =", Ax, "\nQuadratic form =", quadratic)`,
      String.raw`print("L =\n", L, "\nR =\n", R, "\nRebuilt A =\n", rebuilt, "\nMatches A:", rebuild_ok)`,
      String.raw`print("Rx =", Rx, "\nSquared length =", squared_length, "\nMatches the quadratic form:", length_ok)`,
    ],
    checks: [
      'assert np.allclose(Ax, [1, -1])',
      'assert np.isclose(quadratic, 2)',
      'assert np.allclose(R, np.array([[5, 4], [0, 3]]) / np.sqrt(5))',
      'assert rebuild_ok and length_ok',
    ],
    experiment:
      'Change `x` to `np.array([1., 1.])` in the first cell. Predict the new quadratic form and whether the Cholesky factor changes. Rerun the three example cells and compare the two routes to the scalar.',
  },
  'symmetric-eigenvalues': {
    outputs: [
      String.raw`print("Ascending =", lam_asc, "\nDescending =", lam, "\nV =\n", V)`,
      String.raw`print("Eigenbasis coordinates =", coords, "\nWeights =", weights, "\nRayleigh quotient =", rayleigh, "\nDirect =", direct)`,
      String.raw`print("B =\n", B, "\nUpdated eigenvalues =", lam_updated, "\nInterlaces:", interlaces)`,
    ],
    checks: [
      'assert np.allclose(lam_asc, [1, 9]) and np.allclose(lam, [9, 1])',
      'assert np.allclose(A @ V, V * lam)',
      'assert np.allclose(weights, [0.5, 0.5]) and np.allclose([rayleigh, direct], [5, 5])',
      'assert np.allclose(lam_updated, [(11 + np.sqrt(65)) / 2, (11 - np.sqrt(65)) / 2])',
      'assert interlaces',
    ],
    experiment:
      'Change `q` to `np.array([1., 1.])`. This is parallel to the first eigenvector. Predict which eigenvalue will move and rerun the update cell to check.',
  },
};

await syncPracticeNotebooks(
  '/lib/chapter-seven-data.ts',
  'chapterSevenSections',
  notebookExamples,
);
