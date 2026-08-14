import React, { useState } from "react";
import "./PitchMap.css";

const GROUND_IMAGE = `https://stcf-prod.zee5.com/prod/pwa/images/ground.png`;

type FormationValidation = {
  isValid: boolean;
  error: string;
};

const PLAYER_NAMES = Array.from({ length: 11 }, (_, i) => `Player ${i + 1}`);

const validateFormation = (formationString: string): FormationValidation => {
  const trimmed = formationString.trim();

  if (!trimmed) {
    return { isValid: false, error: "Formation is required." };
  }

  if (!/^\d+(?:-\d+)*$/.test(trimmed)) {
    return {
      isValid: false,
      error: "Use numbers separated by hyphens, e.g. 4-4-2.",
    };
  }

  const numbers = trimmed.split("-").map(Number);
  if (numbers.some((value) => value <= 0)) {
    return {
      isValid: false,
      error: "Each row must contain at least 1 player.",
    };
  }

  const outfieldCount = numbers.reduce((total, value) => total + value, 0);
  if (outfieldCount !== 10) {
    return {
      isValid: false,
      error: "Formation must add up to 10 outfield players.",
    };
  }

  return { isValid: true, error: "" };
};

type FormationInputsProps = {
  formationA: string;
  setFormationA: React.Dispatch<React.SetStateAction<string>>;
  validationA: FormationValidation;
  formationB: string;
  setFormationB: React.Dispatch<React.SetStateAction<string>>;
  validationB: FormationValidation;
};

function FormationInputs({
  formationA,
  setFormationA,
  validationA,
  formationB,
  setFormationB,
  validationB,
}: FormationInputsProps) {
  return (
    <div className="formation-inputs">
      <div className="formation-field">
        <label htmlFor="team-a-formation">Team A formation</label>
        <input
          id="team-a-formation"
          type="text"
          value={formationA}
          onChange={(event) => setFormationA(event.target.value)}
          placeholder="4-4-2"
          aria-invalid={!validationA.isValid}
        />
        <p className={`validation-message ${validationA.isValid ? "valid" : "invalid"}`}>
          {validationA.isValid ? "Valid formation" : validationA.error}
        </p>
      </div>

      <div className="formation-field">
        <label htmlFor="team-b-formation">Team B formation</label>
        <input
          id="team-b-formation"
          type="text"
          value={formationB}
          onChange={(event) => setFormationB(event.target.value)}
          placeholder="4-3-3"
          aria-invalid={!validationB.isValid}
        />
        <p className={`validation-message ${validationB.isValid ? "valid" : "invalid"}`}>
          {validationB.isValid ? "Valid formation" : validationB.error}
        </p>
      </div>
    </div>
  );
}

export function PitchMap({isPreview = false}: {isPreview?: boolean}) {
  const [formationA, setFormationA] = useState<string>("4-4-2");
  const [formationB, setFormationB] = useState<string>("4-3-3");

  const mergeFormationAndPlayerNames = (
    formationString: string,
    players: string[],
  ) => {
    const formation = formationString.split("-");
    const pitchMap: Array<string[]> = [];
    let playerNumber = 0;

    formation.forEach((playersInRow) => {
      const row = Array(Number(playersInRow)).fill("");
      pitchMap.push(
        row.map(() => {
          const prevNum = playerNumber;
          playerNumber += 1;
          return players[prevNum];
        }),
      );
    });

    return pitchMap;
  };
  const validationA = validateFormation(formationA);
  const validationB = validateFormation(formationB);

  const teamA = validationA.isValid
    ? mergeFormationAndPlayerNames(`1-${formationA.trim()}`, PLAYER_NAMES)
    : mergeFormationAndPlayerNames("1-4-4-2", PLAYER_NAMES);

  const teamB = validationB.isValid
    ? mergeFormationAndPlayerNames(`1-${formationB.trim()}`, PLAYER_NAMES)
    : mergeFormationAndPlayerNames("1-4-3-3", PLAYER_NAMES);

  if (Array.isArray(teamA) && Array.isArray(teamB)) {
    return (
      <div className="pitch-map-container">
        {!isPreview && <FormationInputs
          formationA={formationA}
          setFormationA={setFormationA}
          validationA={validationA}
          formationB={formationB}
          setFormationB={setFormationB}
          validationB={validationB}
        />}
        <div
          className="pitch"
          style={{
            backgroundImage: `url(${GROUND_IMAGE})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "contain",
            backgroundPosition: "center",
          }}
        >
          <>
            <div className="team" style={{ marginTop: "12px" }}>
              {teamA.map((row, id) => (
                <div key={id} className="row">
                  {row?.map((player, _id) => (
                    <div key={`${_id},${id}`} className="player-node">
                      <div className="player-name">
                        <div>{player}</div>
                      </div>
                      <div className="playerCircle"></div>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="team" style={{ marginBottom: "12px" }}>
              {teamB.reverse().map((row, id) => (
                <div key={id} className="row">
                  {row?.map((player, _id) => (
                    <div key={`${_id},${id}`} className="player-node">
                      <div className="player-name">
                        <div>{player}</div>
                      </div>
                      <div className="playerCircle"></div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </>
        </div>
      </div>
    );
  }

  return <div />;
}

export function PitchMapPreview() {
  return <main>
    <PitchMap isPreview={true} />
  </main>;
}
