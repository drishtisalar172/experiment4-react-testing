import { render, screen, fireEvent } from "@testing-library/react";
import Form from "../components/Form";

test("shows validation message when input is empty", () => {
  render(<Form />);

  fireEvent.click(screen.getByText("Submit"));

  expect(screen.getByText("Name is required")).toBeInTheDocument();
});

test("shows success message when form is filled", () => {
  render(<Form />);

  fireEvent.change(screen.getByPlaceholderText("Enter Name"), {
    target: { value: "Drishti" },
  });

  fireEvent.click(screen.getByText("Submit"));

  expect(
    screen.getByText("Form submitted successfully")
  ).toBeInTheDocument();
});