"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Chat() {
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
    }),
  });

  const [input, setInput] = useState("");

  return (
    <Card className="w-full max-w-[800px] h-full max-h-[600px] grid grid-rows-[min-content_1fr_min-content] z-2 bg-white/10">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-white">Chat AI</CardTitle>
        <CardDescription className="text-xs text-gray-200">
          Esse chat é todo funcional, porém minha API Key (Open AI) nao possui
          créditos para requisiçoes
        </CardDescription>
      </CardHeader>

      {/* Mensagens */}
      <CardContent className="space-y-4 px-5 overflow-y-auto">
        {messages.map((message) => (
          <div key={message.id} className="flex gap-3">
            {message.role === "user" ? (
              <Avatar>
                <AvatarFallback>KC</AvatarFallback>
                <AvatarImage src="https://github.com/kauanconstancio.png" />
              </Avatar>
            ) : (
              <Avatar>
                <AvatarFallback>AI</AvatarFallback>
                <AvatarImage src="https://github.com/rocketseat.png" />
              </Avatar>
            )}

            <div className="text-gray-300">
              {message.parts.map((part, index) =>
                part.type === "text" ? (
                  <p key={index} className="leading-relaxed">
                    {part.text}
                  </p>
                ) : null
              )}
            </div>
          </div>
        ))}
      </CardContent>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (input.trim()) {
            sendMessage({ text: input });
            setInput("");
          }
        }}
        className="flex items-center border-t border-gray-700 p-3"
      >
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={status !== "ready"}
          placeholder="Digite sua mensagem..."
          className="flex-1 mr-2 text-white"
        />
        <Button type="submit" disabled={status !== "ready"} size="icon">
          <Send className="w-5 h-5" />
        </Button>
      </form>
    </Card>
  );
}
