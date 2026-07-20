const random = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const chance = (percentage) =>
  Math.random() * 100 < percentage;

module.exports = {
  random,
  chance,
};