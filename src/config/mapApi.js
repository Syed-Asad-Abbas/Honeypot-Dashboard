const apiKey = import.meta.env.VITE_CARTO_API_KEY;
const basemapStyle = import.meta.env.VITE_CARTO_BASEMAP_STYLE || 'dark_all';

const baseUrl = `https://{s}.basemaps.cartocdn.com/${basemapStyle}/{z}/{x}/{y}{r}.png`;

export const CARTO_TILE_URL = apiKey ? `${baseUrl}?key=${apiKey}` : baseUrl;
export const CARTO_API_KEY = apiKey;
export const CARTO_BASEMAP_STYLE = basemapStyle;

export const getMapTileUrl = (style = basemapStyle, key = apiKey) => {
  const url = `https://{s}.basemaps.cartocdn.com/${style}/{z}/{x}/{y}{r}.png`;
  return key ? `${url}?key=${key}` : url;
};

export default CARTO_TILE_URL;
