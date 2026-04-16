import chalk from 'chalk';
import { select, input } from '@inquirer/prompts';
import { questions } from './questions.js';
import { scoreManager } from './scoreManager.js';

// Function 1: Ask  single question with timer
async function askQuestion(question, timeLimit = 10) {
  console.log(chalk.cyan(`\n ${question.text}`));
  console.log(chalk.yellow(`⏱  You have ${timeLimit} seconds to answer!\n`));

  // Start timer
  const timer = setTimeout(() => {
    console.log(chalk.red("\n Time's up!"));
    process.emit('SIGINT'); // Force exit current prompt
  }, timeLimit * 1000);

  try {
    // Get user answer
    const answer = await select({
      message: 'Choose your answer:',
      choices: question.options.map((opt, idx) => ({
        name: opt,
        value: idx,
      })),
    });

    clearTimeout(timer);
    return answer;
  } catch (error) {
    clearTimeout(timer);
    return null; // Timeout or error
  }
}

// Function 2: Check answer give feedback
function checkAnswer(userAnswer, question) {
  if (userAnswer === null) {
    console.log(
      chalk.red(
        ` Time's up! The correct answer was: ${question.options[question.correct]}`,
      ),
    );
    return false;
  }

  const isCorrect = userAnswer === question.correct;

  if (isCorrect) {
    console.log(
      chalk.green(` Correct! ${question.options[question.correct]} is right!`),
    );
  } else {
    console.log(
      chalk.red(
        ` Fahhhh! The correct answer was: ${question.options[question.correct]}`,
      ),
    );
  }

  return isCorrect;
}

// Function 3: Run the quiz
export async function startQuiz() {
  console.log(
    chalk.bold.blue('\n (❁´◡`❁) WELCOME TO THE TRIVIA CHALLENGE! \n'),
  );
  console.log(
    chalk.white("You'll have 10 seconds per question. Let's begin!\n"),
  );

  // Wait for user
  await input({ message: 'Press Enter to start...' });

  scoreManager.reset();
  scoreManager.total = questions.length;

  //  array iteration method
  for (const question of questions) {
    const userAnswer = await askQuestion(question, 10);
    const isCorrect = checkAnswer(userAnswer, question);

    if (isCorrect) {
      scoreManager.increment();
    }

    console.log(chalk.gray('\n →  Next question...\n'));
  }

  // Show final results
  console.log(chalk.bold.yellow('\n🏁 GAME OVER! 🏁\n'));
  scoreManager.display();

  // Grade based on performance
  const percentage = scoreManager.getPercentage();
  if (percentage === 100) {
    console.log(chalk.green.bold(" PERFECT SCORE! You're a trivia master! ✿"));
  } else if (percentage >= 60) {
    console.log(chalk.blue(' Great job! You know your stuff!'));
  } else {
    console.log(
      chalk.yellow(' Keep learning! Try again to improve your score!'),
    );
  }

  // Ask to play again
  const playAgain = await select({
    message: 'Play again?',
    choices: [
      { name: 'Yes', value: 'yes' },
      { name: 'No', value: 'no' },
    ],
  });

  if (playAgain === 'yes') {
    await startQuiz();
  } else {
    console.log(chalk.magenta('\nThanks for playing! Goodbye! \n'));
    process.exit(0);
  }
}
