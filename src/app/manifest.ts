import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ramiro Bogado | AI Engineer",
    short_name: "RB.",
    description:
      "AI Engineer building LLM applications end to end: hybrid-search RAG, function calling and human-in-the-loop actions, served with FastAPI and backed by REST APIs.",
    start_url: "/",
    display: "standalone",
    background_color: "#050816",
    theme_color: "#050816",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
