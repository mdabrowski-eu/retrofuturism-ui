import {
  Badge,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@michal.dabrowski/retrofuturism-ui";

const CREW = [
  { name: "R. Hale", role: "Commander", heartRate: 64, status: "Awake" },
  { name: "T. Osei", role: "Engineer", heartRate: 71, status: "Awake" },
  { name: "M. Varga", role: "Science", heartRate: 12, status: "Cryo" },
];

export default function TableExample() {
  return (
    <Table>
      <TableCaption>Crew manifest // 3 records</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Role</TableHead>
          <TableHead numeric>Heart rate</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {CREW.map((member) => (
          <TableRow key={member.name}>
            <TableCell>{member.name}</TableCell>
            <TableCell className="uppercase">{member.role}</TableCell>
            <TableCell numeric>{member.heartRate} bpm</TableCell>
            <TableCell>
              <Badge variant={member.status === "Cryo" ? "muted" : "outline"}>{member.status}</Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
