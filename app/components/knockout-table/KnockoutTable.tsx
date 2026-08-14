import { useMemo, useState } from "react";
import "./styles.css";

const N = 8;
const CELL_WIDTH = 50;
const CELL_GAP = 4;
const TEAM_OPTIONS = [2, 4, 8, 16, 32];

export default function App() {
  const [team, setTeam] = useState(N);
  const rounds = useMemo(() => {
    let i = 0;
    const roundsArray: number[] = [];
    while (Math.pow(2, i) <= team) {
      roundsArray.push(team / Math.pow(2, i));
      i++;
    }
    return roundsArray;
  }, [team]);

  return (
    <main style={{ display: "flex", justifyContent: "space-between" }}>
      <div className="App">
        {rounds.map((teams, colIdx) => (
          <div key={colIdx} className="teams">
            {Array(teams)
              .fill(0)
              .map((team, rowIdx) => (
                <div key={rowIdx} className="cell">
                  <span className="cell-label">Team Name</span>
                  {rowIdx % 2 === 0 && colIdx !== rounds.length - 1 && (
                    <div
                      style={{
                        height: Math.pow(2, colIdx) * (CELL_WIDTH + CELL_GAP),
                      }}
                      className="right-connector"
                    ></div>
                  )}
                  {colIdx !== 0 && (
                    <div
                      style={{
                        height: Math.pow(2, colIdx) * (CELL_WIDTH + CELL_GAP),
                      }}
                      className="left-connector"
                    ></div>
                  )}
                </div>
              ))}
          </div>
        ))}
      </div>
      <section className="team-controls">
        <p className="team-controls-title">Teams</p>
        <div className="team-controls-buttons">
          {TEAM_OPTIONS.map((size) => (
            <button
              key={size}
              type="button"
              className={`team-btn ${team === size ? "active" : ""}`}
              onClick={() => setTeam(size)}
            >
              {size}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
