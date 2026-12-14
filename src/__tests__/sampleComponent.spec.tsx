import { render, screen } from "@testing-library/react";
import { test, expect, describe } from "vitest";
import { App } from "../App";

describe("App", () => {
  test("タイトルが表示されている", () => {
    render(<App />);
    expect(screen.getByRole("heading")).toBeInTheDocument();
  });
});
