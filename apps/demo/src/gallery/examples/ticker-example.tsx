import { Ticker } from "@michal.dabrowski/retrofuturism-ui";

const HEADLINES = [
  "Kestrel-7 enters stable orbit",
  "Solar wind 412 km/s",
  "Docking bay 3 cleared for arrival",
  <span key="alert" className="text-crt-warning">Meteor shower expected 04:00</span>,
];

export default function TickerExample() {
  return <Ticker label="Mission news" items={HEADLINES} />;
}
