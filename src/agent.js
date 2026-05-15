/**
 * AI Health Agent - Core Logic
 * Routes user input to appropriate modules and provides intelligent responses
 */

import { analyzeSymptoms, listSymptoms } from './modules/symptomChecker.js';
import { lookupMedicine, listMedicines } from './modules/medicineGuide.js';
import { getFirstAid, listFirstAidTopics } from './modules/firstAidModule.js';
import { recommendDoctor } from './modules/doctorRecommendation.js';
import { logSymptom, logTemperature, logMedication, viewLog } from './modules/healthTracker.js';
import {
  showBreathingExercises,
  showGroundingTechniques,
  showStressManagement,
  showSleepTips,
  showCrisisResources,
  showMentalHealthMenu,
} from './modules/mentalHealthModule.js';
import { info, warning, colorize } from './utils/display.js';

/**
 * Intent detection - determines what the user is asking about
 */
function detectIntent(input) {
  const normalizedInput = input.toLowerCase().trim();

  // Help / Menu
  if (['help', 'menu', 'options', '?', 'commands'].includes(normalizedInput)) {
    return { intent: 'help' };
  }

  // First Aid (high priority - emergencies)
  const firstAidTriggers = ['first aid', 'emergency', 'choking', 'cpr', 'bleeding', 'burn', 'fracture',
    'seizure', 'allergic reaction', 'anaphylaxis', 'heat stroke', 'poison', 'overdose', 'drowning',
    'not breathing', 'heart stopped', 'unconscious'];
  for (const trigger of firstAidTriggers) {
    if (normalizedInput.includes(trigger)) {
      return { intent: 'firstAid', query: normalizedInput };
    }
  }

  // Health Tracking
  if (normalizedInput.startsWith('log symptom') || normalizedInput.startsWith('track symptom')) {
    const symptom = normalizedInput.replace(/^(log|track) symptom\s*/, '').trim();
    return { intent: 'logSymptom', data: symptom };
  }
  if (normalizedInput.startsWith('log temp') || normalizedInput.startsWith('temperature')) {
    const temp = normalizedInput.replace(/^(log temp|temperature)\s*/, '').trim();
    return { intent: 'logTemp', data: temp };
  }
  if (normalizedInput.startsWith('log med') || normalizedInput.startsWith('took')) {
    const med = normalizedInput.replace(/^(log med|log medication|took)\s*/, '').trim();
    return { intent: 'logMed', data: med };
  }
  if (['view log', 'my log', 'history', 'view history', 'health log'].includes(normalizedInput)) {
    return { intent: 'viewLog' };
  }

  // Mental Health
  const mentalHealthTriggers = ['mental health', 'anxiety', 'stressed', 'stress', 'depressed',
    'panic', 'mindful', 'meditation', 'wellness', 'mental'];
  if (normalizedInput === 'breathing' || normalizedInput.includes('breathing exercise') || normalizedInput.includes('breathe')) {
    return { intent: 'breathing' };
  }
  if (normalizedInput === 'grounding' || normalizedInput.includes('grounding') || normalizedInput.includes('5-4-3-2-1')) {
    return { intent: 'grounding' };
  }
  if (normalizedInput === 'stress' || normalizedInput.includes('stress management') || normalizedInput.includes('relaxation')) {
    return { intent: 'stress' };
  }
  if (normalizedInput === 'sleep' || normalizedInput.includes('sleep') || normalizedInput.includes('insomnia')) {
    return { intent: 'sleep' };
  }
  if (normalizedInput === 'crisis' || normalizedInput.includes('crisis') || normalizedInput.includes('suicide') ||
      normalizedInput.includes('self-harm') || normalizedInput.includes('kill myself')) {
    return { intent: 'crisis' };
  }
  for (const trigger of mentalHealthTriggers) {
    if (normalizedInput.includes(trigger)) {
      return { intent: 'mentalHealth' };
    }
  }

  // Medicine Guide
  const medicineTriggers = ['medicine', 'drug', 'medication', 'pill', 'dosage', 'dose',
    'side effect', 'tylenol', 'advil', 'ibuprofen', 'acetaminophen', 'aspirin', 'benadryl',
    'omeprazole', 'prilosec', 'loratadine', 'claritin', 'amoxicillin', 'metformin'];
  for (const trigger of medicineTriggers) {
    if (normalizedInput.includes(trigger)) {
      return { intent: 'medicine', query: normalizedInput };
    }
  }

  // Doctor Recommendation
  const doctorTriggers = ['doctor', 'specialist', 'should i see', 'which doctor', 'when to see',
    'need a doctor', 'medical help', 'go to hospital', 'urgent care'];
  for (const trigger of doctorTriggers) {
    if (normalizedInput.includes(trigger)) {
      return { intent: 'doctor', query: normalizedInput };
    }
  }

  // Symptom Check (default for health-related input)
  const symptomTriggers = ['symptom', 'feel', 'pain', 'hurts', 'ache', 'sick', 'ill',
    'headache', 'fever', 'cough', 'nausea', 'dizzy', 'tired', 'fatigue', 'rash',
    'sore', 'swollen', 'vomit', 'diarrhea', 'congestion'];
  for (const trigger of symptomTriggers) {
    if (normalizedInput.includes(trigger)) {
      return { intent: 'symptoms', query: normalizedInput };
    }
  }

  // If no specific intent, try symptom analysis as default
  return { intent: 'symptoms', query: normalizedInput };
}

/**
 * Process user input and route to appropriate handler
 */
export function processInput(input) {
  if (!input || input.trim().length === 0) return;

  const { intent, query, data } = detectIntent(input);

  switch (intent) {
    case 'help':
      showHelp();
      break;

    case 'firstAid':
      getFirstAid(query);
      break;

    case 'symptoms':
      analyzeSymptoms(query);
      break;

    case 'medicine':
      lookupMedicine(query);
      break;

    case 'doctor':
      recommendDoctor(query);
      break;

    case 'logSymptom':
      if (data) {
        logSymptom(data);
      } else {
        info('Usage: log symptom <description>');
        info('Example: log symptom headache');
      }
      break;

    case 'logTemp':
      if (data) {
        const tempMatch = data.match(/([\d.]+)\s*°?\s*([fc])?/i);
        if (tempMatch) {
          logTemperature(tempMatch[1], (tempMatch[2] || 'F').toUpperCase());
        } else {
          info('Usage: log temp <value> (e.g., "log temp 98.6" or "log temp 37 C")');
        }
      } else {
        info('Usage: log temp <value>');
      }
      break;

    case 'logMed':
      if (data) {
        logMedication(data);
      } else {
        info('Usage: log med <medication name>');
      }
      break;

    case 'viewLog':
      viewLog();
      break;

    case 'breathing':
      showBreathingExercises();
      break;

    case 'grounding':
      showGroundingTechniques();
      break;

    case 'stress':
      showStressManagement();
      break;

    case 'sleep':
      showSleepTips();
      break;

    case 'crisis':
      showCrisisResources();
      break;

    case 'mentalHealth':
      showMentalHealthMenu();
      break;

    default:
      info('I\'m not sure how to help with that. Type "help" to see what I can do.');
      break;
  }
}

/**
 * Show help menu
 */
function showHelp() {
  console.log(`
${colorize('═══════════════════════════════════════════════════════════════', 'cyan')}
${colorize('  AI HEALTH ASSISTANT — What I Can Help With', 'cyan')}
${colorize('═══════════════════════════════════════════════════════════════', 'cyan')}

  ${colorize('🔍 SYMPTOM CHECKER', 'green')}
     Describe your symptoms in plain language.
     ${colorize('Examples:', 'dim')} "I have a headache and fever"
              "my stomach hurts after eating"

  ${colorize('💊 MEDICINE GUIDE', 'green')}
     Get drug info, dosages, side effects.
     ${colorize('Examples:', 'dim')} "ibuprofen", "tylenol dosage", "benadryl side effects"

  ${colorize('🚑 FIRST AID', 'green')}
     Step-by-step emergency guidance.
     ${colorize('Examples:', 'dim')} "first aid choking", "CPR", "burn treatment"

  ${colorize('👨‍⚕️ DOCTOR RECOMMENDATION', 'green')}
     When to see a doctor and which specialist.
     ${colorize('Examples:', 'dim')} "should I see a doctor for headaches"
              "which doctor for back pain"

  ${colorize('📊 HEALTH TRACKING', 'green')}
     Log symptoms, temperature, medications.
     ${colorize('Commands:', 'dim')} "log symptom headache"
               "log temp 101.2"
               "took ibuprofen 400mg"
               "view log"

  ${colorize('🧘 MENTAL HEALTH', 'green')}
     Breathing exercises, stress management, mindfulness.
     ${colorize('Commands:', 'dim')} "breathing", "grounding", "stress"
               "sleep", "crisis"

${colorize('───────────────────────────────────────────────────────────────', 'dim')}
  Type ${colorize('quit', 'yellow')} or ${colorize('exit', 'yellow')} to leave.
  Type ${colorize('help', 'yellow')} anytime to see this menu.
${colorize('═══════════════════════════════════════════════════════════════', 'cyan')}
`);
}
