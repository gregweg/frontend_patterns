import { expect, afterEach } from "vitest";
import { cleanup } from "@testing-library/react";
import matchers from "@testing-library/jest-dom/matchers";

expect.extend(matchers);
afterEach(() => cleanup());

// Polyfill IntersectionObserver for tests
class IO {
  constructor(cb: any) { this.cb = cb; }
  cb: any;
  observe() {}
  disconnect() {}
}
// @ts-ignore
(global as any).IntersectionObserver = IO;