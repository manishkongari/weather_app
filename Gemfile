source "https://rubygems.org"

gem "rails", "~> 7.2.2", ">= 7.2.2.2"
gem "sprockets-rails"
gem "pg", "~> 1.1"
gem "puma", ">= 5.0"
gem "importmap-rails"
gem "turbo-rails"
gem "stimulus-rails"
gem "jbuilder"

gem "dotenv-rails", groups: [:development, :test]

gem "redis", "~> 5.0"               # Redis caching
gem "redis-rails"                   # Integrates Redis cache into Rails

gem "httparty"                      # API requests
gem "faraday"                       # Flexible HTTP client

gem "bcrypt", "~> 3.1.18"           # Authentication

gem "tzinfo-data", platforms: %i[ mswin mswin64 mingw x64_mingw ]
gem "bootsnap", require: false

group :development, :test do
  gem "debug", platforms: %i[ mri mswin mswin64 mingw x64_mingw ], require: "debug/prelude"
  gem "brakeman", require: false
  gem "rubocop-rails-omakase", require: false

  gem "rspec-rails"                  # Testing
  gem "factory_bot_rails"            # Test factories
  gem "faker"                        # Fake test data
  gem "database_cleaner-active_record"
end

group :development do
  gem "web-console"
  gem "error_highlight", ">= 0.4.0", platforms: [:ruby]
end

group :test do
  gem 'webmock'
  gem "capybara"
  gem "selenium-webdriver"
end
gem "jsbundling-rails", "~> 1.3"
