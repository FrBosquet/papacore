import { transformSync } from '@babel/core';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';

const plugin = path.resolve('src/core/babel/transform-imports-exports.cjs');

let root: string;

const write = (file: string, content = '') => {
  const filePath = path.join(root, file);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content);
};

const setPaths = (paths: Record<string, string[]>) =>
  write('tsconfig.json', JSON.stringify({ compilerOptions: { paths } }));

/** Transform an import of `foo` and return the path given to dc.require */
const requiredPath = (source: string) => {
  const result = transformSync(`import { foo } from '${source}';\nfoo();`, {
    filename: path.join(root, 'src/Datacore/views/View.tsx'),
    babelrc: false,
    configFile: false,
    plugins: [plugin],
  });
  return result?.code?.match(/dc\.require\("(.*)"\)/)?.[1];
};

beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), 'papacore-imports-'));
  write('src/Datacore/utils/files.ts');
  write('src/Datacore/components/card.tsx');
  write('src/Datacore/components/card.stories.tsx');
  write('types/api.d.ts');
  setPaths({ '@/*': ['./src/Datacore/*'] });
});

afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

describe('import resolution', () => {
  it('resolves relative imports', () => {
    expect(requiredPath('../utils/files')).toBe('Datacore/utils/files.js');
    expect(requiredPath('../components/card')).toBe('Datacore/components/card.jsx');
  });

  it('resolves tsconfig aliases to the same output as relative imports', () => {
    expect(requiredPath('@/utils/files')).toBe('Datacore/utils/files.js');
    expect(requiredPath('@/components/card')).toBe('Datacore/components/card.jsx');
    expect(requiredPath('@/components/card.stories')).toBe('Datacore/components/card.stories.jsx');
  });

  it('tries every target of an alias and supports exact aliases', () => {
    setPaths({
      '~/*': ['./src/Datacore/missing/*', './src/Datacore/utils/*'],
      files: ['./src/Datacore/utils/files.ts'],
    });
    expect(requiredPath('~/files')).toBe('Datacore/utils/files.js');
    expect(requiredPath('files')).toBe('Datacore/utils/files.js');
  });

  it('reads paths from an extended tsconfig with comments', () => {
    setPaths({});
    write('tsconfig.base.json', '{ "compilerOptions": { "paths": { "#/*": ["./src/Datacore/*"] } } }');
    write('tsconfig.json', '{\n  // shared config\n  "extends": "./tsconfig.base.json",\n}');
    expect(requiredPath('#/utils/files')).toBe('Datacore/utils/files.js');
  });

  it('leaves packages and targets outside src untouched', () => {
    setPaths({ '*': ['./src/Datacore/*'], api: ['./types/api.d.ts'] });
    expect(requiredPath('luxon')).toBe('luxon');
    expect(requiredPath('api')).toBe('api');
  });

  it('works without a tsconfig', () => {
    fs.rmSync(path.join(root, 'tsconfig.json'));
    expect(requiredPath('../utils/files')).toBe('Datacore/utils/files.js');
    expect(requiredPath('luxon')).toBe('luxon');
  });
});
