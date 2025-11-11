/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useInView } from "react-intersection-observer";

// const data = [
//   { name: "Ene", ventas: 4000, gastos: 2400 },
//   { name: "Feb", ventas: 3000, gastos: 1398 },
//   { name: "Mar", ventas: 2000, gastos: 9800 },
//   { name: "Abr", ventas: 2780, gastos: 3908 },
//   { name: "May", ventas: 1890, gastos: 4800 },
//   { name: "Jun", ventas: 2390, gastos: 3800 },
//   { name: "Jul", ventas: 3490, gastos: 4300 },
//   { name: "Ago", ventas: 4100, gastos: 2400 },
//   { name: "Sep", ventas: 2800, gastos: 3800 },
//   { name: "Oct", ventas: 3200, gastos: 2300 },
//   { name: "Nov", ventas: 4200, gastos: 3100 },
//   { name: "Dic", ventas: 4500, gastos: 3200 },
// ];

export function GraficoLineaComparacion({
  title,
  data,
}: {
  title: string;
  data: any;
}) {

  const [ref, view] = useInView({ triggerOnce: false });

  return (
    <div ref={ref}>
      {
        view && (
          <Card className="w-full max-w-4xl">
            <CardHeader>
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent className="!p-2">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                  <XAxis dataKey="mes" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="totalDolares"
                    stroke="#6366f1"
                    strokeWidth={2}
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="totalOperaciones"
                    stroke="#f43f5e"
                    strokeWidth={2}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )
      }
    </div>
  );
}
