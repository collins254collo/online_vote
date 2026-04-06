import React from "react";
import CandidateCard from "./CandidateCard";
import "./VotePage.css";

function VotePage({ schools, vote, hasVoted }) {
  const school = "Science";
  const candidates = schools[school];

  const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);

  return (
    <div className="container-votepage">
      <h2>School of {school} Elections</h2>
      <div className="container-grid">
      {candidates.map((candidate) => {
        const percentage =
          totalVotes === 0 ? 0 : (candidate.votes / totalVotes) * 100;

        return (
          <CandidateCard
            key={candidate.id}
            candidate={candidate}
            percentage={percentage}
            vote={() => vote(school,candidate.id)}
            hasVoted={hasVoted}
          />
        );
      })}
      </div>
    </div>
  );
}

export default VotePage;
