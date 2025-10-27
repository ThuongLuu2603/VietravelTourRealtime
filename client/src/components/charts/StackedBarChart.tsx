import { Card } from "@/components/ui/card";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";

interface StackedBarChartProps {
  title: string;
  data: any[];
  xKey: string;
  yKeys: { key: string; label: string; color: string }[];
  testId?: string;
}

export function StackedBarChart({
  title,
  data,
  xKey,
  yKeys,
  testId,
}: StackedBarChartProps) {
  return (
    <Card className="p-6" data-testid={testId}>
      <h3 className="text-sm font-medium text-muted-foreground mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis
            dataKey={xKey}
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
          />
          <YAxis
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickFormatter={(value) =>
              new Intl.NumberFormat("vi-VN", { notation: "compact" }).format(value)
            }
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--popover))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "6px",
            }}
          />
          <Legend />
          {yKeys.map((yKey) => (
            <Bar
              key={yKey.key}
              dataKey={yKey.key}
              stackId="a"
              fill={yKey.color}
              name={yKey.label}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
