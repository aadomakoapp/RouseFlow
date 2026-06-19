import { ImageResponse } from "next/og";
import { ROUSE_ICON_DATA_URI } from "@/lib/brand-icon";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Favicon — the Rouse app icon (gradient tile + sunrise mark). */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ROUSE_ICON_DATA_URI}
          alt="Rouse"
          width={size.width}
          height={size.height}
        />
      </div>
    ),
    { ...size },
  );
}
