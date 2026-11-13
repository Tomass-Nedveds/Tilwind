import { fetchWeather } from "../api.ts";
import { useFetch } from "../hooks/useFetch.ts";
import { describeWeatherCode } from "../weather.ts";
import StatCard from "./StatCard.tsx";

interface WeatherCardProps {
  index: string;
}

function WeatherCard({ index }: WeatherCardProps) {
  const { state: weather } = useFetch(fetchWeather);

  switch (weather.status) {
    case "loading":
      return <StatCard index={index} label="Rīga now" value="…" note="Loading weather…" accent="yellow" />;
    case "error":
      return (
        <StatCard
          index={index}
          label="Rīga now"
          value="–"
          note="Weather unavailable"
          tone="danger"
          accent="yellow"
        />
      );
    case "success":
      return (
        <StatCard
          index={index}
          label="Rīga now"
          value={`${Math.round(weather.data.temperature)}°C`}
          note={`${describeWeatherCode(weather.data.weatherCode)} · wind ${Math.round(weather.data.windSpeed)} km/h`}
          accent="yellow"
        />
      );
    default: {
      const check: never = weather;
      return check;
    }
  }
}

export default WeatherCard;
