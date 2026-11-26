module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    import: [
      'step-definitions/**/*.js',
      'support/**/*.js'
    ],
    format: [
      'progress-bar',
      'html:artifacts/reports/cucumber-report.html'
    ]
  }
};
