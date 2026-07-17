module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // O plugin do react-native-worklets (usado pelo react-native-reanimated 4)
    // precisa ser sempre o último da lista.
    plugins: ['react-native-worklets/plugin'],
  };
};
