// src/components/ParticlesBackground.jsx

import { useCallback, useMemo } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim"; // 导入瘦身版
// import { loadFull } from "tsparticles";

const ParticlesBackground = () => {
  // 1. 初始化 tsparticles 引擎
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine); // 加载瘦身版模块
  }, []);

  // 2. 粒子选项 (你可以根据喜好调整这些参数)
// 2. 粒子选项 (修改为“青色”科技主题)
  const options = useMemo(
    () => ({
      // 1. 背景改为更深的“板岩黑”
      background: {
        color: {
          value: "#020617", // 对应 Tailwind 的 slate-950
        },
      },
      fpsLimit: 60,
      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: "repulse", // 悬停排斥
          },
        },
        modes: {
          repulse: {
            distance: 100,
            duration: 0.4,
          },
        },
      },
      particles: {
        // 2. 粒子颜色改为青色
        color: {
          value: "#06b6d4", // 对应 Tailwind 的 cyan-500
        },
        // 3. 连接线也改为青色
        links: {
          color: "#06b6d4", // 对应 Tailwind 的 cyan-500
          distance: 150,
          enable: true,
          opacity: 0.3, // 降低一点不透明度
          width: 1,
        },
        move: {
          direction: "none",
          enable: true,
          outModes: {
            default: "bounce",
          },
          random: false,
          speed: 1,
          straight: false,
        },
        number: {
          density: {
            enable: true,
            area: 800,
          },
          value: 80,
        },
        opacity: {
          value: 0.3, // 粒子不透明度
        },
        shape: {
          type: "circle",
        },
        size: {
          value: { min: 1, max: 3 }, // 粒子改小一点
        },
      },
      detectRetina: true,
    }),
    [],
  );

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={options}
      // 样式非常重要：让粒子背景铺满整个屏幕，并且在内容下方
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1, // 确保粒子在其他内容之下
      }}
    />
  );
};

export default ParticlesBackground;