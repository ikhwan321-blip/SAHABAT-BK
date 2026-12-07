import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { GraduationYearStats } from '../data/statistics';
import { UniversityTarget } from '../data/universities';

function CompactDonutRing({
  percentage,
  label,
  sublabel,
  countText,
  color,
  trackColor = 'rgba(20, 45, 78, 0.1)',
}: {
  percentage: number;
  label: string;
  sublabel: string;
  countText: string;
  color: string;
  trackColor?: string;
}) {
  const data = [
    { name: label, value: percentage },
    { name: 'Lainnya', value: Math.max(0, 100 - percentage) },
  ];

  return (
    <div className="minimal-stat-card p-3 sm:p-4 flex flex-col items-center text-center">
      <div className="relative w-22 h-22 sm:w-26 sm:h-26">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius="68%"
              outerRadius="92%"
              startAngle={90}
              endAngle={-270}
              dataKey="value"
              stroke="none"
              cornerRadius={5}
            >
              <Cell fill={color} />
              <Cell fill={trackColor} />
            </Pie>
            <Tooltip
              formatter={(value, name) => [`${value ?? 0}%`, String(name ?? '')]}
              contentStyle={{
                borderRadius: '10px',
                border: '1px solid rgba(6, 78, 59, 0.15)',
                fontSize: '12px',
                padding: '6px 10px',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-lg sm:text-xl font-extrabold text-[#142D4E] tabular-nums leading-none">
            {percentage}%
          </span>
        </div>
      </div>
      <div className="mt-2 font-bold text-xs sm:text-sm text-[#142D4E]">
        {label}
      </div>
      <div className="text-xs font-semibold text-[#064E3B] tabular-nums mt-0.5">
        {countText}
      </div>
      <div className="text-[11px] text-slate-500 leading-tight mt-0.5">
        {sublabel}
      </div>
    </div>
  );
}

export function GraduationDonutDashboard({
  stats,
}: {
  stats: GraduationYearStats;
}) {
  const pathwayData = [
    { name: 'SNBP', value: stats.snbpCount, color: '#064E3B' },
    { name: 'SNBT', value: stats.snbtCount, color: '#10B981' },
    { name: 'Jalur Mandiri', value: stats.mandiriCount, color: '#D9AD50' },
    { name: 'Sekolah Kedinasan', value: stats.kedinasanCount, color: '#142D4E' },
  ];

  const totalPathways = pathwayData.reduce((acc, item) => acc + item.value, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-center">
      {/* Left: Compact Proportional PTN & PTS Donuts (2-col on mobile & desktop) */}
      <div className="lg:col-span-5 grid grid-cols-2 gap-3">
        <CompactDonutRing
          percentage={stats.ptnPercentage}
          label="Diterima PTN"
          countText={`${stats.ptnCount} siswa`}
          sublabel="PTN & Kedinasan"
          color="#064E3B"
        />
        <CompactDonutRing
          percentage={stats.ptsPercentage}
          label="Diterima PTS"
          countText={`${stats.ptsCount} siswa`}
          sublabel="PTS & Beasiswa"
          color="#10B981"
        />
      </div>

      {/* Right: Pathway Breakdown with Minimalist Progress Bars */}
      <div className="lg:col-span-7 grid grid-cols-1 min-[380px]:grid-cols-2 gap-2.5 sm:gap-3">
        {pathwayData.map((item) => {
          const share =
            totalPathways > 0 ? Math.round((item.value / totalPathways) * 100) : 0;
          return (
            <div
              key={item.name}
              className="minimal-stat-card px-3.5 py-3 flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-600 truncate">
                  {item.name}
                </span>
                <span className="text-[11px] font-bold text-slate-500 tabular-nums">
                  {share}%
                </span>
              </div>

              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-extrabold text-[#142D4E] tabular-nums leading-none">
                  {item.value}
                </span>
                <span className="text-xs text-slate-500">siswa</span>
              </div>

              <div className="w-full h-1.5 rounded-full bg-slate-200/70 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: item.value > 0 ? `${Math.max(8, share)}%` : '0%',
                    backgroundColor: item.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function UniversityBarChart({
  universities,
  year,
}: {
  universities: UniversityTarget[];
  year: string;
}) {
  const chartData = universities.slice(0, 8).map((u) => ({
    name: u.shortName,
    fullName: u.name,
    diterima: u.acceptedByYear[year] ?? 0,
  }));

  return (
    <div className="w-full h-64 sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 10, right: 12, left: -14, bottom: 4 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#CBD5E1"
            vertical={false}
          />
          <XAxis
            dataKey="name"
            tick={{ fill: '#142D4E', fontSize: 11, fontWeight: 600 }}
            axisLine={{ stroke: '#CBD5E1' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#475569', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            formatter={(value) => [`${value ?? 0} siswa`, 'Diterima']}
            labelFormatter={(_, payload) =>
              payload?.[0]?.payload?.fullName ?? ''
            }
            contentStyle={{
              borderRadius: '12px',
              border: '1px solid rgba(6, 78, 59, 0.14)',
              fontSize: '12px',
            }}
          />
          <Bar
            dataKey="diterima"
            fill="#064E3B"
            radius={[7, 7, 0, 0]}
            maxBarSize={42}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
