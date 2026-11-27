import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/data/profile";
import { coreStack } from "@/data/skills";

// Imagem exibida ao compartilhar o link (WhatsApp, LinkedIn, Google Discover...)
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const photo = await readFile(join(process.cwd(), "src/assets/og-photo.jpg"));
const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

const C = {
  sea: "#0b1620",
  surface: "#102030",
  ink: "#e8dfcc",
  muted: "#bcb5a5",
  brass: "#b08d57",
  sunset: "#e8823a",
  rule: "rgba(232,223,204,0.12)",
};

export default function OpengraphImage() {
  const [firstName, ...rest] = profile.name.split(" ");

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          padding: "64px 72px",
          background: `radial-gradient(ellipse at 80% 0%, ${C.surface}, ${C.sea} 70%)`,
          color: C.ink,
          fontFamily: "sans-serif",
        }}
      >
        {/* texto */}
        <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 20,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: C.brass,
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 10, background: C.sunset }} />
            Disponível para projetos e vagas
          </div>

          <div style={{ display: "flex", marginTop: 28, fontSize: 92, fontWeight: 700, lineHeight: 1 }}>
            {firstName}
            <span
              style={{
                marginLeft: 22,
                backgroundImage: `linear-gradient(90deg, ${C.brass}, ${C.sunset})`,
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              {rest.join(" ")}
            </span>
          </div>

          <div style={{ display: "flex", marginTop: 20, fontSize: 38, color: C.muted }}>{profile.role}</div>

          <div style={{ display: "flex", marginTop: 40, height: 2, width: 520, background: C.rule }} />

          <div style={{ display: "flex", flexWrap: "wrap", marginTop: 28, gap: 14, maxWidth: 640 }}>
            {coreStack.slice(0, 8).map((tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  padding: "6px 14px",
                  border: `1px solid ${C.rule}`,
                  fontSize: 22,
                  color: C.ink,
                }}
              >
                {tech}
              </div>
            ))}
          </div>

          <div style={{ display: "flex", marginTop: 32, fontSize: 22, color: C.muted, letterSpacing: 2 }}>
            {profile.location} · {profile.workMode ?? "Remoto"}
          </div>
        </div>

        {/* retrato com moldura de latão */}
        <div
          style={{
            display: "flex",
            alignSelf: "center",
            padding: 10,
            border: `2px solid ${C.brass}`,
            background: C.surface,
          }}
        >
          <img src={photoSrc} width={300} height={400} alt="" style={{ objectFit: "cover" }} />
        </div>
      </div>
    ),
    size,
  );
}
