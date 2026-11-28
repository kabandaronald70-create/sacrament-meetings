"use client";

import { useEffect, useState } from "react";

export default function CurrentDate() {
  const [today, setToday] = useState<string>("");

  useEffect(() => {
    const updateDate = () => {
      const formattedDate = new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });

      setToday(formattedDate);
    };

    updateDate();
  }, []);

  return <p className="text-sm text-slate-300">{today || "\u00A0"}</p>;
}
