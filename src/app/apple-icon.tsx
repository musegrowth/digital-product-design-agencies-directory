import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon: the logo mark, matching `app/icon.svg`. */
export default function AppleIcon() {
  const dot = (color: string) => (
    <div
      style={{
        width: 36,
        height: 36,
        borderRadius: 18,
        background: color,
      }}
    />
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#651FFF",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", width: 84, gap: 12 }}>
          {dot("#FFFFFF")}
          {dot("#FF9102")}
          {dot("#FF9102")}
          {dot("#FFFFFF")}
        </div>
      </div>
    ),
    size,
  );
}
