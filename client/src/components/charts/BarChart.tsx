import { Card } from "@/components/ui/card";
import {
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
  ReferenceLine,
} from "recharts";

interface BarChartProps {
  title: string;
  data: any[];
  xKey: string;
  yKeys: { key: string; label: string; color: string }[];
  showTarget?: boolean;
  targetValue?: number;
  horizontal?: boolean;
  testId?: string;
}

export function BarChart({
  title,
  data,
  xKey,
  yKeys,
  showTarget,
  targetValue,
  horizontal = false,
  testId,
}: BarChartProps) {
  return (
    <Card className="p-6" data-testid={testId}>
      <h3 className="text-sm font-medium text-muted-foreground mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <RechartsBarChart
          data={data}
          layout={horizontal ? "vertical" : "horizontal"}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          {horizontal ? (
            <>
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis
                type="category"
                dataKey={xKey}
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                width={120}
              />
            </>
          ) : (
            <>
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
            </>
          )}
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--popover))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "6px",
            }}
          />
          <Legend />
          {showTarget && targetValue && (
            <ReferenceLine
              y={horizontal ? undefined : targetValue}
              x={horizontal ? targetValue : undefined}
              stroke="hsl(var(--destructive))"
              strokeDasharray="3 3"
              label={{ value: "Mục tiêu", fill: "hsl(var(--destructive))" }}
            />
          )}
          {yKeys.map((yKey) => (
            <Bar
              key={yKey.key}
              dataKey={yKey.key}
              fill={yKey.color}
              name={yKey.label}
              radius={[4, 4, 0, 0]}
            />
          ))}
        </RechartsBarChart>
      </ResponsiveContainer>
    </Card>
  );
}
