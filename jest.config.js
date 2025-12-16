/** @type {import("jest").Config} **/
export default {
  preset: 'ts-jest',
  testEnvironment: "node",
  extensionsToTreatAsEsm: ['.ts'],
  moduleNameMapper: {
    '^@controllers/(.*)$': '<rootDir>/src/controllers/$1',
    '^@middlewares/(.*)$': '<rootDir>/src/middlewares/$1',
    '^@schemas/(.*)$': '<rootDir>/src/schemas/$1',
    '^@interfaces/(.*)$': '<rootDir>/src/interfaces/$1',
  },
  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      {
        useESM: true,
      },
    ],
  },
};