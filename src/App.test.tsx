import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche la marque ALVIA", () => {
  render(<App />);
  expect(screen.getAllByText(/ALVIA/i).length).toBeGreaterThan(0);
});
