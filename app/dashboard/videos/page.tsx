"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Video, Sparkles, Play, Clock, Film, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const mockVideos = [
  { id: 1, title: "Apresentação comercial SaaS", duration: "0:45", status: "Concluído" },
  { id: 2, title: "Demo produto para LinkedIn", duration: "1:20", status: "Concluído" },
  { id: 3, title: "Depoimento cliente animado", duration: "0:30", status: "Concluído" },
];

export default function VideosPage() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setShowPreview(true);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Criação de Vídeos</h1>
        <p className="text-muted-foreground">Crie vídeos promocionais com IA — estilo Flow.</p>
      </div>

      {/* Prompt */}
      <Card>
        <CardContent className="p-6">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Video className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Descreva seu vídeo..."
                className="pl-10 h-12"
                onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
              />
            </div>
            <Button size="lg" onClick={handleGenerate} disabled={isGenerating} className="gap-2 h-12">
              <Sparkles className="w-4 h-4" />
              {isGenerating ? "Criando..." : "Criar Vídeo"}
            </Button>
          </div>
          <div className="flex gap-2 mt-3 flex-wrap">
            {["Vídeo comercial", "Demo de produto", "Depoimento", "Institucional"].map((tag) => (
              <button
                key={tag}
                className="px-3 py-1 text-xs rounded-full border border-border text-muted-foreground hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all"
                onClick={() => setPrompt(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Preview */}
        <AnimatePresence>
          {(showPreview || isGenerating) && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Film className="w-4 h-4 text-primary" />
                    Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 via-purple-500/10 to-pink-500/20 border border-border flex items-center justify-center relative overflow-hidden">
                    {isGenerating ? (
                      <div className="flex flex-col items-center gap-3">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full"
                        />
                        <p className="text-sm text-muted-foreground">Gerando vídeo...</p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center cursor-pointer hover:bg-primary/30 transition-colors">
                          <Play className="w-8 h-8 text-primary ml-1" />
                        </div>
                        <p className="text-sm text-muted-foreground">{prompt || "Vídeo pronto para reprodução"}</p>
                      </div>
                    )}
                  </div>
                  {showPreview && !isGenerating && (
                    <div className="flex gap-2 mt-4">
                      <Button className="flex-1 gap-2" size="sm">
                        <Download className="w-3 h-3" />
                        Baixar MP4
                      </Button>
                      <Button variant="outline" className="flex-1" size="sm">
                        Editar
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Video History */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Vídeos Recentes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockVideos.map((video) => (
                <div key={video.id} className="flex items-center gap-3 p-3 rounded-lg border border-border/50 hover:border-primary/30 transition-colors cursor-pointer">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                    <Play className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{video.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{video.duration}</span>
                    </div>
                  </div>
                  <span className="text-xs bg-green-500/10 text-green-500 px-2 py-1 rounded-full">{video.status}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
