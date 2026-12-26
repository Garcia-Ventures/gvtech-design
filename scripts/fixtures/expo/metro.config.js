const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');
const { inlineVariables } = require('@gv-tech/design-tokens/native-preset');

module.exports = withNativeWind(getDefaultConfig(__dirname), {
  input: './src/global.css',
  inlineVariables,
});
