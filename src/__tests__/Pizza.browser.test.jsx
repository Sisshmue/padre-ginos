import { render } from "@testing-library/react";
import { expect, test } from "vitest";
import Pizza from "../Pizza";

test("alt text render on image", async () => {
  const name = "My favourite pizza";
  const src = "https://picsum.photos/200";
  const screen = render(
    <Pizza name={name} image={src} description="cool stuff" />,
  );

  const image = screen.getByRole("img");

  await expect.element(image).toBeInTheDocument();
  await expect.element(image).toHaveAttribute("src", src);
  await expect.element(image).toHaveAttribute("alt", name);
});
