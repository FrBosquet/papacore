import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { copyCommand } from './copy.js';

describe('copyCommand', () => {
  let tmpDir: string;
  let exitCodes: Array<number | string | null | undefined>;
  const originalCwd = process.cwd();
  const originalExit = process.exit;
  const originalLog = console.log;
  const originalError = console.error;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'papacore-copy-'));
    exitCodes = [];
    process.exit = ((code?: number | string | null) => {
      exitCodes.push(code);
    }) as typeof process.exit;
    console.log = () => undefined;
    console.error = () => undefined;
  });

  afterEach(() => {
    process.chdir(originalCwd);
    process.exit = originalExit;
    console.log = originalLog;
    console.error = originalError;
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('reads papacore.json from the project root and copies dist to the vault', async () => {
    const projectDir = path.join(tmpDir, 'project');
    const vaultDir = path.join(tmpDir, 'vault');
    const builtFile = path.join(projectDir, 'dist', 'Datacore', 'views', 'View.jsx');

    fs.mkdirSync(path.dirname(builtFile), { recursive: true });
    fs.writeFileSync(builtFile, 'return {}');
    fs.writeFileSync(
      path.join(projectDir, 'papacore.json'),
      JSON.stringify({ targetVault: vaultDir })
    );

    process.chdir(projectDir);
    await copyCommand({ skipConfirmation: true });

    expect(exitCodes).toEqual([]);
    expect(
      fs.readFileSync(path.join(vaultDir, 'Datacore', 'views', 'View.jsx'), 'utf8')
    ).toBe('return {}');
  });

  it('copies the stylesheet to the papacore CSS snippet, not the vault root', async () => {
    const projectDir = path.join(tmpDir, 'project');
    const vaultDir = path.join(tmpDir, 'vault');

    fs.mkdirSync(path.join(projectDir, 'dist'), { recursive: true });
    fs.writeFileSync(path.join(projectDir, 'dist', 'styles.css'), '.a{}');
    fs.writeFileSync(
      path.join(projectDir, 'papacore.json'),
      JSON.stringify({ targetVault: vaultDir })
    );

    process.chdir(projectDir);
    await copyCommand({ skipConfirmation: true });

    expect(exitCodes).toEqual([]);
    expect(
      fs.readFileSync(path.join(vaultDir, '.obsidian', 'snippets', 'papacore.css'), 'utf8')
    ).toBe('.a{}');
    expect(fs.existsSync(path.join(vaultDir, 'styles.css'))).toBe(false);
  });
});
