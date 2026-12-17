module.exports = {
  testEnvironment: 'jsdom',
  transform: { '^.+\\.[jt]sx?$': ['babel-jest', { configFile: false, babelrc: false, presets: [['@babel/preset-env', { targets: { node: 'current' } }], ['@babel/preset-react', { runtime: 'automatic' }]] }] },
  moduleNameMapper: {
    '^react-native$': '<rootDir>/__mocks__/react-native.jsx',
    '^expo-constants$': '<rootDir>/__mocks__/expo-constants.js',
    '^@react-native-async-storage/async-storage$': '<rootDir>/__mocks__/async-storage.js',
    '^react-router-native$': '<rootDir>/__mocks__/react-router-native.jsx'
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js']
};
