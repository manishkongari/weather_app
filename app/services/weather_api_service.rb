# app/services/weather_api_service.rb

class WeatherApiService
  include HTTParty
  base_uri 'http://api.weatherapi.com/v1'

  def initialize(api_key = ENV['WEATHER_API_KEY'])
    @api_key = api_key
    raise "Missing WEATHER_API_KEY" unless @api_key.present?
  end

  # Get current weather by city name
  def current_weather(city_name)
    fetch("/current.json", city_name)
  end

  # Get forecast (default 3 days)
  def forecast(city_name, days = 5)
    self.class.get(
      "/forecast.json",
      query: {
        key: @api_key,
        q: city_name,
        days: days,
        aqi: "no",
        alerts: "no"
      }
    )
  end

    # Get current weather + forecast in a single call
  def current_and_forecast(city_name, days = 5)
    response = self.class.get(
      "/forecast.json",
      query: {
        key: @api_key,
        q: city_name,
        days: days,
        aqi: "no",     # optional, air quality
        alerts: "no"   # optional, alerts
      }
    )

    puts "DEBUG: URL => #{response.request.last_uri}"
    response
  end

  private

  def fetch(endpoint, city_name, days = nil)
    query = {
      key: @api_key,
      q: city_name
    }
    query[:days] = days if days

    response = self.class.get(endpoint, query: query)

    puts "DEBUG: Request URL => #{response.request.last_uri}"

    unless response.success?
      raise "WeatherAPI request failed: #{response.code} #{response.message}"
    end

    JSON.parse(response.body)
  rescue JSON::ParserError => e
    raise "Invalid JSON response: #{e.message}"
  end
end