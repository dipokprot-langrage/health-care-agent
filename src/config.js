/**
 * Application configuration
 */
export const config = {
  appName: 'AI Health Assistant',
  version: '1.0.0',
  disclaimer: `
⚠️  IMPORTANT DISCLAIMER ⚠️
This AI Health Assistant is NOT a replacement for professional medical advice.
It helps you understand symptoms and decide when to seek care.
All information is sourced from WHO, CDC, Mayo Clinic, and OpenFDA databases.
In case of emergency, call your local emergency number immediately.
`,
  dataSources: ['WHO', 'CDC', 'Mayo Clinic', 'OpenFDA'],
  emergencyNumber: '911',
  redFlagMessage: '🚨 RED FLAG: This symptom requires immediate medical attention. Please seek emergency care or call 911.',
};
