import { ImageResponse } from "next/og";
import { loadMarkDataUri } from "@/lib/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const mark = await loadMarkDataUri();
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0A0A0F",
      }}
    >
      <img src={mark} width={150} height={102} alt="" />
    </div>,
    size,
  );
}
