// Simple Node.js script to verify weather-icons packages are properly installed
const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying weather-icons integration...\n');

// Check if packages are installed
const packagesToCheck = [
  'weather-icons',
  'react-weathericons',
  '@bybas/weather-icons'
];

let allPackagesInstalled = true;

packagesToCheck.forEach(pkg => {
  const packagePath = path.join(__dirname, 'node_modules', pkg);
  if (fs.existsSync(packagePath)) {
    console.log(`✅ ${pkg} - installed`);
  } else {
    console.log(`❌ ${pkg} - NOT FOUND`);
    allPackagesInstalled = false;
  }
});

// Check if CSS file exists
const cssPath = path.join(__dirname, 'node_modules', 'weather-icons', 'css', 'weather-icons.css');
if (fs.existsSync(cssPath)) {
  console.log('✅ weather-icons CSS - found');
} else {
  console.log('❌ weather-icons CSS - NOT FOUND');
  allPackagesInstalled = false;
}

// Check if SVG icons exist
const svgPath = path.join(__dirname, 'node_modules', '@bybas', 'weather-icons', 'production', 'line', 'all');
if (fs.existsSync(svgPath)) {
  const svgFiles = fs.readdirSync(svgPath).filter(file => file.endsWith('.svg'));
  console.log(`✅ @bybas/weather-icons SVGs - found ${svgFiles.length} icons`);
} else {
  console.log('❌ @bybas/weather-icons SVGs - NOT FOUND');
  allPackagesInstalled = false;
}

// Check if TypeScript definitions exist
const typesPath = path.join(__dirname, 'src', 'types', 'weather-icons.d.ts');
if (fs.existsSync(typesPath)) {
  console.log('✅ TypeScript definitions - created');
} else {
  console.log('❌ TypeScript definitions - NOT FOUND');
  allPackagesInstalled = false;
}

// Check if WeatherIcon component exists
const componentPath = path.join(__dirname, 'src', 'components', 'WeatherIcon.tsx');
if (fs.existsSync(componentPath)) {
  console.log('✅ WeatherIcon component - created');
} else {
  console.log('❌ WeatherIcon component - NOT FOUND');
  allPackagesInstalled = false;
}

console.log('\n' + '='.repeat(50));
if (allPackagesInstalled) {
  console.log('🎉 All weather-icons integration components are ready!');
  console.log('\nNext steps:');
  console.log('1. Test basic icon rendering');
  console.log('2. Verify CSS animations work');
  console.log('3. Test fallback systems');
} else {
  console.log('❌ Some components are missing. Please check the installation.');
}
console.log('='.repeat(50));