import * as fs from 'node:fs';
import * as path from 'node:path';
import { renderPackageTemplate } from './init.js';

describe('renderPackageTemplate', () => {
  const template = fs.readFileSync(
    path.join(process.cwd(), 'templates/package.json.template'),
    'utf-8'
  );

  it('depends on the papacore version that creates the project', () => {
    const pkg = JSON.parse(renderPackageTemplate(template, 'my-project', '0.3.1'));

    expect(pkg.name).toBe('my-project');
    expect(pkg.devDependencies.papacore).toBe('^0.3.1');
  });

  it('leaves no placeholder behind', () => {
    const rendered = renderPackageTemplate(template, 'my-project', '0.3.1');

    expect(rendered).not.toMatch(/\{\{\w+\}\}/);
  });
});
