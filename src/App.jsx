import { useEffect, useState } from "react";

function formatTime(num) {
  return String(num).padStart(2, "0");
}

export default function App() {
  const target = new Date(new Date("01 January, 2026"));

  const [timeLeft, setTimeLeft] = useState(target - new Date());

  useEffect(
    function () {
      const timer = setInterval(() => {
        setTimeLeft(target - new Date());
      }, 1000);
      console.log(timeLeft);
      return () => clearInterval(timer);
    },

    []
  );

  const seconds = Math.floor((timeLeft / 1000) % 60);
  const minutes = Math.floor((timeLeft / 1000 / 60) % 60);
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  return (
    <>
      <div className="bg-[hsl(235,16%,14%)] flex justify-center items-center md:w-screen md:h-screen  flex-col  font-red-hat-text gap-10 py-10">
        <Title />
        <LaunchDate
          days={days}
          hours={hours}
          minutes={minutes}
          seconds={seconds}
        />
        <Socials />
      </div>
    </>
  );
}

function Title() {
  return (
    <div className="text-white text-2xl md:text-4xl font-bold text-center">
      <h1>COUNTDOWN TO 2026</h1>
    </div>
  );
}

function LaunchDate({ days, hours, minutes, seconds }) {
  // console.log(days);
  const dayString = "DAYS";
  const hourString = "HOURS";
  const minuteString = "MINUTES";
  const secondsString = "SECONDS";
  return (
    <div className="flex flex-col md:flex-row gap-2 md:gap-10">
      <Card days={days} text={dayString}>
        <p className="white text-[hsl(345,95%,68%)] text-[100px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ">
          {formatTime(days)}
        </p>
        <DesignLine>
          <p className="w-[145px] h-px bg-[hsl(236,21%,26%)]"></p>
          <p className="w-12 h-2.5 bg-[hsl(234,17%,12%)] rounded-2xl"></p>
        </DesignLine>
      </Card>
      <Card hours={hours} text={hourString}>
        <p className="white text-[hsl(345,95%,68%)] text-[100px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ">
          {formatTime(hours)}
        </p>
        <DesignLine>
          <p className="w-[145px] h-px bg-[hsl(236,21%,26%)]"></p>
          <p className="w-12 h-2.5 bg-[hsl(234,17%,12%)] rounded-2xl"></p>
        </DesignLine>
      </Card>
      <Card minutes={minutes} text={minuteString}>
        <p className="white text-[hsl(345,95%,68%)] text-[100px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ">
          {formatTime(minutes)}
        </p>
        <DesignLine>
          <p className="w-[145px] h-px bg-[hsl(236,21%,26%)]"></p>
          <p className="w-12 h-2.5 bg-[hsl(234,17%,12%)] rounded-2xl"></p>
        </DesignLine>
      </Card>
      <Card seconds={seconds} text={secondsString}>
        <p className="white text-[hsl(345,95%,68%)] text-[100px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ">
          {formatTime(seconds)}
        </p>
        <DesignLine>
          <p className="w-[145px] h-px bg-[hsl(236,21%,26%)]"></p>
          {/* <p className="w-12 h-2.5 bg-[hsl(234,17%,12%)] rounded-2xl"></p> */}
        </DesignLine>
      </Card>
    </div>
  );
}

function Card({ text, children }) {
  return (
    <>
      <div>
        <div className="flex flex-col gap-0.5 relative">
          <div className="w-[150px] h-[60px] bg-[hsl(236,21%,26%)] rounded-md "></div>
          <div className="w-[150px] h-[60px] bg-[hsl(236,21%,26%)] rounded-md "></div>
          {/* <p>08</p> */}
          {children}
        </div>
        <p className="text-center text-[hsl(237,18%,59%)] mt-5">{text}</p>
      </div>
    </>
  );
}

function DesignLine({ children }) {
  return (
    <div className="hidden md:flex justify-center items-center absolute top-1/2 left-0 -translate-y-1/2 z-199999999">
      {children}
    </div>
  );
}

function Socials() {
  return (
    <div className="socials">
      <a href="#">
        <img src="" alt="" />
      </a>
      <a href="#">
        <img src="" alt="" />
      </a>
      <a href="#">
        <img src="" alt="" />
      </a>
    </div>
  );
}
