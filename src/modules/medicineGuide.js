/**
 * Medicine Guide Module
 * Drug info, dosages, side effects from OpenFDA and WHO Essential Medicines List
 */

import { medicineDatabase, medicineKeywords } from '../data/medicines.js';
import { header, section, listItem, warning, info, disclaimer, colorize, bold } from '../utils/display.js';

/**
 * Search for a medicine by name or keyword
 */
function findMedicine(query) {
  const normalizedQuery = query.toLowerCase().trim();

  // Direct match
  if (medicineDatabase[normalizedQuery]) {
    return medicineDatabase[normalizedQuery];
  }

  // Keyword match
  for (const [keyword, medicineKey] of Object.entries(medicineKeywords)) {
    if (normalizedQuery.includes(keyword)) {
      return medicineDatabase[medicineKey];
    }
  }

  // Partial match in database keys
  for (const [key, data] of Object.entries(medicineDatabase)) {
    if (key.includes(normalizedQuery) || data.name.toLowerCase().includes(normalizedQuery)) {
      return data;
    }
  }

  return null;
}

/**
 * Display medicine information
 */
export function lookupMedicine(query) {
  header('MEDICINE GUIDE');

  const medicine = findMedicine(query);

  if (!medicine) {
    info(`I couldn't find information for "${query}" in my database.`);
    console.log('');
    info('Medicines I have information on:');
    for (const [key, data] of Object.entries(medicineDatabase)) {
      listItem(data.name);
    }
    console.log('');
    info('You can also search by brand name (Tylenol, Advil, Benadryl, etc.)');
    console.log('');
    return { found: false };
  }

  section(medicine.name);
  console.log(`  ${colorize('Category:', 'dim')} ${medicine.category}\n`);

  // Uses
  console.log(`  ${bold('Uses:')}`);
  for (const use of medicine.uses) {
    listItem(use, 2);
  }

  // Dosage
  console.log(`\n  ${bold('Dosage:')}`);
  console.log(`    ${colorize('Adults:', 'cyan')} ${medicine.dosage.adults}`);
  console.log(`    ${colorize('Children:', 'cyan')} ${medicine.dosage.children}`);

  // Side Effects
  console.log(`\n  ${bold('Side Effects:')}`);
  for (const effect of medicine.sideEffects) {
    listItem(effect, 2);
  }

  // Warnings
  console.log(`\n  ${bold(colorize('⚠ Warnings:', 'yellow'))}`);
  for (const warn of medicine.warnings) {
    console.log(`    ${colorize('⚠', 'yellow')} ${warn}`);
  }

  // Drug Interactions
  console.log(`\n  ${bold('Drug Interactions:')}`);
  for (const interaction of medicine.interactions) {
    console.log(`    ${colorize('↔', 'red')} ${interaction}`);
  }

  console.log('');
  info('Sources: OpenFDA Drug Database, WHO Essential Medicines List, Mayo Clinic');
  disclaimer();

  return { found: true, medicine };
}

/**
 * List all available medicines
 */
export function listMedicines() {
  section('Available Medicine Information');
  console.log('');
  for (const [key, data] of Object.entries(medicineDatabase)) {
    listItem(`${data.name} — ${data.category}`);
  }
  console.log('\n  Search by generic name, brand name, or condition.\n');
}
