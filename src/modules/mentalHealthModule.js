/**
 * Mental Health Module
 * Breathing exercises, stress management, mindfulness, crisis resources
 * Sources: WHO Mental Health Guidelines, NIMH, APA
 */

import { mentalHealthResources } from '../data/mentalHealth.js';
import { header, section, listItem, info, warning, colorize, bold } from '../utils/display.js';

/**
 * Show breathing exercises
 */
export function showBreathingExercises(specificExercise = null) {
  header('BREATHING EXERCISES');

  const data = mentalHealthResources.breathing;
  console.log(`  ${colorize(data.description, 'dim')}\n`);

  const exercises = specificExercise
    ? data.exercises.filter(e => e.name.toLowerCase().includes(specificExercise.toLowerCase()))
    : data.exercises;

  if (exercises.length === 0) {
    info(`No exercise found matching "${specificExercise}". Showing all:`);
    showBreathingExercises();
    return;
  }

  for (const exercise of exercises) {
    section(exercise.name);
    console.log(`  ${colorize('Purpose:', 'cyan')} ${exercise.purpose}\n`);
    console.log(`  ${bold('Steps:')}`);
    exercise.steps.forEach((step, i) => {
      console.log(`    ${colorize(`${i + 1}.`, 'green')} ${step}`);
    });
    console.log(`\n  ${colorize('💡 Tip:', 'yellow')} ${exercise.tip}`);
    console.log('');
  }
}

/**
 * Show grounding techniques
 */
export function showGroundingTechniques() {
  header('GROUNDING TECHNIQUES');

  const data = mentalHealthResources.grounding;
  console.log(`  ${colorize(data.description, 'dim')}\n`);

  for (const exercise of data.exercises) {
    section(exercise.name);
    console.log(`  ${colorize('Purpose:', 'cyan')} ${exercise.purpose}\n`);
    console.log(`  ${bold('Steps:')}`);
    exercise.steps.forEach((step, i) => {
      console.log(`    ${colorize(`${i + 1}.`, 'green')} ${step}`);
    });
    console.log(`\n  ${colorize('💡 Tip:', 'yellow')} ${exercise.tip}`);
    console.log('');
  }
}

/**
 * Show stress management techniques
 */
export function showStressManagement() {
  header('STRESS MANAGEMENT');

  const data = mentalHealthResources.stress;
  console.log(`  ${colorize(data.description, 'dim')}\n`);

  for (const technique of data.techniques) {
    section(technique.name);
    console.log(`  ${colorize(technique.description, 'dim')}\n`);

    if (technique.steps) {
      console.log(`  ${bold('Steps:')}`);
      technique.steps.forEach((step, i) => {
        console.log(`    ${colorize(`${i + 1}.`, 'green')} ${step}`);
      });
    }

    if (technique.prompts) {
      console.log(`  ${bold('Journal Prompts:')}`);
      for (const prompt of technique.prompts) {
        console.log(`    ${colorize('✍', 'magenta')} ${prompt}`);
      }
    }
    console.log('');
  }
}

/**
 * Show sleep tips
 */
export function showSleepTips() {
  header('SLEEP HYGIENE');

  const data = mentalHealthResources.sleep;
  console.log(`  ${colorize(data.description, 'dim')}\n`);

  console.log(`  ${bold('Evidence-Based Sleep Tips:')}`);
  data.tips.forEach((tip, i) => {
    console.log(`    ${colorize(`${i + 1}.`, 'cyan')} ${tip}`);
  });
  console.log('');
}

/**
 * Show crisis resources
 */
export function showCrisisResources() {
  header('CRISIS RESOURCES');

  const data = mentalHealthResources.crisis;

  console.log(`  ${colorize('━'.repeat(50), 'red')}`);
  console.log(`  ${colorize(data.message, 'cyan')}`);
  console.log(`  ${colorize('━'.repeat(50), 'red')}\n`);

  console.log(`  ${bold('24/7 Crisis Helplines:')}\n`);
  for (const resource of data.resources) {
    console.log(`    ${colorize('☎', 'green')} ${bold(resource.name)}`);
    console.log(`      Contact: ${colorize(resource.contact, 'cyan')}`);
    console.log(`      Available: ${resource.available}`);
    console.log('');
  }
}

/**
 * Mental health menu
 */
export function showMentalHealthMenu() {
  header('MENTAL HEALTH & WELLNESS');
  console.log(`  ${colorize('Your mental health matters. Here are tools to help:', 'dim')}\n`);
  listItem(`${bold('breathing')} — Guided breathing exercises (4-7-8, Box, Diaphragmatic)`);
  listItem(`${bold('grounding')} — 5-4-3-2-1 technique & body scan for anxiety`);
  listItem(`${bold('stress')} — Stress management (PMR, journaling, STOP technique)`);
  listItem(`${bold('sleep')} — Evidence-based sleep hygiene tips`);
  listItem(`${bold('crisis')} — 24/7 crisis helplines and resources`);
  console.log('');
}
