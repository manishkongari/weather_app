# Weather Forecast App

## Overview
This is a Rails 7 + React Progressive Web App that fetches weather data from [WeatherAPI.com](https://www.weatherapi.com/), caches results in Redis for 30 minutes, and displays the current weather along with a forecast. It also provides an autocomplete feature for cities using the [OpenCage Geocoding API](https://opencagedata.com/). 

It demonstrates:
- Backend API orchestration
- Caching strategies
- Autocomplete service integration
- Frontend integration using React
- Clean architecture with service objects

## Requirements
- Ruby 3.x
- Rails 7.x
- Node.js / Yarn
- Redis
- WeatherAPI key (obtain from [WeatherAPI.com](https://www.weatherapi.com/))
- Geocoding API key (obtain from [OpenCage Geocoding API](https://opencagedata.com/))

## Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/weather-forecast-app.git
   cd weather-forecast-app
   ```

2. Install Ruby dependencies:
   ```bash
   bundle install
   ```

3. Install Node/Yarn dependencies:
   ```bash
   yarn install
   ```

4. Copy the example environment file and set credentials:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and set:
   ```
   WEATHER_API_KEY=your_api_key
   GEOCODING_API_KEY=your_api_key
   REDIS_URL=redis://localhost:6379/0
   ```

5. Start the application:
   ```bash
   bin/dev
   ```

## Architecture

### Architecture Diagram
```
[React Frontend]
      |
      v
[WeatherController / Api::WeatherController / Api::LocationAutocompleteController]
      |
      v
[WeatherService / GeocodingService] <---> [CacheService]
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
      WeatherForm.jsx
      WeatherDisplay.jsx
      Spinner.jsx
      ErrorToast.jsx
      Header.jsx
  views/
    weather/show.html.erb
spec/
  controllers/
  requests/
  services/
  views/
```

### Responsibilities
| File/Component                     | Responsibility                                                                 |
|------------------------------------|-------------------------------------------------------------------------------|
| **Controllers**                    | Handle HTTP requests, coordinate with services, return JSON or render frontend |
| `WeatherController`                | Serves the React frontend and `/weather` endpoint                             |
| `Api::WeatherController`           | Handles `/api/weather` API endpoint                                           |
| `Api::LocationAutocompleteController` | Handles `/api/autocomplete` endpoint for city suggestions                   |
| **Services**                       | Manage core business logic                                                    |
| `WeatherService`                   | Coordinates API calls and caching                                             |
| `WeatherApiService`                | Fetches weather data from WeatherAPI.com                                      |
| `GeocodingService`                 | Fetches city suggestions using OpenCage Geocoding API                         |
| `CacheService`                     | Interfaces with Redis to store/retrieve cached data                           |
| **JavaScript Components**          | Render the frontend and manage UI logic                                       |
| **Views**                          | Embed React frontend                                                          |

### Routing
Defined in `config/routes.rb`:
| Route               | Controller#Action                       |
|---------------------|----------------------------------------|
| `/weather`          | `WeatherController#show`               |
| `/api/weather`      | `Api::WeatherController#index`         |
| `/api/autocomplete` | `Api::LocationAutocompleteController#index` |

## Services

### GeocodingService
- **Location**: `app/services/geocoding_service.rb`
- **Responsibilities**:
  - Connects to [OpenCage Geocoding API](https://opencagedata.com/) using HTTParty.
  - Returns only city names for autocomplete queries.
  - Limits suggestions for performance.

### WeatherApiService
- **Location**: `app/services/weather_api_service.rb`
- **Responsibilities**:
  - Connects to [WeatherAPI.com](https://www.weatherapi.com/) using HTTParty.
  - Fetches forecast data for a given city.

### WeatherService
- **Location**: `app/services/weather_service.rb`
- **Responsibilities**:
  - Orchestrates calls to `WeatherApiService` and `CacheService`.
  - Determines cache keys (ZIP → coordinates → city name).
  - Retrieves and stores weather data in Redis.

### CacheService
- **Location**: `app/services/cache_service.rb`
- **Responsibilities**:
  - Interfaces with Redis.
  - Stores data with a TTL of 30 minutes.
  - Retrieves cached data.

## Caching
- **Cache Key Priority**:
  1. ZIP code: `weather:zip:<zip>`
  2. Coordinates: `weather:coords:<lat>:<lon>`
  3. City name: `weather:city:<city_name>`
- **TTL**: 1800 seconds (30 minutes)

## Frontend
Built with React, located in `app/javascript/components/`.

### Components
- **App.jsx**: Main UI container, integrates autocomplete and weather display.
- **WeatherForm.jsx**: Input form for entering city names with autocomplete support.
- **WeatherDisplay.jsx**: Displays current weather and forecast.
- **Spinner.jsx**: Loading spinner.
- **ErrorToast.jsx**: Displays error messages.
- **Header.jsx**: Application header.

### Autocomplete Feature
- Calls `/api/autocomplete?query=<partial-city-name>` to fetch city suggestions.
- Filters to return only cities.
- Integrated in `App.jsx` to display suggestions dynamically as the user types.

## API Endpoints

### GET /api/autocomplete
Fetches city suggestions for autocomplete.
- **Example**:
  ```bash
  GET /api/autocomplete?query=Hyd
  ```
- **Response**:
  ```json
  {
    "suggestions": [
      "Hyderabad",
      "Hydaburg",
      "Hydetown"
    ]
  }
  ```

### GET /api/weather
Fetches weather data for a specified city.
- **Example**:
  ```bash
  GET /api/weather?city=Hyderabad
  ```
- **Response**:
  ```json
  {
    "location": {
      "name": "Hyderabad",
      "region": "Telangana",
      "country": "India",
      "lat": 17.385,
      "lon": 78.4867
    },
    "current": {
      "temp_c": 30,
      "condition": {
        "text": "Sunny",
        "icon": "//cdn.weatherapi.com/weather/64x64/day/113.png"
      }
    },
    "forecast": {
      "forecastday": []
    },
    "from_cache": false,
    "ttl": 1800
  }
  ```

### GET /weather
Serves the React frontend and weather data for a specified city.
- **Example**:
  ```bash
  GET /weather?city=Hyderabad
  ```
- **Response**: Renders the React frontend with weather data embedded.

## Tests
This project uses RSpec for testing.

Run all tests:
```bash
bundle exec rspec
```

### Test Types
- **Controller/Request specs**: `/spec/requests/`
- **Service specs**: `/spec/services/`
- **View specs**: `/spec/views/`

### Mocking External APIs
We use WebMock to prevent real HTTP requests during tests. Example:
```ruby
stub_request(:get, %r{api.weatherapi.com/}).
  to_return(status: 200, body: File.read("spec/fixtures/weather.json"))
```

## Development Notes
- All cached data is stored in Redis with a 30-minute TTL.
- If cached data is available, the API returns it with a `from_cache: true` flag and the remaining TTL.
- If no cache is found, the app fetches fresh data from [WeatherAPI.com](https://www.weatherapi.com/).
- Autocomplete queries hit the `GeocodingService` and return only city names.
- The React frontend uses the autocomplete API to display suggestions dynamically as the user types.
