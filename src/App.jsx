import { useEffect, useState } from "react";
import CountUp from "react-countup";

function App() {

  const [activeFilter, setActiveFilter] = useState("Month");

  useEffect(() => {
    if (window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.expand();
      tg.setBackgroundColor("#f8fafc");
      tg.setHeaderColor("#f8fafc");
    }
  }, []);

  const stats = [
    { title: "Total Sales", value: 125000, color: "text-green-600" },
    { title: "Total Bill", value: 320 },
    { title: "Total Cash", value: 85000, color: "text-green-600" },
    { title: "Stock Cost Value", value: 240000 },
    { title: "Stock GPR Value", value: 60000, color: "text-yellow-600" },
    { title: "Total Purchase", value: 90000 },
    { title: "Receivable Amount", value: 15000, color: "text-red-600" },
    { title: "Payable Amount", value: 22000, color: "text-red-600" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 text-slate-800 flex justify-center">

      <div className="w-full max-w-[480px] pb-10">

        {/* HEADER */}
        <div className="px-5 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#2563eb">
              <rect x="3" y="10" width="3" height="10"/>
              <rect x="10" y="4" width="3" height="16"/>
              <rect x="17" y="7" width="3" height="13"/>
            </svg>
            MediAssist
          </div>
          <div className="text-sm text-slate-500">Dashboard</div>
        </div>

        {/* FILTER BUTTONS */}
        <div className="flex justify-center gap-3 mb-6">
          {["Today", "Month", "Year"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-1.5 rounded-full text-sm transition
                ${
                  activeFilter === filter
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-slate-200 text-slate-600"
                }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* CHART */}
        <div className="px-5 mb-8">
          <div className="bg-white rounded-2xl p-5 shadow-md">

            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-semibold text-slate-700">
                Account Revenue
              </h3>
              <span className="text-xs text-slate-400">
                {activeFilter} View
              </span>
            </div>

            <svg viewBox="0 0 300 120" className="w-full h-32">

              <defs>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity="0.4"/>
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0"/>
                </linearGradient>
              </defs>

              <path
                d="M0 90 L50 80 L100 85 L150 60 L200 65 L250 55 L300 45 L300 120 L0 120 Z"
                fill="url(#areaGradient)"
              />

              <polyline
                fill="none"
                stroke="#2563eb"
                strokeWidth="3"
                points="0,90 50,80 100,85 150,60 200,65 250,55 300,45"
                style={{
                  strokeDasharray: 1000,
                  strokeDashoffset: 1000,
                  animation: "drawLine 2s ease forwards"
                }}
              />
            </svg>
          </div>
        </div>

        {/* KPI CARDS */}
        <div className="grid grid-cols-2 gap-5 px-5">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition"
            >
              <p className="text-slate-500 text-sm">{item.title}</p>
              <p className={`mt-3 text-lg font-bold ${item.color || ""}`}>
                ₹ <CountUp end={item.value} duration={1.5} separator="," />
              </p>
            </div>
          ))}
        </div>

      </div>

      {/* Chart Animation CSS */}
      <style>
        {`
          @keyframes drawLine {
            to {
              stroke-dashoffset: 0;
            }
          }
        `}
      </style>

    </div>
  );
}

export default App;