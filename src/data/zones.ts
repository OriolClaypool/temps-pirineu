export type WeatherCondition =
  | "sun"
  | "partly-cloudy"
  | "cloud"
  | "rain"
  | "snow"
  | "wind";

export type WeatherBadgeKind = "LIVE" | "Webcam" | "Wind" | "Rain" | "Snow";

export type HourlyForecast = {
  time: string;
  temperature: number;
  condition: WeatherCondition;
  precipitationProbability: number;
};

export type DailyForecast = {
  day: string;
  min: number;
  max: number;
  condition: WeatherCondition;
  precipitationProbability: number;
  snowLevel: number;
};

export type Webcam = {
  name: string;
  status: "available" | "unavailable";
};

export type ZoneWeather = {
  currentTemperature: number;
  minTemperature: number;
  maxTemperature: number;
  windSpeed: number;
  precipitationProbability: number;
  snowLevel: number;
  freezingLevel: number;
  condition: WeatherCondition;
  summary: string;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
  webcams: Webcam[];
};

export type Zone = {
  id: string;
  name: string;
  shortName: string;
  mapPosition: {
    x: number;
    y: number;
  };
  hasLiveData: boolean;
  hasWebcam: boolean;
  badges: WeatherBadgeKind[];
  weather: ZoneWeather;
};

const hourly = (
  baseTemperature: number,
  condition: WeatherCondition,
  precipitationBase: number,
): HourlyForecast[] =>
  ["06", "09", "12", "15", "18", "21", "00", "03"].map((hour, index) => ({
    time: `${hour}:00`,
    temperature: baseTemperature + [0, 2, 4, 3, 1, -1, -2, -3][index],
    condition: index === 2 || index === 3 ? condition : "partly-cloudy",
    precipitationProbability: Math.min(95, precipitationBase + index * 4),
  }));

const daily = (
  condition: WeatherCondition,
  min: number,
  max: number,
  precipitationProbability: number,
  snowLevel: number,
): DailyForecast[] => [
  {
    day: "Avui",
    min,
    max,
    condition,
    precipitationProbability,
    snowLevel,
  },
  {
    day: "Dema",
    min: min - 1,
    max: max - 2,
    condition: precipitationProbability > 55 ? "rain" : "cloud",
    precipitationProbability: Math.min(90, precipitationProbability + 8),
    snowLevel: snowLevel - 150,
  },
  {
    day: "Diumenge",
    min: min + 1,
    max: max + 1,
    condition: "partly-cloudy",
    precipitationProbability: Math.max(15, precipitationProbability - 20),
    snowLevel: snowLevel + 250,
  },
];

export const zones: Zone[] = [
  {
    id: "val-aran",
    name: "Val d'Aran",
    shortName: "Aran",
    mapPosition: { x: 9, y: 42 },
    hasLiveData: true,
    hasWebcam: true,
    badges: ["LIVE", "Webcam", "Snow"],
    weather: {
      currentTemperature: 4,
      minTemperature: 1,
      maxTemperature: 8,
      windSpeed: 28,
      precipitationProbability: 62,
      snowLevel: 1700,
      freezingLevel: 2100,
      condition: "snow",
      summary:
        "Based on available data, cloudy intervals and possible precipitation are shown, with snow level around mid-mountain elevations.",
      hourly: hourly(2, "snow", 46),
      daily: daily("snow", 1, 8, 62, 1700),
      webcams: [
        { name: "Baqueira sector central", status: "available" },
        { name: "Vielha orientativa", status: "available" },
      ],
    },
  },
  {
    id: "alta-ribagorca",
    name: "Alta Ribagorça / Aigüestortes",
    shortName: "Aiguest.",
    mapPosition: { x: 23, y: 35 },
    hasLiveData: true,
    hasWebcam: false,
    badges: ["LIVE", "Wind", "Rain"],
    weather: {
      currentTemperature: 6,
      minTemperature: 2,
      maxTemperature: 11,
      windSpeed: 42,
      precipitationProbability: 58,
      snowLevel: 1900,
      freezingLevel: 2350,
      condition: "wind",
      summary:
        "Strong wind shown in exposed areas, with possible precipitation during the second half of the day.",
      hourly: hourly(4, "wind", 38),
      daily: daily("wind", 2, 11, 58, 1900),
      webcams: [
        { name: "Boí Taüll cota alta", status: "unavailable" },
        { name: "Aigüestortes vall", status: "unavailable" },
      ],
    },
  },
  {
    id: "pallars",
    name: "Pallars",
    shortName: "Pallars",
    mapPosition: { x: 38, y: 45 },
    hasLiveData: false,
    hasWebcam: true,
    badges: ["Webcam", "Rain"],
    weather: {
      currentTemperature: 9,
      minTemperature: 4,
      maxTemperature: 14,
      windSpeed: 18,
      precipitationProbability: 44,
      snowLevel: 2100,
      freezingLevel: 2550,
      condition: "rain",
      summary:
        "Indicative forecast shows variable cloud and possible precipitation, mainly around higher terrain.",
      hourly: hourly(7, "rain", 28),
      daily: daily("rain", 4, 14, 44, 2100),
      webcams: [
        { name: "Espot orientativa", status: "available" },
        { name: "Port Aine sector", status: "available" },
      ],
    },
  },
  {
    id: "alt-urgell-andorra",
    name: "Alt Urgell / Andorra",
    shortName: "Andorra",
    mapPosition: { x: 52, y: 34 },
    hasLiveData: true,
    hasWebcam: true,
    badges: ["LIVE", "Webcam", "Wind"],
    weather: {
      currentTemperature: 7,
      minTemperature: 3,
      maxTemperature: 12,
      windSpeed: 34,
      precipitationProbability: 35,
      snowLevel: 2200,
      freezingLevel: 2650,
      condition: "partly-cloudy",
      summary:
        "Based on available data, broken cloud is shown with moderate wind in higher passes.",
      hourly: hourly(5, "partly-cloudy", 22),
      daily: daily("partly-cloudy", 3, 12, 35, 2200),
      webcams: [
        { name: "La Rabassa orientativa", status: "available" },
        { name: "Ordino-Arcalis sector", status: "available" },
      ],
    },
  },
  {
    id: "cerdanya",
    name: "Cerdanya / La Molina",
    shortName: "Cerd.",
    mapPosition: { x: 66, y: 48 },
    hasLiveData: true,
    hasWebcam: true,
    badges: ["LIVE", "Webcam"],
    weather: {
      currentTemperature: 10,
      minTemperature: 2,
      maxTemperature: 15,
      windSpeed: 16,
      precipitationProbability: 24,
      snowLevel: 2400,
      freezingLevel: 2850,
      condition: "sun",
      summary:
        "Indicative forecast shows brighter intervals, with low precipitation probability in valley areas.",
      hourly: hourly(7, "sun", 12),
      daily: daily("sun", 2, 15, 24, 2400),
      webcams: [
        { name: "La Molina cota 1700", status: "available" },
        { name: "Masella sector central", status: "available" },
      ],
    },
  },
  {
    id: "cadi-moixero",
    name: "Cadí - Moixeró / Pedraforca",
    shortName: "Cadi",
    mapPosition: { x: 78, y: 61 },
    hasLiveData: false,
    hasWebcam: true,
    badges: ["Webcam", "Wind"],
    weather: {
      currentTemperature: 8,
      minTemperature: 3,
      maxTemperature: 13,
      windSpeed: 39,
      precipitationProbability: 31,
      snowLevel: 2300,
      freezingLevel: 2750,
      condition: "wind",
      summary:
        "Strong wind shown around ridges and passes, with mostly cloudy intervals in the afternoon.",
      hourly: hourly(6, "wind", 18),
      daily: daily("wind", 3, 13, 31, 2300),
      webcams: [
        { name: "Pedraforca mirador", status: "available" },
        { name: "Coll de Pal orientativa", status: "available" },
      ],
    },
  },
  {
    id: "ripolles",
    name: "Ripollès / Núria - Ulldeter",
    shortName: "Ripol.",
    mapPosition: { x: 91, y: 42 },
    hasLiveData: true,
    hasWebcam: true,
    badges: ["LIVE", "Webcam", "Rain", "Snow"],
    weather: {
      currentTemperature: 5,
      minTemperature: 0,
      maxTemperature: 9,
      windSpeed: 22,
      precipitationProbability: 66,
      snowLevel: 1800,
      freezingLevel: 2200,
      condition: "rain",
      summary:
        "Possible precipitation is shown, with snow level close to upper valley and high-mountain sectors.",
      hourly: hourly(3, "rain", 48),
      daily: daily("rain", 0, 9, 66, 1800),
      webcams: [
        { name: "Vall de Nuria", status: "available" },
        { name: "Ulldeter cota alta", status: "available" },
      ],
    },
  },
];
