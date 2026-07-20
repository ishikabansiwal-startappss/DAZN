const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const fixtures = [
  {
    id: 1,
    homeTeam: "Liverpool",
    awayTeam: "Arsenal",
    league: "Premier League",
    score: "2 - 1",
    minute: "75'",
    status: "LIVE",
    venue: "Anfield",
    date: "Today",
    time: "8:00 PM",
  },

  {
    id: 2,
    homeTeam: "Barcelona",
    awayTeam: "Real Madrid",
    league: "La Liga",
    score: "-",
    minute: "",
    status: "UPCOMING",
    venue: "Camp Nou",
    date: "Today",
    time: "9:30 PM",
  },

  {
    id: 3,
    homeTeam: "Chelsea",
    awayTeam: "Tottenham",
    league: "Premier League",
    score: "3 - 1",
    minute: "FT",
    status: "FINISHED",
    venue: "Stamford Bridge",
    date: "Yesterday",
    time: "7:00 PM",
  },

  {
    id: 4,
    homeTeam: "India",
    awayTeam: "Australia",
    league: "ICC",
    score: "285/6",
    minute: "43 Overs",
    status: "LIVE",
    venue: "Mumbai",
    date: "Today",
    time: "4:00 PM",
  },
];

export const getFixtures = async () => {
  await delay(800);

  return fixtures;
};