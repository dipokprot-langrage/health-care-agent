/**
 * Health Tracking Module
 * Log symptoms, temperature, medication, recovery progress
 * Data stored locally in JSON files
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import { header, section, listItem, success, warning, info, colorize, bold } from '../utils/display.js';

const DATA_DIR = join(process.cwd(), 'data', 'user_logs');

/**
 * Ensure data directory exists
 */
function ensureDataDir() {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }
}

/**
 * Get log file path
 */
function getLogPath() {
  return join(DATA_DIR, 'health_log.json');
}

/**
 * Load existing logs
 */
function loadLogs() {
  ensureDataDir();
  const logPath = getLogPath();
  if (!existsSync(logPath)) {
    return [];
  }
  try {
    const data = readFileSync(logPath, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

/**
 * Save logs
 */
function saveLogs(logs) {
  ensureDataDir();
  writeFileSync(getLogPath(), JSON.stringify(logs, null, 2));
}

/**
 * Log a symptom
 */
export function logSymptom(symptom, severity = 'moderate', notes = '') {
  const logs = loadLogs();
  const entry = {
    type: 'symptom',
    timestamp: new Date().toISOString(),
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
    symptom,
    severity,
    notes,
  };
  logs.push(entry);
  saveLogs(logs);

  header('HEALTH LOG');
  success('Symptom logged successfully!');
  console.log(`  ${colorize('Symptom:', 'cyan')} ${symptom}`);
  console.log(`  ${colorize('Severity:', 'cyan')} ${severity}`);
  console.log(`  ${colorize('Time:', 'cyan')} ${entry.date} ${entry.time}`);
  if (notes) console.log(`  ${colorize('Notes:', 'cyan')} ${notes}`);
  console.log('');
}

/**
 * Log temperature
 */
export function logTemperature(temp, unit = 'F') {
  const logs = loadLogs();
  const tempNum = parseFloat(temp);
  const entry = {
    type: 'temperature',
    timestamp: new Date().toISOString(),
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
    temperature: tempNum,
    unit,
  };
  logs.push(entry);
  saveLogs(logs);

  header('HEALTH LOG');
  success('Temperature logged!');
  console.log(`  ${colorize('Temperature:', 'cyan')} ${tempNum}°${unit}`);
  console.log(`  ${colorize('Time:', 'cyan')} ${entry.date} ${entry.time}`);

  // Fever warning
  if ((unit === 'F' && tempNum >= 100.4) || (unit === 'C' && tempNum >= 38)) {
    warning('You have a fever. Monitor closely and stay hydrated.');
    if ((unit === 'F' && tempNum >= 103) || (unit === 'C' && tempNum >= 39.4)) {
      warning('HIGH FEVER — Consider seeking medical attention.');
    }
  } else {
    info('Temperature is in normal range.');
  }
  console.log('');
}

/**
 * Log medication taken
 */
export function logMedication(medication, dosage = '', notes = '') {
  const logs = loadLogs();
  const entry = {
    type: 'medication',
    timestamp: new Date().toISOString(),
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
    medication,
    dosage,
    notes,
  };
  logs.push(entry);
  saveLogs(logs);

  header('HEALTH LOG');
  success('Medication logged!');
  console.log(`  ${colorize('Medication:', 'cyan')} ${medication}`);
  if (dosage) console.log(`  ${colorize('Dosage:', 'cyan')} ${dosage}`);
  console.log(`  ${colorize('Time:', 'cyan')} ${entry.date} ${entry.time}`);
  if (notes) console.log(`  ${colorize('Notes:', 'cyan')} ${notes}`);
  console.log('');
}

/**
 * View health log history
 */
export function viewLog(days = 7) {
  header('HEALTH LOG HISTORY');
  const logs = loadLogs();

  if (logs.length === 0) {
    info('No health logs recorded yet.');
    info('Use the tracking feature to log symptoms, temperature, and medications.');
    console.log('');
    return;
  }

  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);
  const recentLogs = logs.filter(log => new Date(log.timestamp) >= cutoffDate);

  if (recentLogs.length === 0) {
    info(`No logs in the last ${days} days.`);
    info(`Total logs in history: ${logs.length}`);
    console.log('');
    return;
  }

  console.log(`  ${colorize(`Showing last ${days} days (${recentLogs.length} entries):`, 'dim')}\n`);

  for (const log of recentLogs.reverse()) {
    const icon = log.type === 'symptom' ? '🤒' : log.type === 'temperature' ? '🌡️' : '💊';
    const dateStr = `${log.date} ${log.time}`;

    if (log.type === 'symptom') {
      console.log(`  ${icon} ${colorize(dateStr, 'dim')} | ${bold(log.symptom)} (${log.severity})${log.notes ? ' — ' + log.notes : ''}`);
    } else if (log.type === 'temperature') {
      const tempColor = ((log.unit === 'F' && log.temperature >= 100.4) || (log.unit === 'C' && log.temperature >= 38)) ? 'red' : 'green';
      console.log(`  ${icon} ${colorize(dateStr, 'dim')} | ${colorize(`${log.temperature}°${log.unit}`, tempColor)}`);
    } else if (log.type === 'medication') {
      console.log(`  ${icon} ${colorize(dateStr, 'dim')} | ${bold(log.medication)}${log.dosage ? ' (' + log.dosage + ')' : ''}${log.notes ? ' — ' + log.notes : ''}`);
    }
  }

  // Summary
  section('Summary');
  const symptoms = recentLogs.filter(l => l.type === 'symptom');
  const temps = recentLogs.filter(l => l.type === 'temperature');
  const meds = recentLogs.filter(l => l.type === 'medication');
  console.log(`  Symptoms logged: ${symptoms.length}`);
  console.log(`  Temperature readings: ${temps.length}`);
  console.log(`  Medications taken: ${meds.length}`);

  if (temps.length > 0) {
    const tempValues = temps.map(t => t.temperature);
    console.log(`  Temp range: ${Math.min(...tempValues)}° - ${Math.max(...tempValues)}°`);
  }
  console.log('');
}

/**
 * Clear all logs
 */
export function clearLogs() {
  saveLogs([]);
  success('Health logs cleared.');
}
