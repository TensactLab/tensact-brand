import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { Rule } from "@/types/brand";

export function RuleGrid({ items }: { items: Rule[] }) {
  return (
    <div className="grid grid--2">
      {items.map((item) => (
        <Card key={item.title}>
          <h3 className="h3">{item.title}</h3>
          <p>{item.text}</p>
        </Card>
      ))}
    </div>
  );
}

export function Pending({ children, label = "Pending" }: { children: ReactNode; label?: string }) {
  return (
    <div className="pending">
      <Badge>{label}</Badge>
      <p>{children}</p>
    </div>
  );
}
