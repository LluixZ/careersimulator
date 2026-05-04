import { useEffect, useMemo, useState } from "react";
import { CareerResult, fetchNations, Position, simulateCareer } from "./api";

const positions: Position[] = ["Forward", "Midfielder", "Defender", "Goalkeeper"];
export default function App() {
  const [name, setName] = useState("Alex Morgan");
  const [position, setPosition] = useState<Position>("Forward");
  const [nationality, setNationality] = useState("United States");
  const [nationalities, setNationalities] = useState<string[]>([]);
  const [years, setYears] = useState(20);
  const [result, setResult] = useState<CareerResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nationsError, setNationsError] = useState<string | null>(null);
  const [showTitles, setShowTitles] = useState(false);

  const titleCount = useMemo(() => result?.player.titles.length ?? 0, [result]);
  const titleSummary = useMemo(() => {
    if (!result) {
      return [] as Array<{ name: string; count: number }>;
    }

    const counts = new Map<string, number>();
    for (const title of result.player.titles) {
      counts.set(title, (counts.get(title) ?? 0) + 1);
    }

    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [result]);

  useEffect(() => {
    let active = true;

    fetchNations()
      .then((data) => {
        if (!active) {
          return;
        }
        const sorted = [...data].map((nation) => nation.name).sort((a, b) => a.localeCompare(b));
        setNationalities(sorted);
        if (!sorted.includes(nationality)) {
          setNationality(sorted[0] ?? "United States");
        }
      })
      .catch((err) => {
        if (!active) {
          return;
        }
        setNationsError(err instanceof Error ? err.message : "Failed to load nations");
      });

    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const data = await simulateCareer({ name, position, maxYears: years, nationality });
      setResult(data);
      setShowTitles(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">Career Simulator</p>
          <h1>Simple career simulator.</h1>
          <p className="subtitle">
            Simulate transfers, leagues, titles, goals and so on. Project made in a day for fun.
          </p>
        </div>
        <div className="hero-card">
          <form onSubmit={handleSubmit} className="form">
            <label>
              Name
              <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Player name" />
            </label>
            <label>
              Position
              <select value={position} onChange={(event) => setPosition(event.target.value as Position)}>
                {positions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Nationality
              <select value={nationality} onChange={(event) => setNationality(event.target.value)}>
                {nationalities.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Max years
              <input
                type="number"
                min={1}
                max={24}
                value={years}
                onChange={(event) => setYears(Number(event.target.value))}
              />
            </label>
            <button type="submit" disabled={loading}>
              {loading ? "Simulating..." : "Simulate career"}
            </button>
            {error ? <p className="error">{error}</p> : null}
            {nationsError ? <p className="error">{nationsError}</p> : null}
          </form>
        </div>
      </header>

      {result ? (
        <section className="results">
          <div className="summary">
            <div>
              <h2>{result.player.name}</h2>
              <p className="muted">
                {result.yearsPlayed} seasons as a {result.player.position}
              </p>
              <p className="muted">Nationality: {result.player.nationality ?? "N/A"}</p>
            </div>
            <div className="stat-grid">
              <div>
                <span className="stat-label">Titles</span>
                <button
                  type="button"
                  className="stat-button"
                  onClick={() => setShowTitles((current) => !current)}
                  aria-expanded={showTitles}
                >
                  <span className="stat-value">{titleCount}</span>
                  <span className="stat-action">{showTitles ? "Hide" : "Show"}</span>
                </button>
              </div>
              <div>
                <span className="stat-label">Games</span>
                <span className="stat-value">{result.player.games}</span>
              </div>
              <div>
                <span className="stat-label">Goals</span>
                <span className="stat-value">{result.player.goals}</span>
              </div>
              <div>
                <span className="stat-label">Clubs</span>
                <span className="stat-value">{result.player.teams.length}</span>
              </div>
            </div>
          </div>

          {showTitles ? (
            <div className="panel">
              <h3>Titles won</h3>
              {titleSummary.length > 0 ? (
                <div className="tag-row">
                  {titleSummary.map((title) => (
                    <span key={title.name} className="tag">
                      {title.name}{title.count > 1 ? ` x${title.count}` : ""}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="muted">No titles yet.</p>
              )}
            </div>
          ) : null}

          <div className="panel">
            <h3>Clubs played for</h3>
            <div className="tag-row">
              {result.player.teams.map((team, index) => (
                <span key={`${team}-${index}`} className="tag">
                  {team}
                </span>
              ))}
            </div>
          </div>

          <div className="panel">
            <h3>Season log</h3>
            <div className="table">
              <div className="table-head">
                <span>Year</span>
                <span>Age</span>
                <span>Team</span>
                <span>League</span>
                <span>Finish</span>
                <span>Title</span>
              </div>
              {result.logs.map((log) => (
                <div className="table-row" key={`${log.year}-${log.team}`}>
                  <span>{log.year}</span>
                  <span>{log.age}</span>
                  <span>{log.team}</span>
                  <span>{log.league}</span>
                  <span>{log.league === "World Cup" ? "-" : log.position}</span>
                  <span>{log.titleWon ? "Yes" : "No"}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="empty">
          <p>Run the simulator to see a full season timeline.</p>
        </section>
      )}
    </div>
  );
}
