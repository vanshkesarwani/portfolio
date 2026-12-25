import { ImageResponse } from "next/og";

export const alt = "Vansh Kumar Kesarwani — Associate Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#06070A",
          color: "#F7F4ED",
          padding: "64px 72px",
          backgroundImage:
            "radial-gradient(circle at 85% 25%, rgba(249, 115, 22, 0.25), transparent 48%), radial-gradient(circle at 12% 90%, rgba(245, 158, 11, 0.16), transparent 45%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#9CA3AF",
          }}
        >
          <div style={{ display: "flex", color: "#F7F4ED", fontWeight: 800 }}>
            <span>VK</span>
            <span style={{ color: "#F97316" }}>.</span>
          </div>
          <span>Associate Software Engineer · VastoraTech</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 64, fontWeight: 700, lineHeight: 1.05, gap: 14 }}>
            <span>I Turn Ideas Into</span>
            <span style={{ color: "#F97316" }}>Digital Experiences.</span>
          </div>
          <div style={{ fontSize: 30, color: "#F59E0B", fontWeight: 600 }}>
            Vansh Kumar Kesarwani — MERN Stack · React Native · AI &amp; ML
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(247,244,237,0.14)",
            paddingTop: 26,
            fontSize: 22,
            color: "#9CA3AF",
          }}
        >
          <span>React · Next.js · Python · PyTorch · SQL</span>
          <span style={{ color: "#F97316" }}>Available for Opportunities</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
