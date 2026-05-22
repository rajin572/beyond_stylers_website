export const getBaseUrl = () => {
  return process.env.NEXT_PUBLIC_BASE_API;
};

export const getServerUrl = () => {
  return process.env.NEXT_PUBLIC_SERVER_API;
};

export const mapsApiKey = () => {
  return process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY;
};
