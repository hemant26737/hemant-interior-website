import { createShader, isWebGPUSupported } from "/vendor/shaders/js/index.js";

async function initLuxuryShaders() {
  if (!window.location.protocol.startsWith("http")) return;
  try {
    const supported = await isWebGPUSupported();
    if (!supported) return;
  } catch {
    return;
  }

  const heroCanvas = document.getElementById("heroShaderCanvas");
  if (heroCanvas instanceof HTMLCanvasElement) {
    try {
      await createShader(
        heroCanvas,
        {
          components: [
            {
              type: "FlowingGradient",
              id: "hero-flow",
              props: {
                colorA: "#0e1715",
                colorB: "#17332c",
                colorC: "#c89d54",
                speed: 0.18,
                scale: 1.4,
              },
            },
            {
              type: "FilmGrain",
              id: "hero-grain",
              props: {
                intensity: 0.04,
              },
            },
          ],
        },
        {
          maxPixelRatio: 1,
          disableTelemetry: true,
          onError: () => {
            heroCanvas.style.display = "none";
          },
        }
      );
    } catch {
      heroCanvas.style.display = "none";
    }
  }

  const whyCanvas = document.getElementById("whyUsShaderCanvas");
  if (whyCanvas instanceof HTMLCanvasElement) {
    try {
      await createShader(
        whyCanvas,
        {
          components: [
            {
              type: "FlowingGradient",
              id: "why-flow",
              props: {
                colorA: "#0e1715",
                colorB: "#17332c",
                colorC: "#8f6b32",
                speed: 0.15,
                scale: 1.2,
              },
            },
            {
              type: "Vignette",
              id: "why-vignette",
              props: {
                intensity: 0.35,
              },
            },
          ],
        },
        {
          maxPixelRatio: 1,
          disableTelemetry: true,
          onError: () => {
            whyCanvas.style.display = "none";
          },
        }
      );
    } catch {
      whyCanvas.style.display = "none";
    }
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initLuxuryShaders);
} else {
  initLuxuryShaders();
}
