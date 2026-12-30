module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [
      2,
      'always',
      [
        'repo',
        'auth',
        'users',
        'trips',
        'members',
        'expenses',
        'settlements',
        'secrets',
        'ui',
        'ci',
        'docs',
        'backend',
        'frontend',
        'shared',
        'db',
        'docker'
      ],
    ],
  },
};
