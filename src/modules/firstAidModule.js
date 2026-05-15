/**
 * First Aid Module
 * Step-by-step emergency guidance for accidents and sudden illness
 * Sources: American Red Cross, WHO, Mayo Clinic
 */

import { firstAidGuide, firstAidKeywords } from '../data/firstAid.js';
import { header, section, listItem, warning, error, info, disclaimer, colorize, bold } from '../utils/display.js';

/**
 * Find relevant first aid guide
 */
function findFirstAid(query) {
  const normalizedQuery = query.toLowerCase().trim();

  // Direct match
  if (firstAidGuide[normalizedQuery]) {
    return firstAidGuide[normalizedQuery];
  }

  // Keyword match
  for (const [keyword, guideKey] of Object.entries(firstAidKeywords)) {
    if (normalizedQuery.includes(keyword)) {
      return firstAidGuide[guideKey];
    }
  }

  // Partial match
  for (const [key, data] of Object.entries(firstAidGuide)) {
    if (data.title.toLowerCase().includes(normalizedQuery)) {
      return data;
    }
  }

  return null;
}

/**
 * Display first aid guide
 */
export function getFirstAid(query) {
  header('FIRST AID GUIDE');

  const guide = findFirstAid(query);

  if (!guide) {
    info(`I couldn't find a specific first aid guide for "${query}".`);
    console.log('');
    info('Available first aid guides:');
    for (const [key, data] of Object.entries(firstAidGuide)) {
      const icon = data.severity === 'emergency' ? '🚨' : '⚠️';
      listItem(`${icon} ${data.title}`);
    }
    console.log('');
    return { found: false };
  }

  // Emergency banner
  if (guide.callEmergency) {
    console.log(`${colorize('╔══════════════════════════════════════════════════════╗', 'red')}`);
    console.log(`${colorize('║  🚨 CALL 911 IMMEDIATELY — THIS IS AN EMERGENCY 🚨  ║', 'red')}`);
    console.log(`${colorize('╚══════════════════════════════════════════════════════╝', 'red')}`);
    console.log('');
  }

  section(guide.title);
  console.log(`  ${colorize('Severity:', 'dim')} ${colorize(guide.severity.toUpperCase(), guide.severity === 'emergency' ? 'red' : 'yellow')}\n`);

  // Step-by-step instructions
  console.log(`  ${bold('Step-by-Step Instructions:')}`);
  guide.steps.forEach((step, index) => {
    console.log(`    ${colorize(`${index + 1}.`, 'cyan')} ${step}`);
  });

  // Warnings
  if (guide.warnings && guide.warnings.length > 0) {
    console.log(`\n  ${bold(colorize('⚠ IMPORTANT WARNINGS:', 'yellow'))}`);
    for (const warn of guide.warnings) {
      console.log(`    ${colorize('⚠', 'yellow')} ${warn}`);
    }
  }

  // When to call emergency
  if (guide.emergencyIf) {
    console.log(`\n  ${bold(colorize('🚨 Call Emergency Services If:', 'red'))}`);
    console.log(`    ${guide.emergencyIf}`);
  }

  console.log('');
  info('Sources: American Red Cross First Aid Guide, WHO Emergency Guidelines, Mayo Clinic');
  disclaimer();

  return { found: true, guide };
}

/**
 * List all first aid topics
 */
export function listFirstAidTopics() {
  section('First Aid Topics');
  console.log('');
  for (const [key, data] of Object.entries(firstAidGuide)) {
    const icon = data.severity === 'emergency' ? '🚨' : '⚠️';
    listItem(`${icon} ${data.title} (${data.severity})`);
  }
  console.log('');
}
