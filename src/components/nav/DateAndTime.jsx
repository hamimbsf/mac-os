import { useEffect, useState } from "react";

const DateAndTime = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const weekday = now.toLocaleString("en-US", { weekday: "short" });
  const month = now.toLocaleString("en-US", { month: "short" });
  const day = now.getDate();
  let hour = now.getHours();
  const ampm = hour >= 12 ? "PM" : "AM";
  hour = hour % 12 || 12;
  const minute = String(now.getMinutes()).padStart(2, "0");

  return <div>{`${weekday} ${day} ${month} ${hour}:${minute}${ampm}`}</div>;
};

export default DateAndTime;
