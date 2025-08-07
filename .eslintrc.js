module.exports = {
  root: true,
  extends: [
    '@react-native',
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
  ],
  plugins: [
    'react',
    'react-native',
    'import',
    'unused-imports',
  ],
  env: {
    'react-native/react-native': true,
    es6: true,
    node: true,
  },
  rules: {
    // IMPORT/EXPORT RULES - Catches missing imports
    'import/no-unresolved': 'error',              // Error on imports that can't be found
    'import/named': 'error',                      // Error on incorrect named imports
    'import/default': 'error',                    // Error on incorrect default imports
    'import/no-unused-modules': 'warn',           // Warn on unused modules
    'import/no-duplicates': 'error',              // Error on duplicate imports
    'import/order': ['error', {                   // Organize import order
      'groups': [
        'builtin',
        'external', 
        'internal',
        'parent',
        'sibling',
        'index'
      ],
      'newlines-between': 'always'
    }],
    
    // UNUSED IMPORTS/VARIABLES
    'unused-imports/no-unused-imports': 'error',  // Remove unused imports automatically
    'unused-imports/no-unused-vars': [
      'error',
      {
        vars: 'all',
        varsIgnorePattern: '^_',
        args: 'after-used',
        argsIgnorePattern: '^_',
      },
    ],
    'no-unused-vars': 'off', // Turn off base rule in favor of unused-imports
    
    // REACT RULES - Catches component usage errors
    'react/jsx-uses-react': 'error',              // Prevent React from being marked as unused
    'react/jsx-uses-vars': 'error',               // Prevent variables used in JSX from being marked as unused
    'react/prop-types': 'error',                  // Require PropTypes (we'll set this up)
    'react/display-name': 'error',                // Require display name for components
    'react/jsx-key': 'error',                     // Require key prop in lists
    'react/jsx-no-undef': 'error',                // Prevent undefined components in JSX
    'react/jsx-pascal-case': 'error',             // Enforce PascalCase for components
    'react/no-unescaped-entities': 'error',       // Prevent unescaped HTML entities
    
    // REACT HOOKS RULES
    'react-hooks/rules-of-hooks': 'error',        // Enforce hooks rules
    'react-hooks/exhaustive-deps': 'warn',        // Warn about missing effect dependencies
    
    // GENERAL JAVASCRIPT RULES
    'no-undef': 'error',                          // Error on undefined variables
    'no-unused-expressions': 'error',             // Error on unused expressions
    'no-console': 'warn',                         // Warn on console.log
    'no-debugger': 'error',                       // Error on debugger statements
    'no-unreachable': 'error',                    // Error on unreachable code
    'prefer-const': 'error',                      // Prefer const over let when possible
    'no-var': 'error',                            // Prefer let/const over var
    
    // REACT NATIVE SPECIFIC
    'react-native/no-unused-styles': 'error',     // Error on unused StyleSheet styles
    'react-native/no-inline-styles': 'warn',      // Warn against inline styles
    'react-native/no-color-literals': 'warn',     // Warn against hardcoded colors
    'react-native/split-platform-components': 'error', // Enforce platform-specific components
  },
  settings: {
    react: {
      version: 'detect',
    },
    'import/resolver': {
      node: {
        extensions: ['.js', '.jsx', '.json'],
        paths: ['src'],
      },
    },
  },
};
