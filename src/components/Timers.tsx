import { useTimersContext } from "../store/timers-context";
import Timer from "./Timer";

export default function Timers() {
  const { timers } = useTimersContext();

  return (
    <ul>
      {timers.map((t) => (
        <li key={t.name}>
          <Timer {...t} />
        </li>
      ))}
    </ul>
  );
}
