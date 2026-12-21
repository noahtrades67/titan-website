import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Titan, an Answer Engine Optimization agency. Be the company AI recommends.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const schibsted = await readFile(
  join(process.cwd(), "assets/SchibstedGrotesk-Medium.ttf"),
);

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0c3325",
          color: "#ffffff",
          fontFamily: "Schibsted Grotesk",
        }}
      >
        <div style={{ fontSize: 44, letterSpacing: "-0.03em" }}>Titan</div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 132,
            lineHeight: 0.98,
            letterSpacing: "-0.04em",
          }}
        >
          <span>Be the company</span>
          <span>AI recommends.</span>
        </div>
        <div
          style={{
            display: "flex",
            borderTop: "2px solid #35594b",
            paddingTop: 28,
            fontSize: 32,
            color: "#b9cbc3",
          }}
        >
          Answer Engine Optimization for B2B companies
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Schibsted Grotesk", data: schibsted, weight: 500 }],
    },
  );
}
