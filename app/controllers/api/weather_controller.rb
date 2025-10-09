module Api
  class WeatherController < ApplicationController
    # API endpoint: GET /api/weather
    # Expects: city parameter in query string
    # Example: GET /api/weather?city=Hyderabad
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
    def index
      city = params[:city]

      # Validate presence of required parameter
      if city.blank?
        render json: { error: "City is required" }, status: :bad_request
        return
      end

      # Initialize the service to fetch weather data
      service = WeatherService.new

      # Fetch weather data for the given city
      result = service.get_weather(city)

      # Render JSON response with the weather details
      render json: {
        location: result[:data]["location"],
        current: result[:data]["current"],
        forecast: result[:data]["forecast"],
        from_cache: result[:from_cache],
        ttl: result[:ttl]
      }
    rescue StandardError => e
      # Catch unexpected errors and return an error response
      render json: { error: e.message }, status: :internal_server_error
    end
  end
end