#!/usr/bin/env node

import { startQuiz } from '../src/lib/triviaLogic.js';

// Start
startQuiz().catch((error) => {
  console.error('Something went wrong:', error);
  process.exit(1);
});
