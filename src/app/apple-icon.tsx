import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// reaproveita o mesmo desenho do icon.svg
const svg = await readFile(join(process.cwd(), "src/app/icon.svg"));
const src = `data:image/svg+xml;base64,${svg.toString("base64")}`;

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#0b1620" }}>
        <img src={src} width={180} height={180} alt="" />
      </div>
    ),
    size,
  );
}
