/* eslint-env jest */
import { render, screen } from "@testing-library/react";
import App from "../src/App";

test("renders the Add Project header", () => {
  render(<App />);
  // Be specific: query the level-2 heading named “Add Project”
  expect(
    screen.getByRole("heading", { name: /add project/i, level: 2 })
  ).toBeInTheDocument();
});