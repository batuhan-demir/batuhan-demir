import { getJson } from "./http.js";

/** @param {number} code WMO weather code */
export function weatherKind(code) {
  if (code === 0) {
    return "clear";
  }

  if (code <= 2) {
    return "partly";
  }

  if (code === 3) {
    return "cloudy";
  }

  if (code === 45 || code === 48) {
    return "fog";
  }

  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return "snow";
  }

  if (code >= 95) {
    return "storm";
  }

  return "rain";
}

export async function fetchWeather({ latitude, longitude }) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: "temperature_2m,weather_code,is_day",
  });
  const { current } = await getJson(`https://api.open-meteo.com/v1/forecast?${params}`);

  return {
    kind: weatherKind(current.weather_code),
    temperature: Math.round(current.temperature_2m) || 0,
    isDay: current.is_day === 1,
  };
}
