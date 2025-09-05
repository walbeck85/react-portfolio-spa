/* eslint-env jest */
import { render, screen } from "@testing-library/react";
import ProjectCard from "../src/components/ProjectCard";   // 👈 point to src/components

const mockProject = {
  id: "t1",
  title: "Test Project",
  description: "A sample description",
};

test("displays project title and description", () => {
  render(<ProjectCard project={mockProject} onRemove={() => {}} />);
  expect(screen.getByText(/test project/i)).toBeInTheDocument();
  expect(screen.getByText(/sample description/i)).toBeInTheDocument();
});