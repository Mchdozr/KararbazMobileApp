module.exports = ({ config }) => {
  if (process.env.EXPO_NO_OWNER === '1') {
    const { owner: _owner, ...rest } = config;
    return rest;
  }
  return config;
};
