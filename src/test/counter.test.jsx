import { render, screen, fireEvent } from "@testing-library/react";

import Counter from "../component/counter";
test("counter increments when button clicked", () => {
  render(<Counter/>);
  const button = screen.getByText("Increment");
  fireEvent.click(button);
  expect(screen.getByText("Count: 1")).toBeInTheDocument();
});
