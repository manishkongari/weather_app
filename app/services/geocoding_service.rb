# app/services/geocoding_service.rb
class GeocodingService
  include HTTParty
  base_uri 'https://api.opencagedata.com/geocode/v1'

  def initialize(api_key = ENV['GEOCODING_API_KEY'])
    @api_key = api_key
  end
 
  def autocomplete_city(query)
    response = self.class.get(
      "/json",
      query: {
        q: query,
        key: @api_key,
        limit: 5
      }
    )

    if response.code == 200 && response['results']
      # Filter results to return only cities
      response['results'].map do |r|
        components = r['components']
        if components['city'] || components['town'] || components['village']
          components['city'] || components['town'] || components['village']
        else
          nil
        end
      end.compact.uniq
    else
      []
    end
  end

  def geocode(address)
    response = self.class.get(
      '/json',
      query: {
        q: address,
        key: @api_key,
        limit: 1
      }
    )

    puts "DEBUG: URL => #{response.request.last_uri}"

    if response.code == 200 && response['results'] && response['results'].any?
      result = response['results'].first
      {
        latitude: result['geometry']['lat'],
        longitude: result['geometry']['lng'],
        formatted: result['formatted'],
        components: result['components']
      }
    else
      raise "Geocoding failed: #{response['status']['message'] rescue response}"
    end
  end
end