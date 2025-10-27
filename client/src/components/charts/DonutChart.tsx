import { Card } from "@/components/ui/card";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

interface DonutChartProps {
  title: string;
  data: { name: string; value: number }[];
  colors?: string[];
  centerLabel?: string;
  centerValue?: string;
  testId?: string;
}

const DEFAULT_COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

export function DonutChart({
  title,
  data,
  colors = DEFAULT_COLORS,
  centerLabel,
  centerValue,
  testId,
}: DonutChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card className="p-6" data-testid={testId}>
      <h3 className="text-sm font-medium text-muted-foreground mb-4">{title}</h3>
      <div className="relative">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              fill="#8884d8"
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "6px",
              }}
              formatter={(value: number) => [
                `${value} (${((value / total) * 100).toFixed(1)}%)`,
                "",
              ]}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
        {(centerLabel || centerValue) && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
            {centerValue && (
              <div className="text-2xl font-bold" data-testid={`${testId}-center-value`}>
                {centerValue}
              </div>
            )}
            {centerLabel && (
              <div className="text-sm text-muted-foreground">{centerLabel}</div>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
