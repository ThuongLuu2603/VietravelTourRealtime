import { Card } from "@/components/ui/card";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

interface GaugeChartProps {
  title: string;
  value: number;
  max?: number;
  unit?: string;
  testId?: string;
}

export function GaugeChart({ title, value, max = 100, unit = "%", testId }: GaugeChartProps) {
  const percentage = (value / max) * 100;
  const data = [
    { name: "Progress", value: percentage },
    { name: "Remaining", value: 100 - percentage },
  ];

  const getColor = () => {
    if (percentage >= 80) return "hsl(var(--chart-1))";
    if (percentage >= 60) return "hsl(var(--chart-3))";
    return "hsl(var(--destructive))";
  };

  return (
    <Card className="p-6" data-testid={testId}>
      <h3 className="text-sm font-medium text-muted-foreground mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            startAngle={180}
            endAngle={0}
            innerRadius={60}
            outerRadius={80}
            paddingAngle={0}
            dataKey="value"
          >
            <Cell fill={getColor()} />
            <Cell fill="hsl(var(--muted))" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="text-center mt-4">
        <div className="text-3xl font-bold" data-testid={`${testId}-value`}>
          {value.toFixed(1)}{unit}
        </div>
        <div className="text-sm text-muted-foreground mt-1">Hoàn thành</div>
      </div>
    </Card>
  );
}
