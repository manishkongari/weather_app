class CacheService
  CACHE_EXPIRY = 30.minutes

  def initialize(redis = Redis.new(url: ENV['REDIS_URL']))
    @redis = redis
  end

  def fetch(key)
    cached_data = @redis.get(key)
    return JSON.parse(cached_data) if cached_data

    nil
  end

  def store(key, data)
    @redis.set(key, data.to_json, ex: CACHE_EXPIRY.to_i)
  end

  def exists?(key)
    @redis.exists?(key)
  end

  def ttl(key)
    @redis.ttl(key)
  end
end