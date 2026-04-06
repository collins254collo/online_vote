const BASE_URL = "http://localhost:3001/api";

export async function login(admission_number, password) {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ admission_number, password }),
  });
  return res.json();
}


async function getPositions(token) {
  const res = await fetch(`${BASE_URL}/positions`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

async function submitVote(token, votes) {
  const res = await fetch(`${BASE_URL}/vote`, {
    method: "POST",
    headers: { 
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ votes }),
  });
  return res.json();
}
