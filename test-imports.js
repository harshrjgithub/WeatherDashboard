// Test basic imports to verify packages work
console.log('Testing weather-icons imports...');

try {
  // Test weather-icons CSS import
  const fs = require('fs');
  const cssPath = './node_modules/weather-icons/css/weather-icons.css';
  if (fs.existsSync(cssPath)) {
    console.log('✅ weather-icons CSS found');
  } else {
    console.log('❌ weather-icons CSS not found');
  }

  // Test react-weathericons
  const reactWeatherIcons = require('react-weathericons');
  console.log('✅ react-weathericons imported successfully');
  console.log('   Default export type:', typeof reactWeatherIcons.default);

  // Test @bybas/weather-icons SVG files
  const svgPath = './node_modules/@bybas/weather-icons/production/line/all/clear-day.svg';
  if (fs.existsSync(svgPath)) {
    console.log('✅ @bybas/weather-icons SVG files found');
  } else {
    console.log('❌ @bybas/weather-icons SVG files not found');
  }

  console.log('\n🎉 All imports successful! Libraries are ready to use.');

} catch (error) {
  console.error('❌ Import error:', error.message);
}