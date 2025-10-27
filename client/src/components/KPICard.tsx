import { Card } from "@/components/ui/card";
import { ArrowUp, ArrowDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface KPICardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  format?: "currency" | "number" | "percentage";
  className?: string;
  testId?: string;
}

export function KPICard({
  title,
  value,
  change,
  changeLabel,
  icon,
  format = "number",
  className,
  testId,
}: KPICardProps) {
  const formatValue = (val: string | number) => {
    const num = typeof val === "string" ? parseFloat(val) : val;
    
    if (format === "currency") {
      return new Intl.NumberFormat("vi-VN", {
        style: "decimal",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(num) + " ₫";
    }
    
    if (format === "percentage") {
      return num.toFixed(1) + "%";
    }
    
    return new Intl.NumberFormat("vi-VN").format(num);
  };

  const getChangeIcon = () => {
    if (!change) return null;
    if (change > 0) return <ArrowUp className="h-4 w-4" />;
    if (change < 0) return <ArrowDown className="h-4 w-4" />;
    return <Minus className="h-4 w-4" />;
  };

  const getChangeColor = () => {
    if (!change) return "text-muted-foreground";
    if (change > 0) return "text-green-600";
    if (change < 0) return "text-red-600";
    return "text-muted-foreground";
  };

  return (
    <Card className={cn("p-6", className)} data-testid={testId}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <p className="text-3xl font-bold text-foreground" data-testid={`${testId}-value`}>
            {formatValue(value)}
          </p>
          {change !== undefined && (
            <div className={cn("flex items-center gap-1 mt-2 text-sm font-medium", getChangeColor())}>
              {getChangeIcon()}
              <span data-testid={`${testId}-change`}>
                {change > 0 ? "+" : ""}
                {change}%
              </span>
              {changeLabel && (
                <span className="text-muted-foreground ml-1">{changeLabel}</span>
              )}
            </div>
          )}
        </div>
        {icon && (
          <div className="rounded-lg bg-primary/10 p-3 text-primary">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}
