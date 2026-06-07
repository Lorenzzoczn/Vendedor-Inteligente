"use client";

import { motion } from "framer-motion";
import { Users, Briefcase, TrendingUp, DollarSign, ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardStats, opportunities, chartData } from "@/lib/mock-data";

const iconMap: Record<string, React.ElementType> = {
  users: Users,
  briefcase: Briefcase,
  "trending-up": TrendingUp,
  "dollar-sign": DollarSign,
};

function MiniChart() {
  return (
    <div className="h-48 flex items-end justify-between gap-2 px-2">
      {chartData.map((item, i) => (
        <div key={item.month} className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full flex gap-1 items-end justify-center h-36">
            <motion.div
              className="w-3 bg-primary/30 rounded-t"
              initial={{ height: 0 }}
              animate={{ height: `${(item.meta / 80) * 100}%` }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            />
            <motion.div
              className="w-3 bg-primary rounded-t"
              initial={{ height: 0 }}
              animate={{ height: `${(item.vendas / 80) * 100}%` }}
              transition={{ delay: i * 0.1 + 0.05, duration: 0.5 }}
            />
          </div>
          <span className="text-xs text-muted-foreground">{item.month}</span>
        </div>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Visão geral do seu desempenho comercial.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {dashboardStats.map((stat, i) => {
          const Icon = iconMap[stat.icon];
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="hover:border-primary/30 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-xs text-green-500 font-medium flex items-center gap-0.5">
                      {stat.change} <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Chart & Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card>
            <CardHeader>
              <CardTitle>Vendas vs Meta</CardTitle>
            </CardHeader>
            <CardContent>
              <MiniChart />
              <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 bg-primary rounded" />
                  Vendas
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 bg-primary/30 rounded" />
                  Meta
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Opportunities Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card>
            <CardHeader>
              <CardTitle>Oportunidades Recentes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 font-medium text-muted-foreground">Empresa</th>
                      <th className="text-left py-2 font-medium text-muted-foreground">Valor</th>
                      <th className="text-left py-2 font-medium text-muted-foreground">Etapa</th>
                    </tr>
                  </thead>
                  <tbody>
                    {opportunities.map((opp) => (
                      <tr key={opp.id} className="border-b border-border/50 last:border-0">
                        <td className="py-3">
                          <p className="font-medium">{opp.company}</p>
                          <p className="text-xs text-muted-foreground">{opp.contact}</p>
                        </td>
                        <td className="py-3 font-medium">{opp.value}</td>
                        <td className="py-3">
                          <span className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary">
                            {opp.stage}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
