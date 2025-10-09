# app/controllers/api/location_autocomplete_controller.rb
module Api
  class LocationAutocompleteController < ApplicationController
    def index
      query = params[:query]
      if query.blank?
        render json: { suggestions: [] }
        return
      end

      geocoder = GeocodingService.new
      results = geocoder.autocomplete_city(query) # We'll add this method

      render json: { suggestions: results }
    rescue => e
      render json: { error: e.message }, status: :internal_server_error
    end
  end
end