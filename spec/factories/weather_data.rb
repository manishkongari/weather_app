FactoryBot.define do
  factory :weather_datum do
    address { "MyString" }
    zip_code { "MyString" }
    current_temperature { 1.5 }
    high_temperature { 1.5 }
    low_temperature { 1.5 }
    forecast_data { "" }
    cached_at { "2025-10-08 21:30:09" }
  end
end
