import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// ১. কালার প্যালেট
const colors = [
  "#0084FF", // Dr. Rahman
  "#FFC124", // Dr. Rumana
  "#0084FF", // Dr. Kumar Sing
  "#00C49F", // Dr. Kabir Hossain
  "#FFC124", // Dr. Jhankar Mahbub
  "#FF7A45", // Dr. Samiya Sultana
];

// ২. ডক্টরদের ডাটা
const data = [
  { name: "Dr. Rahman", count: 1000 },
  { name: "Dr. Rumana", count: 1300 },
  { name: "Dr. Kumar Sing", count: 1000 },
  { name: "Dr. Kabir Hossain", count: 1800 },
  { name: "Dr. Jhankar Mahbub", count: 1300 },
  { name: "Dr. Samiya Sultana", count: 1600 },
];

// ৩. কার্ভড ট্রায়াঙ্গেল SVG Path
const getCustomPath = (x, y, width, height) => {
  return `M ${x} ${y + height} 
          Q ${x + width * 0.35} ${y + height} ${x + width * 0.5} ${y} 
          Q ${x + width * 0.65} ${y + height} ${x + width} ${y + height} 
          Z`;
};

// ৪. কাস্টম বার কম্পোনেন্ট
const CustomTriangleBar = (props) => {
  const { x, y, width, height, index } = props;
  const color = colors[index % colors.length];

  return (
    <path
      d={getCustomPath(x, y, width, height)}
      stroke="none"
      fill={color}
      style={{
        transition: "all 0.3s ease",
      }}
    />
  );
};

export default function CustomShapeBarChart() {
  return (
    <div
      style={{
        width: "100%",
        backgroundColor: "#fff",
        padding: "24px",
        borderRadius: "16px",
        boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)",
      }}
    >
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 0,
            bottom: 10,
          }}
        >
          <CartesianGrid
            strokeDasharray="4 4"
            vertical={false}
            stroke="#E5E5E5"
          />

          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#666", fontSize: 13 }}
            dy={10}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#666", fontSize: 13 }}
            tickCount={10}
          />

          <Tooltip cursor={{ fill: "transparent" }} />

          <Bar
            dataKey="count"
            shape={CustomTriangleBar} // 👈 Recharts এর নিয়ম অনুযায়ী সরাসরি ফাংশন রেফারেন্স
            barSize={120}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
