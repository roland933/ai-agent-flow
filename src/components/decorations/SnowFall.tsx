export function SnowFall() {
    return (
         <div className="snowfall" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, index) => (
          <span
            key={index}
            className="snowflake"
            style={{
              left: `${(index * 37) % 100}%`,
              animationDelay: `${(index * 0.83) % 15}s`,
              animationDuration: `${22 + ((index * 7) % 12)}s`,
              opacity: 0.25 + ((index * 13) % 50) / 100,
            }}
          />
        ))}
      </div>

    )
}