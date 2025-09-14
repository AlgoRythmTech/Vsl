"use client";

import { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Loader2, Send, Sparkles, User, X } from "lucide-react";
import { cn } from '@/lib/utils';
import { askAssistant } from '@/ai/flows/assistant-flow';

type Message = {
    role: 'user' | 'assistant';
    content: string;
}

export function HorizonAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({
                top: scrollAreaRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    }, [messages]);


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await askAssistant({ query: input });
            const assistantMessage: Message = { role: 'assistant', content: response.answer };
            setMessages(prev => [...prev, assistantMessage]);
        } catch (error) {
            console.error("Error asking assistant:", error);
            const errorMessage: Message = { role: 'assistant', content: "Sorry, I encountered an error. Please try again." };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) {
        return (
            <Button
                className="fixed bottom-4 right-4 rounded-full w-16 h-16 shadow-lg"
                onClick={() => setIsOpen(true)}
            >
                <Bot className="h-8 w-8" />
                <span className="sr-only">Open Horizon Assistant</span>
            </Button>
        );
    }

    return (
        <Card className="fixed bottom-4 right-4 w-96 h-[600px] shadow-2xl flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-2">
                    <Sparkles className="h-6 w-6 text-accent" />
                    <CardTitle className="font-headline">Horizon Assistant</CardTitle>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                    <X className="h-4 w-4" />
                </Button>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0">
                <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
                    <div className="space-y-4">
                        {messages.length === 0 && (
                             <div className="text-center text-muted-foreground p-8">
                                <Bot className="h-10 w-10 mx-auto mb-4" />
                                <p className="font-semibold">Welcome!</p>
                                <p className="text-sm">How can I help you today? You can ask me to book a demo!</p>
                            </div>
                        )}
                        {messages.map((message, index) => (
                            <div key={index} className={cn("flex gap-2", message.role === 'user' ? 'justify-end' : 'justify-start')}>
                                {message.role === 'assistant' && <Bot className="h-6 w-6 text-accent flex-shrink-0" />}
                                <div className={cn("rounded-lg px-3 py-2 max-w-[80%]", message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                                    <p className="text-sm">{message.content}</p>
                                </div>
                                {message.role === 'user' && <User className="h-6 w-6 flex-shrink-0" />}
                            </div>
                        ))}
                         {isLoading && (
                            <div className="flex justify-start gap-2">
                                <Bot className="h-6 w-6 text-accent flex-shrink-0" />
                                <div className="rounded-lg px-3 py-2 bg-muted">
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                </div>
                            </div>
                        )}
                    </div>
                </ScrollArea>
                <div className="p-4 border-t">
                    <form onSubmit={handleSubmit} className="flex gap-2">
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask me anything..."
                            disabled={isLoading}
                        />
                        <Button type="submit" disabled={isLoading || !input.trim()}>
                            <Send className="h-4 w-4" />
                        </Button>
                    </form>
                </div>
            </CardContent>
        </Card>
    );
}
