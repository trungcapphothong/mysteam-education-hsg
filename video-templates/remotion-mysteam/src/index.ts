import React from "react";
import { Composition, registerRoot } from "remotion";
import { MySteamLessonVideo } from "./compositions/MySteamLessonVideo";
import lessonData from "./data/bai_giang_tin12_mau.json";

const FPS = lessonData.meta.fps || 30;
const TOTAL_FRAMES = lessonData.scenes.reduce((acc, s) => acc + Math.round(s.durationSec * FPS), 0);

export const RemotionRoot: React.FC = () => (
  <Composition
    id="MySteamLessonVideo"
    component={MySteamLessonVideo}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={1920}
    height={1080}
  />
);

registerRoot(RemotionRoot);
