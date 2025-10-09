Rails.application.routes.draw do
  root "weather#show"

  get "weather/show", to: "weather#show"
  get "weather", to: "weather#api"

  namespace :api do
    get "weather", to: "weather#index"
    get "locations/autocomplete", to: "location#autocomplete"
    get "autocomplete", to: "location_autocomplete#index"

  end
end