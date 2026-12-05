import { describe, expect, it } from "vitest";
import { detectImageType } from "@/lib/images";

describe("detectImageType", () => {
  it("detects PNG", () => {
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
    expect(detectImageType(png)).toBe("image/png");
  });

  it("detects JPEG", () => {
    const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]);
    expect(detectImageType(jpeg)).toBe("image/jpeg");
  });

  it("detects WebP", () => {
    const webp = Buffer.concat([
      Buffer.from("RIFF", "ascii"),
      Buffer.from([0, 0, 0, 0]),
      Buffer.from("WEBPVP8 ", "ascii"),
    ]);
    expect(detectImageType(webp)).toBe("image/webp");
  });

  it("rejects non-images, including SVG disguised as an image", () => {
    expect(detectImageType(Buffer.from("<svg xmlns='http://www.w3.org/2000/svg'></svg>"))).toBeNull();
    expect(detectImageType(Buffer.from("hello world"))).toBeNull();
  });
});
