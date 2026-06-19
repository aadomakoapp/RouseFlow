import { ImageResponse } from "next/og";
import { brand } from "@content/site";
import { ROUSE_ICON_DATA_URI } from "@/lib/brand-icon";

export const alt =
  "Rouse: a reset for whenever you feel off, for your face and body";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Dynamically-generated OpenGraph/Twitter share image (no binary asset needed). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "90px",
          background:
            "linear-gradient(135deg, #FBF8F3 0%, #EEF3F0 55%, #DBE7E0 100%)",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ROUSE_ICON_DATA_URI} alt="Rouse" width={72} height={72} />
          <div style={{ fontSize: 44, color: "#17202A", fontWeight: 600 }}>
            {brand.name}
          </div>
        </div>

        <div
          style={{
            marginTop: 40,
            fontSize: 68,
            lineHeight: 1.1,
            color: "#17202A",
            fontWeight: 600,
            maxWidth: 900,
          }}
        >
          Puffy, groggy, lethargic, tense? A reset for whenever you feel off.
        </div>

        <div style={{ marginTop: 28, fontSize: 30, color: "#52786A" }}>
          Gua sha · face massage · breathwork · gentle movement
        </div>
      </div>
    ),
    { ...size },
  );
}
