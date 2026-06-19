import { ImageResponse } from "next/og";
import { ROUSE_ICON_DATA_URI } from "@/lib/brand-icon";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Apple touch icon — the Rouse app icon. */
export default function AppleIcon() {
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
