export const createRailItems = (category, count, startId = 1) => {
  return Array.from({ length: count }, (_, index) => ({
    id: startId + index,
    title: `${category} ${index + 1}`,
    league: category,
    thumbnail: `https://picsum.photos/400/225?random=${startId + index}`,
    status: ["LIVE", "UPCOMING", "REPLAY"][index % 3],
    duration: "120 mins",
    year: 2026,
    rating: "4.8",
  }));
};