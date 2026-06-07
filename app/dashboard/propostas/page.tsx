"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Building2, User, Briefcase, DollarSign, Clock, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function PropostasPage() {
  const [showProposal, setShowProposal] = useState(false);
  const [formData, setFormData] = useState({
    empresa: "TechCorp Brasil",
    cliente: "Carlos Mendes",
    servico: "Implantação de CRM + Treinamento",
    valor: "R$ 45.000,00",
    prazo: "60 dias",
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Gerador de Propostas</h1>
        <p className="text-muted-foreground">Crie propostas comerciais profissionais em segundos.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Dados da Proposta
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5 text-muted-foreground" />
                  Empresa
                </label>
                <Input value={formData.empresa} onChange={(e) => setFormData({ ...formData, empresa: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-muted-foreground" />
                  Cliente
                </label>
                <Input value={formData.cliente} onChange={(e) => setFormData({ ...formData, cliente: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Briefcase className="w-3.5 h-3.5 text-muted-foreground" />
                  Serviço
                </label>
                <Input value={formData.servico} onChange={(e) => setFormData({ ...formData, servico: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <DollarSign className="w-3.5 h-3.5 text-muted-foreground" />
                    Valor
                  </label>
                  <Input value={formData.valor} onChange={(e) => setFormData({ ...formData, valor: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                    Prazo
                  </label>
                  <Input value={formData.prazo} onChange={(e) => setFormData({ ...formData, prazo: e.target.value })} />
                </div>
              </div>
              <Button className="w-full gap-2 mt-4" size="lg" onClick={() => setShowProposal(true)}>
                <Sparkles className="w-4 h-4" />
                Gerar Proposta
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Proposal Preview */}
        <AnimatePresence>
          {showProposal && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <Card className="bg-white text-gray-900 dark:bg-white">
                <CardContent className="p-8">
                  {/* PDF Mock */}
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">PROPOSTA COMERCIAL</h2>
                        <p className="text-sm text-gray-500">Vendedor Inteligente</p>
                      </div>
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-purple-400 flex items-center justify-center">
                        <span className="text-white font-bold text-sm">VI</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500 text-xs uppercase tracking-wider">Para</p>
                        <p className="font-semibold text-gray-900">{formData.empresa}</p>
                        <p className="text-gray-600">A/C: {formData.cliente}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-gray-500 text-xs uppercase tracking-wider">Data</p>
                        <p className="font-semibold text-gray-900">07/06/2026</p>
                        <p className="text-gray-600">Proposta #0247</p>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Serviço</p>
                      <p className="font-medium text-gray-900">{formData.servico}</p>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs text-gray-500 uppercase tracking-wider">Escopo</p>
                      <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                        <li>Análise e mapeamento de processos comerciais</li>
                        <li>Configuração e personalização da plataforma</li>
                        <li>Migração de dados existentes</li>
                        <li>Treinamento da equipe (20 horas)</li>
                        <li>Suporte dedicado por 90 dias</li>
                      </ul>
                    </div>

                    <div className="flex items-center justify-between bg-purple-50 rounded-lg p-4">
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider">Investimento</p>
                        <p className="text-2xl font-bold text-purple-700">{formData.valor}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500 uppercase tracking-wider">Prazo</p>
                        <p className="text-lg font-semibold text-gray-900">{formData.prazo}</p>
                      </div>
                    </div>

                    <div className="text-center pt-4 border-t border-gray-200">
                      <p className="text-xs text-gray-400">Proposta gerada por IA — Vendedor Inteligente © 2026</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
