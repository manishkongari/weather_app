require "rails_helper"

describe WeatherApiService do
  before do
    stub_request(:get, %r{api.weatherapi.com/})
      .to_return(
        status: 200,
        body: File.read("spec/fixtures/weather.json"),
        headers: { "Content-Type" => "application/json" }
      )
  end

  it "fetches weather data" do
    service = WeatherApiService.new
    result = service.forecast("Hyderabad", 5)

    expect(result["location"]["name"]).to eq("Hyderabad")
    expect(result["current"]["temp_c"]).to eq(30)
  end
end