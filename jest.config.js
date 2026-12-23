const path = require('path');
const stripesConfig = require('@folio/jest-config-stripes');
const acqConfig = require('@folio/stripes-acq-components/jest.config');

module.exports = {
  ...stripesConfig,
  setupFiles: [
    ...stripesConfig.setupFiles,
    ...acqConfig.setupFiles,
    path.join(__dirname, './test/jest/setupFiles.js'),
  ],
  // keyboardjs@2.8 ships ESM in lib/, which stripes-components imports directly
  transformIgnorePatterns: stripesConfig.transformIgnorePatterns.map(
    (pattern) => pattern.replace('(?!', '(?!keyboardjs|'),
  ),
};
