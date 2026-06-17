import { useEffect, useMemo, useState } from "react";

const POMODORO_TIME = 25 * 60; // 25分钟

export default function TimerPage() {
  const [seconds, setSeconds] = useState(POMODORO_TIME);
  const [running, setRunning] = useState(false);

  // 倒计时逻辑
  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setRunning(false);

          // 完成提醒
          try {
            const audio = new Audio(
              "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"
            );
            audio.play();
          } catch (err) {
            console.log(err);
          }

          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [running]);

  // 页面标题显示剩余时间
  useEffect(() => {
    const minutes = Math.floor(seconds / 60);
    const remainSeconds = seconds % 60;

    document.title = `${String(minutes).padStart(
      2,
      "0"
    )}:${String(remainSeconds).padStart(2, "0")} ⏱ 番茄钟`;

    return () => {
      document.title = "番茄钟";
    };
  }, [seconds]);

  const resetTimer = () => {
    setRunning(false);
    setSeconds(POMODORO_TIME);
  };

  const minutes = Math.floor(seconds / 60);
  const remainSeconds = seconds % 60;

  const radius = 70;
  const circumference = 2 * Math.PI * radius;

  const progress = useMemo(() => {
    return (
      ((POMODORO_TIME - seconds) / POMODORO_TIME) *
      circumference
    );
  }, [seconds, circumference]);

  const percent = useMemo(() => {
    return Math.round(
      ((POMODORO_TIME - seconds) / POMODORO_TIME) * 100
    );
  }, [seconds]);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "sans-serif",
        background: "#f8f9fa",
      }}
    >
      <h1 style={{ marginBottom: 20 }}>
        🍅 番茄钟
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: 20,
        }}
      >
        <svg width="220" height="220">
          {/* 背景圆 */}
          <circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke="#e0e0e0"
            strokeWidth="10"
          />

          {/* 进度圆 */}
          <circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke="#4caf50"
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - progress}
            strokeLinecap="round"
            transform="rotate(-90 110 110)"
            style={{
              transition: "stroke-dashoffset 1s linear",
            }}
          />

          {/* 时间 */}
          <text
            x="50%"
            y="48%"
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="30"
            fontWeight="bold"
          >
            {String(minutes).padStart(2, "0")}:
            {String(remainSeconds).padStart(2, "0")}
          </text>

          {/* 百分比 */}
          <text
            x="50%"
            y="62%"
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="16"
            fill="#666"
          >
            {percent}%
          </text>
        </svg>
      </div>

      <div
        style={{
          display: "flex",
          gap: 12,
        }}
      >
        <button
          onClick={() => setRunning((prev) => !prev)}
          style={{
            padding: "10px 20px",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            background: running
              ? "#ff9800"
              : "#4caf50",
            color: "#fff",
            fontSize: 16,
          }}
        >
          {running ? "暂停" : "开始"}
        </button>

        <button
          onClick={resetTimer}
          style={{
            padding: "10px 20px",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            background: "#f44336",
            color: "#fff",
            fontSize: 16,
          }}
        >
          重置
        </button>
      </div>

      <p
        style={{
          marginTop: 20,
          color: "#666",
        }}
      >
        专注时间：25 分钟
      </p>
    </div>
  );
}