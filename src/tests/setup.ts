import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";
// import { server } from "../utils/mock_server";

// beforeAll(() => server.listen({ onUnhandledRequest: "error" })); // Boot up MSW
// afterEach(() => server.resetHandlers()); // Reset temporary variations between isolated tests
// afterAll(() => server.close());
afterEach(() => {
  cleanup();
});
