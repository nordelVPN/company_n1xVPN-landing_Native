module.exports = [
  {
    ignores: ['node_modules/**', 'build/**', 'production-baseline/**', 'src/assets/**']
  },
  {
    files: ['src/**/*.js', 'webpack/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'commonjs',
      globals: { process: 'readonly',
        document: 'readonly', window: 'readonly', localStorage: 'readonly',
        console: 'readonly', __dirname: 'readonly'
      }
    },
    rules: {
      'no-undef': 'error',
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'no-unreachable': 'error',
      'no-constant-condition': 'error',
      'valid-typeof': 'error',
      'eqeqeq': ['error', 'always']
    }
  }
];
