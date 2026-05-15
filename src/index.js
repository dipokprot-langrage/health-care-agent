#!/usr/bin/env node

/**
 * AI Health Assistant - Main Entry Point
 * Interactive CLI for health guidance, symptom checking, and medical information
 *
 * NOT a replacement for professional medical advice.
 * Sources: WHO, CDC, Mayo Clinic, OpenFDA
 */

import { createInterface } from 'readline';
import { processInput } from './agent.js';
import { config } from './config.js';
import { colorize, bold } from './utils/display.js';

// Banner
function showBanner() {
  console.log(`
${colorize('╔═══════════════════════════════════════════════════════════════╗', 'cyan')}
${colorize('║', 'cyan')}                                                               ${colorize('║', 'cyan')}
${colorize('║', 'cyan')}   ${colorize('🏥  AI HEALTH ASSISTANT  v' + config.version, 'green')}                          ${colorize('║', 'cyan')}
${colorize('║', 'cyan')}                                                               ${colorize('║', 'cyan')}
${colorize('║', 'cyan')}   ${colorize('Your personal health guidance companion', 'dim')}                  ${colorize('║', 'cyan')}
${colorize('║', 'cyan')}   ${colorize('Powered by WHO, CDC, Mayo Clinic & OpenFDA data', 'dim')}          ${colorize('║', 'cyan')}
${colorize('║', 'cyan')}                                                               ${colorize('║', 'cyan')}
${colorize('╚═══════════════════════════════════════════════════════════════╝', 'cyan')}
`);

  console.log(colorize(config.disclaimer, 'yellow'));
  console.log(`  Type ${colorize('help', 'green')} to see all commands, or describe your symptoms.\n`);
}

// Main function
function main() {
  showBanner();

  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: `${colorize('🩺 You:', 'green')} `,
  });

  rl.prompt();

  rl.on('line', (line) => {
    const input = line.trim();

    if (!input) {
      rl.prompt();
      return;
    }

    if (['quit', 'exit', 'bye', 'q'].includes(input.toLowerCase())) {
      console.log(`\n${colorize('👋 Take care! Remember: when in doubt, consult a healthcare professional.', 'cyan')}\n`);
      process.exit(0);
    }

    try {
      processInput(input);
    } catch (err) {
      console.log(`${colorize('An error occurred. Please try again.', 'red')}`);
    }

    rl.prompt();
  });

  rl.on('close', () => {
    console.log(`\n${colorize('👋 Stay healthy!', 'cyan')}\n`);
    process.exit(0);
  });
}

main();
