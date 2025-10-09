# Weather Forecast App

## Overview

This is a Rails 7 + React Progressive Web App that fetches weather data from [WeatherAPI.com](https://www.weatherapi.com/), caches results in Redis for 30 minutes, and displays the current weather along with a forecast. It includes autocomplete functionality using the OpenCage Geocoding API.

The app demonstrates:

- Backend API orchestration
- Caching strategies
- Frontend integration using React
- Clean architecture with service objects
- Autocomplete location suggestions

![Screenshot](doc_assets/screenshot.png)

## Features Coverage

| Feature                                 | Status |
| --------------------------------------- | ------ |
| Accept address/city input               | ✓      |
| Autocomplete city suggestions           | ✓      |
| Geocode address to coordinates          | ✓      |
| Retrieve weather data from WeatherAPI   | ✓      |
| Show current weather & forecast         | ✓      |
| Cache results in Redis (30 mins TTL)    | ✓      |
| Show cache indicator (`from_cache`)     | ✓      |
| Frontend built with React components    | ✓      |
| Service-based backend architecture      | ✓      |
| Unit tests with RSpec                   | ✓      |
| Detailed README & documentation         | ✓      |
| Error handling & loading states         | ✓      |
| Debounced API requests for autocomplete | ✓      |

## Requirements

- Ruby 3.x
- Rails 7.x
- Node.js / Yarn
- Redis
- WeatherAPI key (obtain from [WeatherAPI.com](https://www.weatherapi.com/))
- OpenCage Geocoding API key (for autocomplete, obtain from [OpenCage](https://opencagedata.com/))

## Setup

1. **Clone the repository**:

   ```bash
   git clone https://github.com/manishkongari/weather-forecast-app.git
   cd weather-forecast-app
   ```

2. **Install Ruby dependencies**:

   ```bash
   bundle install
   ```

3. **Install Node/Yarn dependencies**:

   ```bash
   yarn install
   ```

4. **Set up environment variables**:
   Copy the example environment file and add your API keys:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and set:

   ```
   WEATHER_API_KEY=your_weatherapi_key
   GEOCODING_API_KEY=your_opencage_key
   REDIS_URL=redis://localhost:6379/1
   ```

5. **Start the application**:
   ```bash
   bin/dev
   ```

## Architecture

### Diagram

```
[React Frontend]
      |
      v
[WeatherController / Api::WeatherController / Api::LocationAutocompleteController]
      |
      v
[WeatherService] <---> [CacheService]
      |
      v
[WeatherApiService] --> WeatherAPI.com
[GeocodingService] --> OpenCage Geocoding API
```

### File Structure

```
app/
  controllers/
    weather_controller.rb
    api/weather_controller.rb
    api/location_autocomplete_controller.rb
  services/
    weather_service.rb
    weather_api_service.rb
    geocoding_service.rb
    cache_service.rb
  javascript/
    application.jsx
    components/
      App.jsx
      ErrorToast.jsx
      Weather.jsx
      Spinner.jsx
      ErrorToast.jsx
      Header.jsx
  views/
    weather/show.html.erb
spec/
  controllers/
  requests/
  services/
```

## Services

- **WeatherApiService**

  - Location: `app/services/weather_api_service.rb`
  - Responsibility: Fetches weather data from WeatherAPI.com.

- **WeatherService**

  - Location: `app/services/weather_service.rb`
  - Responsibility: Orchestrates API calls and caching, determines cache keys (by coordinates or city), and stores/retrieves from Redis.

- **CacheService**

  - Location: `app/services/cache_service.rb`
  - Responsibility: Manages caching in Redis with a TTL of 30 minutes.

- **GeocodingService**
  - Location: `app/services/geocoding_service.rb`
  - Responsibility: Converts a city/address string into latitude/longitude coordinates using the OpenCage Geocoding API.

## API Endpoints

- **GET /weather**  
  Fetches weather data by city name.  
  Example: `GET /weather?city=Hyderabad`  
  Response:

  ```json
  {
    "location": { ... },
    "current": { ... },
    "forecast": { ... },
    "from_cache": true,
    "ttl": 900
  }
  ```

- **GET /api/autocomplete**  
  Provides city suggestions for autocomplete.  
  Example: `GET /api/autocomplete?query=Hyd`  
  Response:
  ```json
  {
    "suggestions": ["Hyderabad", "Hydra", "Hydesville"]
  }
  ```

## Frontend

React components are located in `app/javascript/components/`.

### Main Components

- **App.jsx**: Main container with input form, suggestions dropdown, and weather display.
- **Weather.jsx**: Displays weather results.
- **Spinner.jsx**: Shows a loading spinner.
- **ErrorToast.jsx**: Displays errors.
- **Header.jsx**: App header.

### Autocomplete Flow

1. User types in the city input.
2. Frontend sends a query to `/api/autocomplete`.
3. Backend calls `GeocodingService` to fetch suggestions.
4. Suggestions are displayed in a dropdown.

## Caching Strategy

- **Cache Key**: `weather:coords:<lat>:<lon>`
- **TTL**: 1800 seconds (30 minutes)
- **Details**: Redis stores weather responses keyed by coordinates for efficient reuse. Cache hits are indicated by `from_cache: true` in the API response.

## Tests

The project uses RSpec for testing.

Run all tests:

```bash
bundle exec rspec
```

Mocks for external APIs use WebMock:

```ruby
stub_request(:get, %r{api.weatherapi.com/}).
  to_return(status: 200, body: File.read("spec/fixtures/weather.json"))
```

## Development Notes

- Cached data is stored in Redis with a TTL of 30 minutes.
- Autocomplete uses the OpenCage Geocoding API with debouncing for efficiency.
- Errors are handled gracefully with toasts.
- Cache hits are indicated via `from_cache: true` in the API response.
