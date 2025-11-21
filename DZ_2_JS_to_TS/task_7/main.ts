function Quarter(time: number): string {
  if (time >= 0 && time < 14) return "перша четверть";
  if (time >= 16 && time < 29) return "друга четверть";
  if (time >= 30 && time < 44) return "третя четверть";
  if (time >= 45 && time < 59) return "четверта четверть";
  return "час поза межами четвертей";
}

console.log(Quarter(32));
