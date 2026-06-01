import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export function StatCard({
  title,
  value,
  icon: Icon,
  loading = false,
}: {
  title: string;
  value?: React.ReactNode;
  icon?: React.ElementType;
  loading?: boolean;
}) {
  return (
    <motion.div whileHover={{ y: -4 }} className="group">
      <Card>
        <CardContent className="flex items-center gap-4 p-6">
          <div className="rounded-lg bg-primary/10 p-3 transition-colors group-hover:bg-primary/20">
            {Icon && <Icon className="h-5 w-5 text-primary" />}
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            {loading ? (
              <Skeleton className="mt-1 h-7 w-16" />
            ) : (
              <p className="text-2xl font-bold">{value ?? 0}</p>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default StatCard;
