"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Sparkles, Image, Video, Send, ArrowLeft, Bot, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { aiModels, chatMessages } from "@/lib/mock-data";

const iconMap: Record<string, React.ElementType> = {
  brain: Brain,
  sparkles: Sparkles,
  image: Image,
  video: Video,
};

export default function HubIAPage() {
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [messages, setMessages] = useState(chatMessages);
  const [inputValue, setInputValue] = useState("");

  const handleSend = () => {
    if (!inputValue.trim()) return;
    setMessages([...messages, { role: "user", content: inputValue }]);
    setInputValue("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Entendido! Estou processando sua solicitação. Com base nos dados que tenho, posso sugerir uma abordagem estratégica focada em conversão. Quer que eu elabore mais detalhes?",
        },
      ]);
    }, 1500);
  };

  if (selectedModel) {
    const model = aiModels.find((m) => m.id === selectedModel);
    return (
      <div className="h-[calc(100vh-4rem)] flex flex-col">
        {/* Chat Header */}
        <div className="flex items-center gap-4 pb-4 border-b border-border">
          <Button variant="ghost" size="sm" onClick={() => setSelectedModel(null)}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${model?.color} flex items-center justify-center`}>
            {model && (() => { const Icon = iconMap[model.icon]; return <Icon className="w-4 h-4 text-white" />; })()}
          </div>
          <div>
            <h2 className="font-semibold">{model?.name}</h2>
            <p className="text-xs text-muted-foreground">{model?.description}</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto py-6 space-y-4">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}
              >
                {msg.role === "assistant" && (
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${model?.color} flex items-center justify-center flex-shrink-0`}>
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-3 text-sm ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-border"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>
                {msg.role === "user" && (
                  <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Input */}
        <div className="border-t border-border pt-4">
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Digite sua mensagem..."
              className="flex-1"
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <Button onClick={handleSend} className="gap-2">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Hub de IA</h1>
        <p className="text-muted-foreground">Escolha a inteligência artificial ideal para cada tarefa.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {aiModels.map((model, i) => {
          const Icon = iconMap[model.icon];
          return (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card
                className="cursor-pointer hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group"
                onClick={() => setSelectedModel(model.id)}
              >
                <CardContent className="p-8">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${model.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{model.name}</h3>
                  <p className="text-muted-foreground">{model.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
