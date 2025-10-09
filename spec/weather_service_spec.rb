require "rails_helper"

RSpec.describe WeatherService do
  let(:cache_service) { instance_double(CacheService) }
  let(:weather_api_service) { instance_double(WeatherApiService) }
  let(:service) { described_class.new(weather_api_service, cache_service) }

  describe "#get_weather" do
    let(:city_name) { "Hyderabad" }

    it "returns cached data if present" do
      cached_data = { "temp" => 30 }

      allow(weather_api_service).to receive(:forecast).with(city_name, 5).and_return(
        instance_double(HTTParty::Response, success?: true, parsed_response: {
          "location" => { "name" => city_name },
          "current" => { "temp_c" => 30 },
          "forecast" => { "forecastday" => [] }
        })
      )

      allow(cache_service).to receive(:exists?).and_return(true)
      allow(cache_service).to receive(:fetch).and_return(cached_data)
      allow(cache_service).to receive(:ttl).and_return(1800)

      response = service.get_weather(city_name)

      expect(response[:data]).to eq(cached_data)
      expect(response[:from_cache]).to eq(true)
      expect(response[:ttl]).to eq(1800)
    end

    it "fetches from API and stores when not cached" do
      api_response = instance_double(HTTParty::Response,
        success?: true,
        parsed_response: {
          "location" => { "name" => city_name, "zip" => "500001", "lat" => 17.385, "lon" => 78.4867 },
          "current" => { "temp_c" => 30 },
          "forecast" => { "forecastday" => [] }
        }
      )

      allow(cache_service).to receive(:exists?).and_return(false)
      allow(weather_api_service).to receive(:forecast).with(city_name, 5).and_return(api_response)
      allow(cache_service).to receive(:store)
      allow(cache_service).to receive(:ttl).and_return(1800)

      response = service.get_weather(city_name)

      expect(response[:data]["location"]["name"]).to eq(city_name)
      expect(response[:from_cache]).to eq(false)
      expect(response[:ttl]).to eq(1800)
    end
  end
end