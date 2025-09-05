// jest.config.js (ESM)
export default {
  testEnvironment: "jest-environment-jsdom",
  transform: {
    "^.+\\.[jt]sx?$": "babel-jest",
  },
  moduleFileExtensions: ["js", "jsx"],
  setupFilesAfterEnv: ["@testing-library/jest-dom"],
  moduleNameMapper: {
    // Mock CSS (prevents “Unexpected token” when importing .css)
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
    // (Optional) If you import images/fonts, stub them too:
    "\\.(gif|ttf|eot|svg|png|jpg|jpeg|webp)$": "<rootDir>/__mocks__/fileMock.js",
    // (Optional) Path alias like "@/..." -> "src/..."
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  testPathIgnorePatterns: ["/node_modules/", "/dist/"],
};