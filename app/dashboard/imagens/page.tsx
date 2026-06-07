"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Image as ImageIcon, Sparkles, Download, Maximize2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockImages } from "@/lib/mock-data";

export default function ImagensPage() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [images, setImages] = useState(mockImages);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setTimeout(() => {
      setImages([
        { id: Date.now(), prompt, url: `https://placehold.co/400x400/1a1a2e/7c3aed?text=${encodeURIComponent(prompt.slice(0, 15))}` },
        ...images,
      ]);
      setIsGenerating(false);
      setPrompt("");
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Criação de Imagens</h1>
        <p className="text-muted-foreground">Gere imagens para marketing usando IA — estilo Midjourney.</p>
      </div>

      {/* Prompt Input */}
      <Card>
        <CardContent className="p-6">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Descreva a imagem que deseja criar..."
                className="pl-10 h-12"
                onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
              />
            </div>
            <Button size="lg" onClick={handleGenerate} disabled={isGenerating} className="gap-2 h-12">
              <Sparkles className="w-4 h-4" />
              {isGenerating ? "Gerando..." : "Gerar"}
            </Button>
          </div>
          <div className="flex gap-2 mt-3 flex-wrap">
            {["Banner corporativo", "Logo minimalista", "Post Instagram", "Header email"].map((tag) => (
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

      {/* Gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((img, i) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="overflow-hidden group cursor-pointer hover:border-primary/50 transition-all">
              <div className="relative aspect-square bg-gradient-to-br from-card to-muted flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-purple-500/10 to-pink-500/20 flex items-center justify-center">
                  <span className="text-sm text-center px-4 font-medium opacity-80">{img.prompt}</span>
                </div>
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Button size="sm" variant="secondary" className="gap-1">
                    <Download className="w-3 h-3" />
                  </Button>
                  <Button size="sm" variant="secondary" className="gap-1">
                    <Maximize2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-3">
                <p className="text-xs text-muted-foreground truncate">{img.prompt}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
