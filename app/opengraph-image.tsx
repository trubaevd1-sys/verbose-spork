import { ImageResponse } from "next/og";
import { hero } from "@/content/home";
import { siteConfig } from "@/content/site";
import { loadMarkDataUri, loadOgFonts } from "@/lib/og";

export const alt = "Logo.Craft — логотипи й фірмовий стиль для малого бізнесу";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [fonts, mark] = await Promise.all([loadOgFonts(), loadMarkDataUri()]);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#0A0A0F",
        backgroundImage:
          "radial-gradient(circle at 0% 0%, rgba(139,92,246,0.45), transparent 45%), radial-gradient(circle at 100% 100%, rgba(6,182,212,0.4), transparent 45%)",
        color: "#F5F5F7",
        fontFamily: "Manrope Cyr, Manrope",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={mark} width={118} height={80} alt="" />
          <div style={{ display: "flex", fontFamily: "Unbounded Cyr, Unbounded", fontSize: 44 }}>
            <span>Logo</span>
            <span style={{ color: "#8B5CF6" }}>.Craft</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 20,
            padding: "8px 18px",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: 999,
            color: "#A1A1AA",
          }}
        >
          {siteConfig.version}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontFamily: "Unbounded Cyr, Unbounded",
            fontSize: 64,
            lineHeight: 1.1,
            maxWidth: 1000,
          }}
        >
          {hero.title.before} {hero.title.accent}
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#A1A1AA" }}>
          Для малого бізнесу · Перший концепт — за 3 дні
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 18, letterSpacing: 6, color: "#A1A1AA" }}>
        {siteConfig.tagline.toUpperCase()}
      </div>
    </div>,
    { ...size, fonts },
  );
}
