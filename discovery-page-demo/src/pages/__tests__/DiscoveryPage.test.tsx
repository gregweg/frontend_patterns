import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import DiscoveryPage from "@/pages/DiscoveryPage";

// Mount smoke test + search filters count label

test("Discovery renders and filters by search", async () => {
  render(<DiscoveryPage />);
  expect(await screen.findByText(/Discover/)).toBeInTheDocument();

  const input = screen.getByRole("textbox", { name: /search experiences/i });
  fireEvent.change(input, { target: { value: "Ninja" } });

  await waitFor(async () => {
    expect(screen.getByText(/results ·/i)).toBeInTheDocument();
  });
});