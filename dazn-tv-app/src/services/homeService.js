import homeData from "../data/homeData";

export const getHomeData = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(homeData);
    }, 500);
  });
};