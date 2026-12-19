"use client";

import { useState } from "react";
import { ArrowCounterClockwise } from "@phosphor-icons/react";

const capacity = 5;
const start = [
  { name: "Nadia", count: 3, available: true },
  { name: "Bima", count: 1, available: true },
  { name: "Dian", count: 0, available: false },
];

export default function AssignmentDemo() {
  const [agents, setAgents] = useState(start);
  const [result, setResult] = useState("");
  const next = agents
    .filter((agent) => agent.available && agent.count < capacity)
    .sort((a, b) => a.count - b.count)[0];

  function assign() {
    if (!next) return;
    setAgents(agents.map((agent) => agent === next ? { ...agent, count: agent.count + 1 } : agent));
    setResult(next.name + " received a ticket. ");
  }

  return (
    <div className="demo">
      <div className="demo-head"><strong>Sample queue</strong>
        <button onClick={() => { setAgents(start); setResult(""); }} className="text-link">
          <ArrowCounterClockwise aria-hidden="true" size={17} /> Reset
        </button>
      </div>
      <p>Switch an agent online or offline, then assign a ticket.</p>
      <div className="agents">
        {agents.map((agent) => (
          <div className="agent" key={agent.name}>
            <strong>{agent.name}</strong>
            <div className="count"><span className="meter"><span style={{width: (agent.count / capacity * 100) + "%"}}/></span>
              <span>{agent.count} / {capacity}<span className="visually-hidden"> open tickets</span></span>
            </div>
            <button type="button" className="online" role="switch" aria-label={agent.name + " online"} aria-checked={agent.available}
              onClick={() => {
                setAgents(agents.map((a) => a === agent ? { ...a, available: !a.available } : a));
                setResult("");
              }}>
              <span aria-hidden="true"></span>
              {agent.available ? "Online" : "Offline"}
            </button>
          </div>
        ))}
      </div>
      <div className="demo-footer">
        <button className="ts-button" onClick={assign} aria-disabled={!next}>Assign ticket</button>
        <p role="status">{result}{next ? next.name + " is next in line." : "No one is available. New tickets stay unassigned."}</p>
      </div>
    </div>
  );
}
