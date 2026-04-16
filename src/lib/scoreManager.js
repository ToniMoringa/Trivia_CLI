export const scoreManager = {
  score: 0,
  total: 0,

  increment() {
    this.score++;
  },

  reset() {
    this.score = 0;
  },

  getPercentage() {
    return (this.score / this.total) * 100;
  },

  display() {
    console.log(`\n Your Score: ${this.score}/${this.total}`);
    console.log(`Percentage: ${this.getPercentage().toFixed(1)}%\n`);
  },
};
