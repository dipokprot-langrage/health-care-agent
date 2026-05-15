/**
 * Symptom Checker Module
 * Cross-references symptoms with WHO, CDC, and Mayo Clinic databases
 * Identifies possible conditions and flags red symptoms needing immediate attention
 */

import { symptomDatabase, symptomKeywords } from '../data/symptoms.js';
import { header, section, listItem, warning, redFlag, info, disclaimer, colorize, bold } from '../utils/display.js';

/**
 * Find matching symptoms from user input
 */
function findSymptoms(input) {
  const normalizedInput = input.toLowerCase().trim();
  const matches = [];

  // Direct match in database
  for (const key of Object.keys(symptomDatabase)) {
    if (normalizedInput.includes(key)) {
      matches.push(key);
    }
  }

  // Keyword-based matching
  for (const [keyword, symptomKey] of Object.entries(symptomKeywords)) {
    if (normalizedInput.includes(keyword) && !matches.includes(symptomKey)) {
      matches.push(symptomKey);
    }
  }

  return matches;
}

/**
 * Check for red flag symptoms in user input
 */
function checkRedFlags(symptomKey, input) {
  const symptomData = symptomDatabase[symptomKey];
  if (!symptomData) return [];

  const normalizedInput = input.toLowerCase();
  const triggered = [];

  for (const flag of symptomData.redFlags) {
    const flagWords = flag.toLowerCase().split(' ').filter(w => w.length > 3);
    const matchCount = flagWords.filter(w => normalizedInput.includes(w)).length;
    if (matchCount >= flagWords.length * 0.5) {
      triggered.push(flag);
    }
  }

  return triggered;
}

/**
 * Analyze symptoms and provide guidance
 */
export function analyzeSymptoms(userInput) {
  header('SYMPTOM ANALYSIS');

  const matchedSymptoms = findSymptoms(userInput);

  if (matchedSymptoms.length === 0) {
    info('I couldn\'t identify specific symptoms from your description.');
    info('Try describing your symptoms more specifically, such as:');
    listItem('headache, fever, cough, chest pain, stomach pain');
    listItem('fatigue, sore throat, back pain, dizziness');
    listItem('shortness of breath, rash, joint pain');
    console.log('');
    return { found: false };
  }

  const results = [];

  for (const symptomKey of matchedSymptoms) {
    const data = symptomDatabase[symptomKey];
    const triggeredRedFlags = checkRedFlags(symptomKey, userInput);

    // Red flags check
    if (triggeredRedFlags.length > 0) {
      redFlag(`Detected concerning symptoms related to: ${data.name}`);
      for (const flag of triggeredRedFlags) {
        console.log(`   ${colorize('→', 'red')} ${flag}`);
      }
      console.log(`\n   ${colorize('🚨 Please seek immediate medical attention or call 911.', 'red')}\n`);
    }

    // Symptom analysis
    section(`Analysis: ${data.name}`);
    console.log('');

    // Possible conditions
    console.log(`  ${bold('Possible Conditions:')}`);
    for (const condition of data.possibleConditions) {
      const severityColor = condition.severity === 'critical' ? 'red' :
        condition.severity === 'serious' ? 'yellow' :
        condition.severity === 'moderate' ? 'cyan' : 'green';
      const severityIcon = condition.severity === 'critical' ? '🔴' :
        condition.severity === 'serious' ? '🟠' :
        condition.severity === 'moderate' ? '🟡' : '🟢';
      console.log(`    ${severityIcon} ${condition.condition} — ${colorize(condition.likelihood, 'dim')} | ${colorize(condition.severity, severityColor)}`);
    }

    // Home remedies
    console.log(`\n  ${bold('Home Care Suggestions:')}`);
    for (const remedy of data.homeRemedies) {
      listItem(remedy, 2);
    }

    // When to see a doctor
    console.log(`\n  ${bold('When to See a Doctor:')}`);
    console.log(`    ${colorize('→', 'yellow')} ${data.seeDoctor}`);

    // Red flags to watch for
    console.log(`\n  ${bold('Red Flags (Seek Emergency Care):')}`);
    for (const flag of data.redFlags.slice(0, 3)) {
      console.log(`    ${colorize('⚠', 'red')} ${flag}`);
    }

    console.log('');
    results.push({ symptom: data.name, conditions: data.possibleConditions, redFlagsTriggered: triggeredRedFlags.length > 0 });
  }

  // Sources
  info('Sources: WHO ICD-11, CDC Symptom Guide, Mayo Clinic Symptom Checker');
  disclaimer();

  return { found: true, results };
}

/**
 * Get list of all trackable symptoms
 */
export function listSymptoms() {
  section('Symptoms I Can Analyze');
  console.log('');
  for (const [key, data] of Object.entries(symptomDatabase)) {
    listItem(`${data.name}`);
  }
  console.log('\n  You can also describe symptoms in your own words.\n');
}
