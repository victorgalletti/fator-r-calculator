import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  subtitle?: string;
  variant?: 'default' | 'success' | 'warning';
}

export function StatCard({ title, value, icon: Icon, subtitle, variant = 'default' }: StatCardProps) {
  return (
    <Card className={cn(
      "stat-card transition-all duration-300 hover:shadow-lg",
      variant === 'success' && "border-success/20 bg-success-muted",
      variant === 'warning' && "border-warning/20 bg-warning-muted"
    )}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className={cn(
              "text-2xl font-bold tracking-tight",
              variant === 'success' && "text-success",
              variant === 'warning' && "text-warning"
            )}>
              {value}
            </p>
            {subtitle && (
              <p className="text-xs text-muted-foreground">{subtitle}</p>
            )}
          </div>
          <div className={cn(
            "p-3 rounded-xl",
            variant === 'default' && "bg-primary/10",
            variant === 'success' && "bg-success/20",
            variant === 'warning' && "bg-warning/20"
          )}>
            <Icon className={cn(
              "h-5 w-5",
              variant === 'default' && "text-primary",
              variant === 'success' && "text-success",
              variant === 'warning' && "text-warning"
            )} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
