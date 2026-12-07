import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const pluginName = 'fireflies';
const pluginManifestPaths = ['.claude-plugin/plugin.json', '.cursor-plugin/plugin.json', '.codex-plugin/plugin.json'];
const marketplacePaths = ['.claude-plugin/marketplace.json', '.agents/plugins/marketplace.json'];
const jsonPaths = ['package.json', '.mcp.json', ...pluginManifestPaths, ...marketplacePaths];
const sharedManifestFields = ['name', 'version', 'description'];
const requiredHttpServers = ['fred', 'fireflies'];
const frontmatterPattern = /^---\n([\s\S]*?)\n---\n/;
const frontmatterLinePattern = /^([\w-]+):\s*(.*)$/;
const surroundingQuotesPattern = /^(["'])(.*)\1$/;

const parseJson = (path) => {
  try {
    return { value: JSON.parse(readFileSync(join(root, path), 'utf8')) };
  } catch (error) {
    return { error: error.message };
  }
};

const documents = new Map(jsonPaths.map((path) => [path, parseJson(path)]));
const getDocument = (path) => documents.get(path).value;

const skillDirectories = readdirSync(join(root, 'skills'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

const getSkillPath = (skill) => join(root, 'skills', skill, 'SKILL.md');

const parseFrontmatter = (text) => {
  const block = frontmatterPattern.exec(text)?.[1] ?? '';

  const pairs = block
    .split('\n')
    .map((line) => frontmatterLinePattern.exec(line))
    .filter(Boolean)
    .map(([, key, value]) => [key, value.trim().replace(surroundingQuotesPattern, '$2')]);

  return Object.fromEntries(pairs);
};

const getFrontmatterProblems = (skill) => {
  const frontmatter = parseFrontmatter(readFileSync(getSkillPath(skill), 'utf8'));
  const nameProblem = frontmatter.name === skill ? [] : [`skills/${skill}/SKILL.md: name "${frontmatter.name ?? ''}" must be "${skill}"`];
  const descriptionProblem = frontmatter.description ? [] : [`skills/${skill}/SKILL.md: description is missing or empty`];

  return [...nameProblem, ...descriptionProblem];
};

const isHttpServer = (server) => {
  const config = getDocument('.mcp.json')?.mcpServers?.[server];

  return config?.type === 'http' && Boolean(config.url);
};

const getManifestFieldProblems = (field) => {
  const values = pluginManifestPaths.map((path) => `${path}=${JSON.stringify(getDocument(path)?.[field])}`);
  const distinctValues = new Set(pluginManifestPaths.map((path) => getDocument(path)?.[field]));

  return distinctValues.size === 1 ? [] : [`${field} differs across plugin.json files: ${values.join(', ')}`];
};

const checks = [
  {
    name: 'json',
    run: () => [...documents].filter(([, document]) => document.error).map(([path, document]) => `${path}: ${document.error}`),
  },
  {
    name: 'manifests',
    run: () => sharedManifestFields.flatMap(getManifestFieldProblems),
  },
  {
    name: 'version',
    run: () =>
      pluginManifestPaths
        .filter((path) => getDocument(path)?.version !== getDocument('package.json')?.version)
        .map((path) => `${path}: version ${getDocument(path)?.version} does not match package.json ${getDocument('package.json')?.version}`),
  },
  {
    name: 'skills',
    run: () => skillDirectories.filter((skill) => !existsSync(getSkillPath(skill))).map((skill) => `skills/${skill}/ has no SKILL.md`),
  },
  {
    name: 'frontmatter',
    run: () => skillDirectories.filter((skill) => existsSync(getSkillPath(skill))).flatMap(getFrontmatterProblems),
  },
  {
    name: 'marketplace',
    run: () =>
      marketplacePaths.flatMap((path) =>
        (getDocument(path)?.plugins ?? [])
          .filter((plugin) => plugin.name !== pluginName)
          .map((plugin) => `${path}: plugin "${plugin.name}" must be "${pluginName}"`),
      ),
  },
  {
    name: 'mcp',
    run: () =>
      requiredHttpServers
        .filter((server) => !isHttpServer(server))
        .map((server) => `.mcp.json: mcpServers.${server} must be an http server with a url`),
  },
];

const problems = checks.flatMap((check) => check.run().map((problem) => `${check.name}: ${problem}`));

if (problems.length > 0) {
  problems.forEach((problem) => console.error(problem));
  process.exit(1);
}

console.log('ok');
