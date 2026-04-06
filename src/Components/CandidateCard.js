import React from "react";
import "./CandidateCard.css";

function CandidateCard({ candidate, percentage, vote, hasVoted }) {
  return (
    <div className="candidate">
      <img src={candidate.image} alt={candidate.name} width="120px" height="120px" />
      <h3> Name:{candidate.name}</h3>
      <h4> Party: {candidate.party}</h4>

      <div className="progress">
        <div className="progress-bar" style={{ width: `${percentage}%` }}>
          {percentage.toFixed(1)}%
        </div>
      </div>
      <button disabled={hasVoted} onClick={() => vote(candidate.id)}>
        {" "}
        Vote{" "}
      </button>
    </div>
  );
}

export default CandidateCard;
