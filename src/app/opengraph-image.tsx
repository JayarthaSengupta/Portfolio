import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = site.name;

// Social-sharing preview image, generated at build time.
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0a0d14", color: "#e8ecf5" }}>
        <div style={{ fontSize: 72 }}>{site.name}</div>
        <div style={{ fontSize: 32, color: "#5eead4", marginTop: 24 }}>{site.specs[0]}</div>
      </div>
    ),
    size,
  );
}
