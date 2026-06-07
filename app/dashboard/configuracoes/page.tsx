"use client";

import { motion } from "framer-motion";
import { User, CreditCard, BarChart3, Puzzle, Bell, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ConfiguracoesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Configurações</h1>
        <p className="text-muted-foreground">Gerencie sua conta e preferências.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  Perfil
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-purple-400 flex items-center justify-center text-white text-xl font-bold">
                    LR
                  </div>
                  <div>
                    <Button variant="outline" size="sm">Alterar foto</Button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Nome</label>
                    <Input defaultValue="Lorenzzo" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Sobrenome</label>
                    <Input defaultValue="Rodrigues" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">E-mail</label>
                    <Input defaultValue="lorenzzo@empresa.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Empresa</label>
                    <Input defaultValue="Vendedor Inteligente" />
                  </div>
                </div>
                <Button className="mt-2">Salvar Alterações</Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Plan */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-primary" />
                  Plano Atual
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 rounded-lg border border-primary/30 bg-primary/5">
                  <div>
                    <p className="font-semibold">Plano Profissional</p>
                    <p className="text-sm text-muted-foreground">R$ 197/mês — Renovação em 15/07/2026</p>
                  </div>
                  <Button variant="outline" size="sm">Gerenciar</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Usage */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  Consumo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <UsageBar label="Propostas" used={42} total={100} />
                <UsageBar label="Gerações de Imagem" used={128} total={200} />
                <UsageBar label="Vídeos" used={7} total={20} />
                <UsageBar label="Mensagens IA" used={1840} total={5000} />
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Integrations */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Puzzle className="w-4 h-4 text-primary" />
                  Integrações
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: "WhatsApp", status: "Em breve", connected: false },
                  { name: "Google Calendar", status: "Em breve", connected: false },
                  { name: "Slack", status: "Em breve", connected: false },
                  { name: "Zapier", status: "Em breve", connected: false },
                ].map((integration) => (
                  <div key={integration.name} className="flex items-center justify-between py-2">
                    <span className="text-sm">{integration.name}</span>
                    <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full">
                      {integration.status}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Notifications */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Bell className="w-4 h-4 text-primary" />
                  Notificações
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { label: "Novos leads", enabled: true },
                  { label: "Propostas aceitas", enabled: true },
                  { label: "Relatórios semanais", enabled: false },
                ].map((notif) => (
                  <div key={notif.label} className="flex items-center justify-between py-2">
                    <span className="text-sm">{notif.label}</span>
                    <div className={`w-9 h-5 rounded-full transition-colors cursor-pointer ${notif.enabled ? "bg-primary" : "bg-muted"}`}>
                      <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform mt-0.5 ${notif.enabled ? "translate-x-4.5 ml-[18px]" : "translate-x-0.5 ml-[2px]"}`} />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Security */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Shield className="w-4 h-4 text-primary" />
                  Segurança
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full text-sm" size="sm">Alterar Senha</Button>
                <Button variant="outline" className="w-full text-sm" size="sm">Ativar 2FA</Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function UsageBar({ label, used, total }: { label: string; used: number; total: number }) {
  const percentage = (used / total) * 100;
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium">{used}/{total}</span>
      </div>
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary to-purple-400"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1 }}
        />
      </div>
    </div>
  );
}
