import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface RegionData {
  region: string;
  value: number;
  label?: string;
  status?: "success" | "warning" | "danger";
}

interface MapChartProps {
  title: string;
  data: RegionData[];
  testId?: string;
}

export function MapChart({ title, data, testId }: MapChartProps) {
  const getStatusColor = (status?: string) => {
    if (status === "success") return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
    if (status === "warning") return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
    if (status === "danger") return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
    return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
  };

  const formatValue = (value: number) => {
    return new Intl.NumberFormat("vi-VN", {
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);
  };

  return (
    <Card className="p-6" data-testid={testId}>
      <h3 className="text-sm font-medium text-muted-foreground mb-4">{title}</h3>
      
      <div className="relative w-full h-80 bg-muted/20 rounded-lg p-6">
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 400 300" className="w-full h-full opacity-10">
            <path
              d="M50,150 Q100,50 200,100 T350,150 Q300,250 200,200 T50,150 Z"
              fill="currentColor"
              className="text-primary"
            />
          </svg>
        </div>

        <div className="relative grid grid-cols-2 gap-4 h-full">
          {data.map((item, index) => {
            const positions = [
              { top: "10%", left: "15%" },
              { top: "15%", right: "20%" },
              { bottom: "35%", left: "25%" },
              { bottom: "25%", right: "15%" },
            ];
            const position = positions[index % positions.length];

            return (
              <div
                key={item.region}
                className="absolute hover-elevate active-elevate-2 transition-all"
                style={position}
              >
                <Card className="p-4 min-w-32">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium">{item.region}</span>
                      {item.status && (
                        <Badge className={getStatusColor(item.status)} variant="secondary">
                          •
                        </Badge>
                      )}
                    </div>
                    <div className="text-lg font-bold text-primary">
                      {formatValue(item.value)}
                    </div>
                    {item.label && (
                      <div className="text-xs text-muted-foreground">{item.label}</div>
                    )}
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 text-xs text-muted-foreground text-center">
        Bản đồ phân bố theo vùng miền
      </div>
    </Card>
  );
}
