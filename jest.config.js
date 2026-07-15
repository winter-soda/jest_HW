const config = {
  moduleFileExtensions: ["js", "jsx"],

  testMatch: ["**/__tests__/**/*.js?(x)", "**/?(*.)+(spec|test).js?(x)"],

  collectCoverageFrom: ["**/*.{js,jsx}", "!node_modules/", "!coverage/"],

  coverageDirectory: "coverage",

  coverageThreshold: {
    global: {
      branches: 100,
      functions: 100,
      lines: 100,
    },
  },
};

module.exports = config;
