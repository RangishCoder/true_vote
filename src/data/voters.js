// Mock Voter Database
export const VOTERS = {
  "TN2024001": {
    id: "TN2024001",
    name: "Arjun Ramasamy",
    age: 34,
    constituency: "Salem Central",
    district: "Salem",
    pin: "1234",
    voted: false,
  },
  "TN2024002": {
    id: "TN2024002",
    name: "Meenakshi Sundaram",
    age: 28,
    constituency: "Salem West",
    district: "Salem",
    pin: "5678",
    voted: false,
  },
  "TN2024003": {
    id: "TN2024003",
    name: "Karthikeyan Pillai",
    age: 45,
    constituency: "Salem North",
    district: "Salem",
    pin: "0000",
    voted: true, // Already voted – to demo that flow
  },
  "TN2024004": {
    id: "TN2024004",
    name: "Priya Venkatesh",
    age: 31,
    constituency: "Salem South",
    district: "Salem",
    pin: "9999",
    voted: false,
  },
};

// In-memory voted set (simulates DB update)
export const votedSet = new Set(
  Object.values(VOTERS).filter(v => v.voted).map(v => v.id)
);

export function checkVoter(voterId) {
  const voter = VOTERS[voterId.toUpperCase()];
  if (!voter) return { valid: false };
  return {
    valid: true,
    voter: { ...voter, voted: votedSet.has(voter.id) },
  };
}

export function verifyPin(voterId, pin) {
  const voter = VOTERS[voterId.toUpperCase()];
  if (!voter) return false;
  return voter.pin === pin;
}

export function markVoted(voterId) {
  votedSet.add(voterId.toUpperCase());
}
