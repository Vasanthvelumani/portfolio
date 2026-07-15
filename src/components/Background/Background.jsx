import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

function Background() {
  const particlesInit = async (engine) => {
    await loadFull(engine);
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        background: {
          color: {
            value: "#0f172a",
          },
        },
        fpsLimit: 60,
        particles: {
          number: {
            value: 70,
          },
          color: {
            value: "#22d3ee",
          },
          links: {
            enable: true,
            color: "#22d3ee",
          },
          move: {
            enable: true,
            speed: 1,
          },
        },
      }}
    />
  );
}

export default Background;