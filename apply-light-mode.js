const fs = require('fs');
const path = require('path');

const DIRECTORY = './src';

// Map of fixed dark mode classes to fluid theme classes
const classMap = {
  'bg-stone-950': 'bg-stone-50 dark:bg-stone-950',
  'bg-stone-900': 'bg-white dark:bg-stone-900',
  'text-white': 'text-stone-900 dark:text-white',
  'text-stone-300': 'text-stone-600 dark:text-stone-300',
  'text-stone-400': 'text-stone-500 dark:text-stone-400',
  'border-stone-800': 'border-stone-200 dark:border-stone-800',
  'border-white/10': 'border-stone-200 dark:border-white/10',
  'bg-amber-500/10': 'bg-amber-100 dark:bg-amber-500/10'
};

function processFile(filePath) {
  if (!filePath.endsWith('.tsx') && !filePath.endsWith('.ts')) return;
  // Skip modifying globals.css/layout.tsx explicitly manually configured
  if (filePath.includes('layout.tsx') || filePath.includes('Navbar.tsx')) return;

  const originalContent = fs.readFileSync(filePath, 'utf8');
  let content = originalContent;

  for (const [oldClass, newClass] of Object.entries(classMap)) {
    // Regex specifically scoped for exact Tailwind classes (word boundaries or quotes)
    const regex = new RegExp(`(?<!dark:)\\b${oldClass.replace('/', '\\/')}\\b`, 'g');
    content = content.replace(regex, newClass);
  }

  // A couple of manual overrides that the strict regex might miss or we need custom logic for
  // Note: Just relying on standard mapping for now.

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated: ${filePath}`);
  }
}

function traverseDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      traverseDir(fullPath);
    } else {
      processFile(fullPath);
    }
  }
}

traverseDir(DIRECTORY);
console.log('Light mode mapping complete!');
