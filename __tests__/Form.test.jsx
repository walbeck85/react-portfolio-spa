/* eslint-env jest */
import { render, screen, fireEvent } from "@testing-library/react";
import AddProjectForm from "../src/components/AddProjectForm";  // 👈 your actual form

test("submits form with user input", () => {
  const handleAdd = jest.fn();

  render(<AddProjectForm onAdd={handleAdd} />);

  // Adjust selectors to match your labels/placeholders
  fireEvent.change(screen.getByPlaceholderText(/project title/i), {
    target: { value: "Portfolio Revamp" },
  });
  fireEvent.change(screen.getByPlaceholderText(/description/i), {
    target: { value: "New responsive layout" },
  });

  fireEvent.click(screen.getByRole("button", { name: /add/i }));

  expect(handleAdd).toHaveBeenCalledWith({
    title: "Portfolio Revamp",
    description: "New responsive layout",
  });
});