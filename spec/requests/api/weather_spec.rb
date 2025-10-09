require 'rails_helper'

RSpec.describe "Api::Weather", type: :request do
  describe "GET /api/weather" do
    let(:city) { "Hyderabad" }

    before do
      stub_request(:get, /api.weatherapi.com/).to_return(
        status: 200,
        body: {
          location: { name: city, zip: "500001", lat: 17.385, lon: 78.4867 },
          current: { temp_c: 30 },
          forecast: { forecastday: [] }
        }.to_json,
        headers: { 'Content-Type' => 'application/json' }
      )
    end

    it "returns http success" do
      get "/api/weather", params: { city: city }
      expect(response).to have_http_status(:success)
      expect(JSON.parse(response.body)["location"]["name"]).to eq(city)
    end

    it "returns error if city is missing" do
      get "/api/weather"
      expect(response).to have_http_status(:bad_request)
      expect(JSON.parse(response.body)["error"]).to eq("City is required")
    end
  end
end