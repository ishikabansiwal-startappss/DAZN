import heroImage from "../assets/hero.png";
import { createRailItems } from "./mockData";
const homeData = {
  modules: [
    {
      id: 1,
      type: "hero",
      data: {
        title: "Liverpool vs Arsenal",
        subtitle: "Premier League",
        description:
          "Watch every minute live with exclusive commentary and match insights.",
        image: heroImage,
        isLive: true,
      },
    },

    {
      id: 2,
      type: "liveRail",
      title: "🔥 Live Now",
      items: createRailItems("Live Football", 12, 100),
    },

    {
      id: 3,
      type: "rail",
      title: "⚽ Premier League",
      items: createRailItems("Premier League", 12, 200),
    },

    {
      id: 4,
      type: "rail",
      title: "🏆 UEFA Champions League",
      items: createRailItems("Champions League", 12, 300),
    },

    {
      id: 5,
      type: "rail",
      title: "🇪🇸 La Liga",
      items: createRailItems("La Liga", 12, 400),
    },

    {
      id: 6,
      type: "rail",
      title: "🇩🇪 Bundesliga",
      items: createRailItems("Bundesliga", 12, 500),
    },

    {
      id: 7,
      type: "rail",
      title: "🇮🇹 Serie A",
      items: createRailItems("Serie A", 12, 600),
    },

    {
      id: 8,
      type: "rail",
      title: "🏏 Cricket",
      items: createRailItems("Cricket", 12, 700),
    },

    {
      id: 9,
      type: "rail",
      title: "🏀 NBA",
      items: createRailItems("NBA", 12, 800),
    },

    {
      id: 10,
      type: "rail",
      title: "🎾 Tennis",
      items: createRailItems("Tennis", 12, 900),
    },

    {
      id: 11,
      type: "rail",
      title: "🥊 Boxing",
      items: createRailItems("Boxing", 12, 1000),
    },

    {
      id: 12,
      type: "rail",
      title: "🎥 Highlights",
      items: createRailItems("Highlights", 12, 1100),
    },

    {
      id: 13,
      type: "continueWatching",
      title: "⭐ Continue Watching",
      items: createRailItems("Continue Watching", 8, 1200),
    },

    {
      id: 14,
      type: "rail",
      title: "🔥 Trending Now",
      items: createRailItems("Trending", 12, 1300),
    },

    {
      id: 15,
      type: "rail",
      title: "📺 Recently Added",
      items: createRailItems("Recently Added", 12, 1400),
    },
  ],
};

export default homeData;