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
        color: "#F5F5F7",
        fontFamily: "Manrope Cyr, Manrope",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <img src={mark} width={104} height={71} alt="" />
          <div style={{ display: "flex", fontSize: 38 }}>
            <span>Logo</span>
            <span style={{ color: "#8B5CF6" }}>.Craft</span>
          </div>
        </div>
        <div
          style={{ display: "flex", fontSize: 20, color: "#A1A1AA" }}
        >{`Логотип ${siteConfig.seo.priceRange}`}</div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontFamily: "Piazzolla Cyr, Piazzolla",
          fontSize: 68,
          lineHeight: 1.08,
          maxWidth: 1020,
        }}
      >
        <span>{hero.title.before}</span>
        <span style={{ fontStyle: "italic", color: "#C4B5FD" }}>{hero.title.accent}</span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(255,255,255,0.15)",
          paddingTop: 24,
          fontSize: 22,
          color: "#A1A1AA",
        }}
      >
        <span>Логотипи · фірмовий стиль · соцмережі · сайти</span>
        <span>Денис · Алона · Інна</span>
      </div>
    </div>,
    { ...size, fonts },
  );
}
