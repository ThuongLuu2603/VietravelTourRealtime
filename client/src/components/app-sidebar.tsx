import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";
import {
  TrendingUp,
  Package,
  FileText,
  ClipboardList,
  ShoppingCart,
  Users,
  Building2,
  DollarSign,
  AlertTriangle,
  Target,
  Settings,
} from "lucide-react";
import { Link, useLocation } from "wouter";

const dailyOperations = [
  {
    title: "Doanh thu & Sản lượng",
    url: "/",
    icon: TrendingUp,
  },
  {
    title: "Kho dịch vụ",
    url: "/service-repository",
    icon: Package,
  },
  {
    title: "Quản lý Hợp đồng",
    url: "/contracts",
    icon: FileText,
  },
  {
    title: "Xây dựng Kế hoạch",
    url: "/planning",
    icon: ClipboardList,
  },
  {
    title: "Sản phẩm & Tuyến",
    url: "/products",
    icon: ShoppingCart,
  },
  {
    title: "Khách hàng & Thị trường",
    url: "/customers",
    icon: Users,
  },
  {
    title: "Hiệu quả Chi nhánh",
    url: "/branches",
    icon: Building2,
  },
];

const strategicReports = [
  {
    title: "Tài chính & Tăng trưởng",
    url: "/financial",
    icon: DollarSign,
  },
  {
    title: "Rủi ro & Dự báo",
    url: "/risk",
    icon: AlertTriangle,
  },
  {
    title: "Kế hoạch & Chiến dịch",
    url: "/campaigns",
    icon: Target,
  },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
            <TrendingUp className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <div className="font-semibold text-sm">Vietravel</div>
            <div className="text-xs text-muted-foreground">Dashboard</div>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Điều hành hàng ngày</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {dailyOperations.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url}>
                    <Link href={item.url} data-testid={`nav-${item.url}`}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Báo cáo Chiến lược</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {strategicReports.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url}>
                    <Link href={item.url} data-testid={`nav-${item.url}`}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={location === "/admin"}>
                  <Link href="/admin" data-testid="nav-/admin">
                    <Settings className="h-4 w-4" />
                    <span>Quản trị Dữ liệu</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
