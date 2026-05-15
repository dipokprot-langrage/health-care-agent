/**
 * Doctor Recommendation Module
 * When to see a doctor and what specialist based on symptoms
 * Sources: Mayo Clinic, American Academy of Family Physicians
 */

import { symptomDatabase, symptomKeywords } from '../data/symptoms.js';
import { header, section, listItem, warning, info, disclaimer, colorize, bold } from '../utils/display.js';

/**
 * Specialist recommendations based on symptom categories
 */
const specialistMap = {
  headache: {
    primary: 'General Practitioner (GP)',
    specialists: [
      { name: 'Neurologist', reason: 'For chronic/severe headaches, migraines, or neurological symptoms' },
      { name: 'ENT (Otolaryngologist)', reason: 'If related to sinus issues' },
    ],
    urgency: 'routine',
    urgencyConditions: {
      emergency: ['sudden thunderclap headache', 'headache with fever and stiff neck', 'after head injury'],
      urgent: ['worst headache of your life', 'headache with vision changes', 'new headache after age 50'],
    },
  },
  fever: {
    primary: 'General Practitioner (GP)',
    specialists: [
      { name: 'Infectious Disease Specialist', reason: 'For persistent unexplained fevers or suspected infections' },
    ],
    urgency: 'routine',
    urgencyConditions: {
      emergency: ['fever above 104°F', 'fever with difficulty breathing', 'fever in infant under 3 months'],
      urgent: ['fever above 103°F in adults', 'fever lasting more than 3 days', 'fever with severe pain'],
    },
  },
  cough: {
    primary: 'General Practitioner (GP)',
    specialists: [
      { name: 'Pulmonologist', reason: 'For chronic cough, asthma, or suspected lung conditions' },
      { name: 'Allergist', reason: 'If cough is allergy-related' },
    ],
    urgency: 'routine',
    urgencyConditions: {
      emergency: ['coughing up blood', 'severe shortness of breath', 'chest pain with cough'],
      urgent: ['persistent cough > 3 weeks', 'cough with high fever', 'wheezing with difficulty breathing'],
    },
  },
  'chest pain': {
    primary: 'Emergency Room (ER)',
    specialists: [
      { name: 'Cardiologist', reason: 'For heart-related chest pain, angina, or cardiovascular assessment' },
      { name: 'Gastroenterologist', reason: 'If related to acid reflux or esophageal issues' },
      { name: 'Pulmonologist', reason: 'If related to lung conditions' },
    ],
    urgency: 'emergency',
    urgencyConditions: {
      emergency: ['crushing/squeezing pain', 'pain radiating to arm or jaw', 'with shortness of breath and sweating'],
      urgent: ['recurring chest pain with exertion', 'chest pain with irregular heartbeat'],
    },
  },
  'stomach pain': {
    primary: 'General Practitioner (GP)',
    specialists: [
      { name: 'Gastroenterologist', reason: 'For chronic digestive issues, IBS, GERD, or unexplained pain' },
      { name: 'General Surgeon', reason: 'If appendicitis or gallstones suspected' },
    ],
    urgency: 'routine',
    urgencyConditions: {
      emergency: ['severe pain in lower right abdomen', 'abdomen rigid to touch', 'vomiting blood'],
      urgent: ['persistent pain > 48 hours', 'pain with high fever', 'blood in stool'],
    },
  },
  fatigue: {
    primary: 'General Practitioner (GP)',
    specialists: [
      { name: 'Endocrinologist', reason: 'For thyroid or hormone-related fatigue' },
      { name: 'Hematologist', reason: 'For anemia or blood-related causes' },
      { name: 'Psychiatrist', reason: 'If fatigue is related to depression or mental health' },
      { name: 'Sleep Specialist', reason: 'For sleep disorders (apnea, insomnia)' },
    ],
    urgency: 'routine',
    urgencyConditions: {
      emergency: ['fatigue with chest pain', 'fatigue with thoughts of self-harm'],
      urgent: ['fatigue > 6 months with no explanation', 'fatigue with significant weight loss'],
    },
  },
  'sore throat': {
    primary: 'General Practitioner (GP)',
    specialists: [
      { name: 'ENT (Otolaryngologist)', reason: 'For recurrent sore throats, tonsil issues, or swallowing problems' },
    ],
    urgency: 'routine',
    urgencyConditions: {
      emergency: ['difficulty breathing', 'inability to swallow/drooling', 'severe swelling one side'],
      urgent: ['sore throat with high fever and rash', 'sore throat lasting > 1 week'],
    },
  },
  'back pain': {
    primary: 'General Practitioner (GP)',
    specialists: [
      { name: 'Orthopedist', reason: 'For structural problems, fractures, or joint issues' },
      { name: 'Neurologist', reason: 'For nerve-related pain, sciatica, or numbness' },
      { name: 'Rheumatologist', reason: 'For inflammatory conditions like ankylosing spondylitis' },
      { name: 'Physical Therapist', reason: 'For rehabilitation, posture correction, and strengthening' },
    ],
    urgency: 'routine',
    urgencyConditions: {
      emergency: ['loss of bladder/bowel control', 'progressive leg weakness', 'after serious fall/injury'],
      urgent: ['pain radiating down legs', 'numbness/tingling in legs', 'pain not improving after 6 weeks'],
    },
  },
  dizziness: {
    primary: 'General Practitioner (GP)',
    specialists: [
      { name: 'ENT / Otologist', reason: 'For inner ear issues (BPPV, Meniere\'s disease)' },
      { name: 'Neurologist', reason: 'For central causes of vertigo' },
      { name: 'Cardiologist', reason: 'If related to blood pressure or heart rhythm' },
    ],
    urgency: 'routine',
    urgencyConditions: {
      emergency: ['dizziness with FAST symptoms (face, arm, speech)', 'dizziness after head injury'],
      urgent: ['recurrent vertigo episodes', 'dizziness with hearing loss'],
    },
  },
  'shortness of breath': {
    primary: 'Emergency Room / Urgent Care',
    specialists: [
      { name: 'Pulmonologist', reason: 'For asthma, COPD, or chronic breathing issues' },
      { name: 'Cardiologist', reason: 'For heart failure or cardiac causes' },
      { name: 'Allergist', reason: 'For allergy-induced breathing issues' },
    ],
    urgency: 'urgent',
    urgencyConditions: {
      emergency: ['sudden severe onset', 'with chest pain', 'blue lips/fingertips', 'cannot speak full sentences'],
      urgent: ['new onset with exertion', 'progressive worsening', 'shortness of breath lying flat'],
    },
  },
  rash: {
    primary: 'General Practitioner (GP)',
    specialists: [
      { name: 'Dermatologist', reason: 'For persistent, unusual, or chronic skin conditions' },
      { name: 'Allergist', reason: 'For allergic reactions causing skin symptoms' },
      { name: 'Rheumatologist', reason: 'If rash is associated with joint pain or systemic disease' },
    ],
    urgency: 'routine',
    urgencyConditions: {
      emergency: ['rash with difficulty breathing', 'rapidly spreading purple rash', 'rash with high fever in child'],
      urgent: ['painful spreading rash', 'blisters covering large area', 'rash with joint swelling'],
    },
  },
  'joint pain': {
    primary: 'General Practitioner (GP)',
    specialists: [
      { name: 'Rheumatologist', reason: 'For inflammatory arthritis, autoimmune joint conditions' },
      { name: 'Orthopedist', reason: 'For structural issues, injuries, or surgical evaluation' },
      { name: 'Physical Therapist', reason: 'For rehabilitation and mobility improvement' },
    ],
    urgency: 'routine',
    urgencyConditions: {
      emergency: ['joint hot/red/severely swollen with fever', 'inability to bear weight after injury'],
      urgent: ['multiple joints swelling suddenly', 'joint deformity', 'persistent pain > 2 weeks'],
    },
  },
};

/**
 * Determine urgency level from symptoms
 */
function determineUrgency(symptomKey, userInput) {
  const normalizedInput = userInput.toLowerCase();
  const rec = specialistMap[symptomKey];
  if (!rec) return 'routine';

  for (const emergencyPhrase of (rec.urgencyConditions?.emergency || [])) {
    const words = emergencyPhrase.split(' ').filter(w => w.length > 3);
    const matchCount = words.filter(w => normalizedInput.includes(w)).length;
    if (matchCount >= words.length * 0.5) return 'emergency';
  }

  for (const urgentPhrase of (rec.urgencyConditions?.urgent || [])) {
    const words = urgentPhrase.split(' ').filter(w => w.length > 3);
    const matchCount = words.filter(w => normalizedInput.includes(w)).length;
    if (matchCount >= words.length * 0.5) return 'urgent';
  }

  return rec.urgency || 'routine';
}

/**
 * Get doctor recommendations based on symptoms
 */
export function recommendDoctor(userInput) {
  header('DOCTOR RECOMMENDATION');

  const normalizedInput = userInput.toLowerCase().trim();
  const matchedSymptoms = [];

  // Find matching symptoms
  for (const key of Object.keys(specialistMap)) {
    if (normalizedInput.includes(key)) {
      matchedSymptoms.push(key);
    }
  }

  // Keyword matching
  for (const [keyword, symptomKey] of Object.entries(symptomKeywords)) {
    if (normalizedInput.includes(keyword) && !matchedSymptoms.includes(symptomKey) && specialistMap[symptomKey]) {
      matchedSymptoms.push(symptomKey);
    }
  }

  if (matchedSymptoms.length === 0) {
    info('Based on your description, here is general guidance:');
    console.log('');
    console.log(`  ${bold('Start with:')} General Practitioner (GP) / Family Medicine Doctor`);
    console.log(`  ${colorize('They can evaluate your symptoms and refer to a specialist if needed.', 'dim')}`);
    console.log('');
    info('Describe specific symptoms for more targeted recommendations:');
    listItem('headache, fever, cough, chest pain, stomach pain');
    listItem('fatigue, sore throat, back pain, dizziness');
    listItem('shortness of breath, rash, joint pain');
    console.log('');
    return { found: false };
  }

  for (const symptomKey of matchedSymptoms) {
    const rec = specialistMap[symptomKey];
    const urgency = determineUrgency(symptomKey, userInput);

    section(`Recommendations for: ${symptomDatabase[symptomKey]?.name || symptomKey}`);
    console.log('');

    // Urgency level
    const urgencyColor = urgency === 'emergency' ? 'red' : urgency === 'urgent' ? 'yellow' : 'green';
    const urgencyIcon = urgency === 'emergency' ? '🚨' : urgency === 'urgent' ? '⚡' : '📋';
    console.log(`  ${bold('Urgency:')} ${urgencyIcon} ${colorize(urgency.toUpperCase(), urgencyColor)}`);

    if (urgency === 'emergency') {
      console.log(`  ${colorize('→ Go to Emergency Room or call 911 NOW', 'red')}`);
    } else if (urgency === 'urgent') {
      console.log(`  ${colorize('→ See a doctor within 24-48 hours or visit Urgent Care', 'yellow')}`);
    } else {
      console.log(`  ${colorize('→ Schedule an appointment within 1-2 weeks', 'green')}`);
    }

    // Primary recommendation
    console.log(`\n  ${bold('Start With:')}`);
    console.log(`    ${colorize('→', 'cyan')} ${rec.primary}`);

    // Specialist options
    console.log(`\n  ${bold('Specialist Options:')}`);
    for (const specialist of rec.specialists) {
      console.log(`    ${colorize('•', 'magenta')} ${bold(specialist.name)}`);
      console.log(`      ${colorize(specialist.reason, 'dim')}`);
    }

    // What to tell the doctor
    console.log(`\n  ${bold('What to Tell Your Doctor:')}`);
    listItem('When symptoms started and how they\'ve changed', 2);
    listItem('Any triggers or patterns you\'ve noticed', 2);
    listItem('Current medications and allergies', 2);
    listItem('Family history of relevant conditions', 2);
    listItem('What you\'ve tried at home and if it helped', 2);
  }

  console.log('');
  info('Sources: Mayo Clinic, American Academy of Family Physicians');
  disclaimer();

  return { found: true, symptoms: matchedSymptoms };
}
