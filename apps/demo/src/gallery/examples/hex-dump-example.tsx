import { HexDump } from "@michal.dabrowski/retrofuturism-ui";
import { useEffect, useState } from "react";

const BOOT_SECTOR = Array.from(new TextEncoder().encode("KESTREL-7 FLIGHT COMPUTER\0\x01\x02 BOOT OK\n"));

export default function HexDumpExample() {
  const [memory, setMemory] = useState(BOOT_SECTOR);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setMemory((current) => current.map((byte, offset) => (offset >= 26 && offset < 29 ? Math.floor(Math.random() * 256) : byte)));
    }, 1500);
    return () => window.clearInterval(intervalId);
  }, []);

  return <HexDump label="Boot sector" data={memory} startAddress={0x7c00} highlightChanges />;
}
