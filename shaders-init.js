import { createShader, isWebGPUSupported } from "/vendor/shaders/js/index.js";

async function initLuxuryShaders() {
  if (!window.location.protocol.startsWith("http")) return;
  try {
    const supported = await isWebGPUSupported();
    if (!supported) return;
  } catch {
    return;
  }

  // Hero: Visible warm gold Aurora + floating luxury light particles
  const heroCanvas = document.getElementById("heroShaderCanvas");
  if (heroCanvas instanceof HTMLCanvasElement) {
    try {
      await createShader(
        heroCanvas,
        {
          components: [
            {
              type: "Aurora",
              id: "hero-aurora",
              props: {
                colorA: "#0e1715",
                colorB: "#1d453b",
                colorC: "#d9b472",
                speed: 0.32,
                intensity: 1.15,
              },
            },
            {
              type: "FloatingParticles",
              id: "hero-particles",
              props: {
                color: "#f0d8a8",
                count: 45,
                speed: 0.28,
                size: 1.4,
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

  // Why-Us Dark Section: Flowing gold & emerald architectural waves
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
                colorB: "#1c3d35",
                colorC: "#c89d54",
                speed: 0.36,
                scale: 1.35,
              },
            },
            {
              type: "Vignette",
              id: "why-vignette",
              props: {
                intensity: 0.32,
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
