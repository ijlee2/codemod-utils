import { decideVersion } from '@codemod-utils/blueprints';

const latestVersions = new Map([
  ['@changesets/cli', '3.1.0'],
  ['@codemod-utils/ast-javascript', '4.4.2'],
  ['@codemod-utils/ast-template', '4.1.4'],
  ['@codemod-utils/ast-template-tag', '2.9.0'],
  ['@codemod-utils/blueprints', '3.2.2'],
  ['@codemod-utils/ember', '4.2.2'],
  ['@codemod-utils/files', '4.2.2'],
  ['@codemod-utils/package-json', '4.2.1'],
  ['@codemod-utils/tests', '3.5.2'],
  ['@codemod-utils/threads', '1.1.3'],
  ['@ijlee2-frontend-configs/changesets', '3.0.4'],
  ['@ijlee2-frontend-configs/oxlint-node', '0.6.0'],
  ['@ijlee2-frontend-configs/prettier', '3.5.0'],
  ['@ijlee2-frontend-configs/typescript', '4.5.0'],
  ['@types/node', '22.20.7'],
  ['@types/yargs', '17.0.35'],
  ['concurrently', '10.0.7'],
  ['oxlint', '1.95.0'],
  ['oxlint-tsgolint', '7.0.2009'],
  ['pnpm', '12.23.0'],
  ['prettier', '3.10.1'],
  ['typescript', '6.0.3'],
  ['yargs', '18.2.0'],
]);

export function getVersion(packageName: string): string {
  return decideVersion(packageName, {
    dependencies: new Map(),
    latestVersions,
  });
}
