import React from "react";

const PrintReport = React.forwardRef(({ schoolsData }, ref) => {

if(!schoolsData) {
    return <div ref ={ref}> Loading Data...</div>
  }

  const schoolNames = Object.keys(schoolsData);

  


  return (
    <div ref={ref} style={{ padding: "40px", fontFamily: "Arial" }}>
      <div>
        <h1 style={{ textAlign: "center", marginBottom: "40px" }}>
          Voting Report
        </h1>
      </div>

      {schoolNames.map((schoolName) => {
        const candidates = schoolsData[schoolName];
        const schoolWinner = [...candidates].sort(
          (a, b) => b.votes - a.votes,
        )[0];

        return (
          <div
            key={schoolName}
            style={{ marginBottom: "50px", pageBreakInside: "avoid" }}
          >
            <h2 style={{ color: "#333" }}> School of {schoolName}</h2>

            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                marginTop: "20px",
              }}
            >
              <thead>
                <tr
                  style={{ borderBottom: "2px solid balck", textAlign: "left" }}
                >
                  <th style={{ padding: "10px" }}>Candidate</th>
                  <th style={{ padding: "10px" }}>Party</th>
                  <th style={{ padding: "10px", textAlign: "right" }}>Votes</th>
                </tr>
              </thead>
              <tbody>
                {candidates.map((person) => (
                  <tr
                    key={person.id}
                    style={{ borderBottom: "1px solid #ddd" }}
                  >
                    <td style={{ padding: "10px" }}>{person.name}</td>
                    <td style={{ padding: "10px" }}>{person.party}</td>
                    <td style={{ padding: "10px", textAlign: "right" }}>
                      {person.votes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div
              style={{
                marginTop: "20px",
                padding: "15px",
                border: "2px solid #333",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontWeight: "bold" }}>
                Winner: {schoolWinner.name}
              </span>
              <span>
                {" "}
                <strong> Total Votes: {schoolWinner.votes}</strong>
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
});

export default PrintReport;
