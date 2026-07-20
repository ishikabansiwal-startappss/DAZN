import mediaDetails from "../data/mediaDetails";

export const getMediaDetail = async (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const media = mediaDetails.find(
        (item) => item.id === Number(id)
      );

      if (media) {
        resolve(media);
      } else {
        reject(new Error("Media not found"));
      }
    }, 800);
  });
};