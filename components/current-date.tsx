export default function CurrentDate() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return <p className="text-sm text-slate-300">{today}</p>;
}
