// module.exports = {
//   presets: ['module:metro-react-native-babel-preset'],
//   plugins: [
//     ['@babel/plugin-transform-class-properties', { loose: true }],
//     ['@babel/plugin-transform-private-methods', { loose: true }],
//     ['@babel/plugin-proposal-private-property-in-object', { loose: true }],
//     'react-native-reanimated/plugin',
//   ],
//   overrides: [
//     {
//       include: [/node_modules\/react-native-reanimated-carousel/],
//       plugins: ['react-native-reanimated/plugin'],
//     },
//   ],
// };

module.exports = {
  presets: ['@react-native/babel-preset'], // Use only this preset
  plugins: [
    ['@babel/plugin-transform-class-properties', { loose: true }],
    ['@babel/plugin-transform-private-methods', { loose: true }],
    ['@babel/plugin-proposal-private-property-in-object', { loose: true }],
    'react-native-reanimated/plugin',
  ],
  overrides: [
    {
      include: [/node_modules\/react-native-reanimated-carousel/],
      plugins: ['react-native-reanimated/plugin'],
    },
  ],
};
