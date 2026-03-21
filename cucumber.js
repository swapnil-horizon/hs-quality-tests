module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    requireModule: ['ts-node/register'],
    require: ['tests/bdd/support/**/*.ts', 'tests/bdd/steps/**/*.ts'],
    format: ['progress-bar'],
    publishQuiet: true
  }
};
