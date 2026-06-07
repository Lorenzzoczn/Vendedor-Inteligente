"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, User, Bot, Award, MessageSquare, Lightbulb, Handshake } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { simulationMessages, simulationScores } from "@/lib/mock-data";

export default function SimulacoesPage() {
  const [messages, setMessages] = useState(simulationMessages);
  const [inputValue, setInputValue] = useState("");

  const handleSend = () => {
    if (!inputValue.trim()) return;
    setMessages([...messages, { role: "client" as const, message: "" }]);
    setInputValue("");
    setTimeout(() => {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = { role: "client", message: "Hmm, entendo seu ponto. Mas ainda preciso conversar com meu diretor financeiro. Podemos marcar uma call na quinta?" };
        return updated;
      });
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Simulador de Clientes</h1>
        <p className="text-muted-foreground">Treine suas habilidades de negociação com clientes virtuais.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Chat Area */}
        <div className="lg:col-span-3">
          <Card className="h-[600px] flex flex-col">
            {/* Chat Header */}
            <div className="px-6 py-4 border-b border-border flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-sm">Roberto Almeida</p>
                <p className="text-xs text-muted-foreground">Diretor de TI — TechCorp Brasil</p>
              </div>
              <div className="ml-auto px-3 py-1 bg-yellow-500/10 text-yellow-500 text-xs font-medium rounded-full">
                Negociação em andamento
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className={`flex gap-3 ${msg.role === "client" ? "" : "justify-end"}`}
                >
                  {msg.role === "client" && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm ${
                      msg.role === "client"
                        ? "bg-card border border-border"
                        : "bg-primary text-primary-foreground"
                    }`}
                  >
                    <p>{msg.message || "..."}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Responda ao cliente..."
                  className="flex-1"
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />
                <Button onClick={handleSend}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Score Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" />
                Pontuação
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ScoreItem icon={MessageSquare} label="Comunicação" value={simulationScores.comunicacao} />
              <ScoreItem icon={Lightbulb} label="Persuasão" value={simulationScores.persuasao} />
              <ScoreItem icon={Handshake} label="Negociação" value={simulationScores.negociacao} />
              <div className="pt-3 border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">Geral</span>
                  <span className="text-lg font-bold text-primary">{simulationScores.geral}%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Dica da IA</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground leading-relaxed">
                O cliente mencionou orçamento limitado. Tente oferecer um plano de pagamento parcelado ou destaque o ROI do investimento para justificar o valor.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function ScoreItem({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: number }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Icon className="w-3.5 h-3.5" />
          {label}
        </div>
        <span className="font-medium">{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary to-purple-400"
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </div>
    </div>
  );
}
