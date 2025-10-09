class WeatherController < ApplicationController
  # API endpoint: GET /weather
  # Expects: city parameter in query string
  # Example: GET /weather?city=Hyderabad
  #
  # Returns:
  #   JSON object with weather data:
  #     - location: location details
  #     - current: current weather conditions
  #     - forecast: forecast data
  #     - from_cache: boolean indicating if data came from cache
  #     - ttl: time-to-live of cached data in seconds
  #
  # Error Handling:
  #   - Returns HTTP 400 if city parameter is missing
  #   - Returns HTTP 500 if any unexpected error occurs
  def api
    city_name = params[:city]

    # Validate presence of required parameter
    if city_name.blank?
      render json: { error: "City parameter missing" }, status: :bad_request
      return
    end

    begin
      # Initialize WeatherService to fetch weather data
      service = WeatherService.new

      # Fetch weather data for the given city
      result = service.get_weather(city_name)

      # Render JSON response with weather data
      render json: {
        location: result[:data]["location"],
        current: result[:data]["current"],
        forecast: result[:data]["forecast"],
        from_cache: result[:from_cache],
        ttl: result[:ttl]
      }
    rescue => e
      # Handle any unexpected errors gracefully
      render json: { error: e.message }, status: :internal_server_error
    end
  end

  # Renders the main React frontend page
  # Route: GET /weather/show
  def show
    # No server-side logic required — frontend is rendered via React
  end
end