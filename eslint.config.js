import eslintPluginAstro from 'eslint-plugin-astro';

export default [
  { ignores: ['dist/', '.astro/', 'node_modules/', '.wrangler/'] },
  ...eslintPluginAstro.configs['flat/recommended'],
];
