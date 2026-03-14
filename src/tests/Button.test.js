import { render, screen, fireEvent } from "@testing-library/react";
import Button from "../components/Button";

test("renders correct button text", () => {
  render(<Button label="Click Me" />);
  const buttonElement = screen.getByText("Click Me");
  expect(buttonElement).toBeInTheDocument();
});

test("handles click event", () => {
  const handleClick = jest.fn();

  render(<Button label="Click Me" onClick={handleClick} />);
  const buttonElement = screen.getByText("Click Me");

  fireEvent.click(buttonElement);

  expect(handleClick).toHaveBeenCalledTimes(1);
});