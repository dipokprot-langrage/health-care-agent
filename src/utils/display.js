/**
 * Terminal display utilities with ANSI colors
 */

const colors = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  bgRed: '\x1b[41m',
  bgGreen: '\x1b[42m',
  bgYellow: '\x1b[43m',
  bgBlue: '\x1b[44m',
};

export function colorize(text, color) {
  return `${colors[color] || ''}${text}${colors.reset}`;
}

export function bold(text) {
  return `${colors.bold}${text}${colors.reset}`;
}

export function header(text) {
  const line = '═'.repeat(60);
  console.log(`\n${colorize(line, 'cyan')}`);
  console.log(`${colorize('  ' + text, 'cyan')}`);
  console.log(`${colorize(line, 'cyan')}\n`);
}

export function success(text) {
  console.log(`${colorize('✓', 'green')} ${text}`);
}

export function warning(text) {
  console.log(`${colorize('⚠', 'yellow')} ${colorize(text, 'yellow')}`);
}

export function error(text) {
  console.log(`${colorize('✗', 'red')} ${colorize(text, 'red')}`);
}

export function info(text) {
  console.log(`${colorize('ℹ', 'blue')} ${text}`);
}

export function redFlag(text) {
  console.log(`\n${colorize('🚨 RED FLAG — SEEK IMMEDIATE CARE', 'red')}`);
  console.log(`${colorize(text, 'red')}\n`);
}

export function section(title) {
  console.log(`\n${colorize('▸ ' + title, 'magenta')}`);
  console.log(`${colorize('─'.repeat(40), 'dim')}`);
}

export function listItem(text, indent = 0) {
  const pad = ' '.repeat(indent * 2);
  console.log(`${pad}${colorize('•', 'cyan')} ${text}`);
}

export function disclaimer() {
  console.log(`\n${colorize('─'.repeat(60), 'yellow')}`);
  console.log(colorize('  ⚠️  DISCLAIMER: This is NOT a replacement for professional', 'yellow'));
  console.log(colorize('  medical advice. Always consult a healthcare provider.', 'yellow'));
  console.log(`${colorize('─'.repeat(60), 'yellow')}\n`);
}
