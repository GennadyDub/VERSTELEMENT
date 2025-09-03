/** @type {import('eslint').Linter.Config} */
module.exports = {
root: true,
extends: [
'@delement/eslint-config-master',
],
parserOptions: {
ecmaVersion: 'latest',
sourceType: 'module'
},
ignorePatterns: [
'dist',
'public'
],
rules: {

}
};
