"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { crmColumns } from "@/lib/mock-data";
import { DollarSign, Building2, GripVertical } from "lucide-react";

export default function CRMPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">CRM</h1>
        <p className="text-muted-foreground">Pipeline de vendas visual — arraste os cards entre as etapas.</p>
      </div>

      <div className="overflow-x-auto pb-4">
        <div className="flex gap-4 min-w-max">
          {crmColumns.map((column, colIdx) => (
            <motion.div
              key={column.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: colIdx * 0.08 }}
              className="w-72 flex-shrink-0"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-sm">{column.title}</h3>
                  <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                    {column.cards.length}
                  </span>
                </div>
              </div>

              {/* Column Body */}
              <div className="space-y-3 bg-muted/30 rounded-xl p-3 min-h-[400px] border border-border/50">
                {column.cards.map((card, cardIdx) => (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: colIdx * 0.08 + cardIdx * 0.05 }}
                    whileHover={{ scale: 1.02 }}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    <Card className="hover:border-primary/30 transition-all duration-200 hover:shadow-md">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <p className="font-medium text-sm">{card.name}</p>
                            <div className="flex items-center gap-1 mt-1">
                              <Building2 className="w-3 h-3 text-muted-foreground" />
                              <p className="text-xs text-muted-foreground">{card.company}</p>
                            </div>
                          </div>
                          <GripVertical className="w-4 h-4 text-muted-foreground/50" />
                        </div>
                        <div className="flex items-center gap-1 mt-3 pt-3 border-t border-border/50">
                          <DollarSign className="w-3 h-3 text-green-500" />
                          <span className="text-sm font-semibold text-green-500">{card.value}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
