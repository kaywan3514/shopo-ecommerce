// ! کانفیگ تستینگ : تست نویسی ::

import nextJest from "next/jest.js";

const createJestConfig = nextJest({
  dir: "./",
});

/** @type {import('jest').Config} */
const config = {
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  testEnvironment: "jest-environment-jsdom",
  // 👇 این خط به Jest میگه که علامت @ یعنی ریشه پروژه 👇
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
  },
};

export default createJestConfig(config);

// ------------------------------------------
// import nextJest from 'next/jest.js'

// const createJestConfig = nextJest({
//   dir: './',
// })

// /** @type {import('jest').Config} */
// const config = {
//   setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
//   testEnvironment: 'jest-environment-jsdom',
// }

// export default createJestConfig(config)
