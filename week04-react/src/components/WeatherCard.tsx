import type { CurrentWeather, LoadState } from "../types.ts";
import { describeWeatherCode } from "../weather.ts";
import StatCard from "./StatCard.tsx";

interface WeatherCardProps {
  weather: LoadState<CurrentWeather>;
}

function WeatherCard({ weather }: WeatherCardProps) {
  switch (weather.status) {
    case "loading":
      return <StatCard index="04" label="Rīga now" value="…" note="Loading weather…" accent="yellow" />;
    case "error":
      return (
        <StatCard
          index="04"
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
          index="04"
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
