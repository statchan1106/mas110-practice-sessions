import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));

export async function syncPracticeNotebooks(modulePath, exportName, examples) {
  const loader = await createServer({
    root,
    configFile: false,
    resolve: { alias: { '@': root } },
    server: { middlewareMode: true, hmr: false },
  });

  let chapter;
  try {
    chapter = (await loader.ssrLoadModule(modulePath))[exportName];
  } finally {
    await loader.close();
  }

  for (const section of [chapter].flat()) {
    writePracticeNotebook(section, examples[section.slug]);
  }
}

function writePracticeNotebook(section, { outputs, checks, experiment }) {
  const { lectureNotes, walkthrough } = section;
  const cells = [];

  function cell(cell_type, source) {
    cells.push({
      cell_type,
      id: 'ch' + section.number.replace('.', '') + '-' + (cells.length + 1),
      metadata: {},
      ...(cell_type === 'code' ? { execution_count: null, outputs: [] } : {}),
      source: source.match(/[^\n]*\n|[^\n]+$/g) ?? [],
    });
  }

  cell(
    'markdown',
    [
      '# Lab ' + section.number + ' · ' + section.title,
      section.learningGoal,
      lectureNotes.reference,
      'Run the cells in order with NumPy. They use the same example as the web walkthrough.',
    ].join('\n\n'),
  );

  cell(
    'markdown',
    '## Notation\n\n' +
      lectureNotes.notation
        .map(({ symbol, meaning }) => '- ' + symbol + ' · ' + meaning)
        .join('\n\n'),
  );

  assert.equal(outputs.length, walkthrough.steps.length);
  for (const [index, step] of walkthrough.steps.entries()) {
    assert.equal(step.code.split('\n').length, step.lineNotes.length);
    cell(
      'markdown',
      [
        '## ' + (index + 1) + '. ' + step.title,
        step.explanation,
        '**Predict first.** ' + step.watchFor,
      ].join('\n\n'),
    );
    cell('code', step.code + '\n' + outputs[index]);
    const equation = step.after.equation;
    if (equation) assert.match(equation, /^\$[^$]+\$$/);
    cell(
      'markdown',
      [step.after.description, equation && '$$' + equation.slice(1, -1) + '$$']
        .filter(Boolean)
        .join('\n\n'),
    );
  }

  cell(
    'markdown',
    '## Verify the original inputs\n\nRun these checks before changing anything.',
  );
  cell('code', checks.join('\n'));
  cell('markdown', '## Try one change\n\n' + experiment);
  cell(
    'markdown',
    '## References\n\n' +
      lectureNotes.references
        .map(({ title, url }) => '- [' + title + '](' + url + ')')
        .join('\n'),
  );

  fs.writeFileSync(
    path.join(root, 'notebooks', section.filename),
    JSON.stringify(
      {
        cells,
        metadata: {
          kernelspec: {
            display_name: 'Python 3',
            language: 'python',
            name: 'python3',
          },
          language_info: { name: 'python' },
        },
        nbformat: 4,
        nbformat_minor: 5,
      },
      null,
      2,
    ) + '\n',
  );
  console.log('Updated ' + section.filename);
}
