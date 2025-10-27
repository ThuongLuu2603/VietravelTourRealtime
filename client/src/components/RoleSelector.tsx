import { useRole } from "@/contexts/RoleContext";
import { roles } from "@shared/schema";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { User } from "lucide-react";

export function RoleSelector() {
  const { currentRole, setCurrentRole } = useRole();

  return (
    <div className="flex items-center gap-2">
      <User className="h-4 w-4 text-muted-foreground" />
      <Select value={currentRole} onValueChange={(value) => setCurrentRole(value as any)}>
        <SelectTrigger className="w-40" data-testid="select-role">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {roles.map((role) => (
            <SelectItem key={role} value={role} data-testid={`role-option-${role}`}>
              {role}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
