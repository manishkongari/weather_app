class WeatherService
  def initialize(weather_api_service = WeatherApiService.new, cache_service = CacheService.new)
    @weather_api_service = weather_api_service
    @cache_service = cache_service
  end

    def get_weather(city_name)
        # get raw API response first (if you need postal for cache key)
        # app/services/weather_service.rb (excerpt)
        response = @weather_api_service.forecast(city_name, 5)
        raise "API error" unless response.success?
        data = response.parsed_response

        location = data["location"] || {}
        postal = location["zip"] || location["postal"] || nil
        lat = location["lat"]
        lon = location["lon"]

        cache_key =
        if postal && !postal.to_s.strip.empty?
            "weather:zip:#{postal}"
        elsif lat && lon
            "weather:coords:#{lat.round(4)}:#{lon.round(4)}"
        else
            "weather:city:#{city_name.downcase.strip}"
        end

        if @cache_service.exists?(cache_key)
        cached = @cache_service.fetch(cache_key)
        return { data: cached, from_cache: true, ttl: @cache_service.ttl(cache_key) }
        end

        @cache_service.store(cache_key, data)  # store uses 30 min TTL
        { data: data, from_cache: false, ttl: @cache_service.ttl(cache_key) }
    end
end