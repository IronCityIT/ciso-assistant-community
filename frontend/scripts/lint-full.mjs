// Full-project ESLint with bounded worker memory. No hand-picked source paths.
import { execFileSync, spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';

const frontend = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tracked = execFileSync(
	'git',
	['ls-files', '--cached', '--others', '--exclude-standard', '-z'],
	{ cwd: frontend, maxBuffer: 32 * 1024 * 1024 }
)
	.toString('utf8')
	.split('\0')
	.filter(Boolean);
const files = [...new Set(tracked)]
	.filter((file) => /\.(?:[cm]?[jt]sx?|svelte)$/.test(file))
	.sort();
if (files.length === 0) {
	console.error('FAIL: No frontend JavaScript, TypeScript or Svelte files discovered.');
	process.exit(1);
}
const batchSize = Number(process.env.ICIT_ESLINT_BATCH_SIZE || '80');
if (!Number.isInteger(batchSize) || batchSize < 1 || batchSize > 200) {
	console.error('FAIL: ICIT_ESLINT_BATCH_SIZE must be an integer from 1 to 200.');
	process.exit(1);
}
const batches = [];
for (let index = 0; index < files.length; index += batchSize) {
	batches.push(files.slice(index, index + batchSize));
}
console.log(
	'Full-project ESLint scope: ' +
		files.length +
		' tracked source/test/config files in ' +
		batches.length +
		' batches.'
);
if (process.argv.includes('--list')) {
	console.log(JSON.stringify({ fileCount: files.length, batchCount: batches.length, files }));
	process.exit(0);
}
const eslintCLI = resolve(frontend, 'node_modules/eslint/bin/eslint.js');
if (!existsSync(eslintCLI)) {
	console.error('FAIL: ESLint is missing; install locked dependencies first.');
	process.exit(1);
}
let failed = 0;
for (const [index, batch] of batches.entries()) {
	console.log(
		'ESLint batch ' + (index + 1) + '/' + batches.length + ' (' + batch.length + ' files)'
	);
	const result = spawnSync(process.execPath, [eslintCLI, '--no-warn-ignored', ...batch], {
		cwd: frontend,
		env: { ...process.env, NODE_OPTIONS: '--max-old-space-size=2048' },
		stdio: 'inherit'
	});
	if (result.error || result.status !== 0) {
		failed++;
		console.error(
			'FAIL: ESLint batch ' +
				(index + 1) +
				': ' +
				(result.error?.message ?? 'exit ' + result.status)
		);
	}
}
if (failed) {
	console.error('FAIL: ' + failed + '/' + batches.length + ' ESLint batches failed.');
	process.exit(1);
}
console.log('PASS: ESLint checked all ' + files.length + ' source, test and configuration files.');
