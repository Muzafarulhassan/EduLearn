
"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", sales: 400 },
  { name: "Feb", sales: 300 },
  { name: "Mar", sales: 500 },
  { name: "Apr", sales: 450 },
  { name: "May", sales: 700 },
  { name: "Jun", sales: 600 },
];

export default function Graph() {
  return (
    <div className="lg:h-125 md:h-150 sm:h-120 h-80 gap-20 mr-10  lg:ml-30 ml-5 mt-20 bg-white rounded-xl shadow-lg p-5">
      <h2 className="text-2xl font-bold mb-4">Sales Graph</h2>

      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="sales"
            stroke="#7C3AED"
            strokeWidth={4}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}