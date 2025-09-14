"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Send, FileText, Sparkles } from 'lucide-react';
import { ragProvenanceDemo, RagProvenanceDemoOutput } from '@/ai/flows/rag-provenance-demo';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function RagProvenancePage() {
    const [query, setQuery] = useState('What does AlgoRythm Tech specialize in?');
    const [result, setResult] = useState<RagProvenanceDemoOutput | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query) return;
        setIsLoading(true);
        setResult(null);
        try {
            const output = await ragProvenanceDemo({ query });
            setResult(output);
        } catch (error) {
            console.error('Error in RAG demo:', error);
            setResult({ answer: 'Sorry, an error occurred while fetching the answer.', citations: [] });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 md:px-6 py-16 sm:py-24">
            <div className="text-center max-w-3xl mx-auto">
                <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    RAG & Provenance Demo
                </h1>
                <p className="mt-6 text-lg text-muted-foreground">
                    Ask a question about our dummy documents. Our AI will provide an answer and cite the sources it used, demonstrating Retrieval-Augmented Generation and answer provenance.
                </p>
            </div>

            <div className="mt-12 max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-1 space-y-4">
                        <h3 className="font-headline text-lg font-semibold">Dummy Documents</h3>
                        <div className="space-y-3">
                            <Card>
                                <CardHeader className="p-4">
                                    <CardTitle className="text-sm flex items-center gap-2"><FileText className="h-4 w-4" /> Document 1</CardTitle>
                                </CardHeader>
                                <CardContent className="p-4 pt-0 text-xs text-muted-foreground">
                                    Horizon Labs is the R&D engine of AlgoRythm Tech.
                                </CardContent>
                            </Card>
                             <Card>
                                <CardHeader className="p-4">
                                    <CardTitle className="text-sm flex items-center gap-2"><FileText className="h-4 w-4" /> Document 2</CardTitle>
                                </CardHeader>
                                <CardContent className="p-4 pt-0 text-xs text-muted-foreground">
                                    AlgoRythm Tech specializes in training and fine-tuning foundation models and scalable GPU/TPU infrastructure.
                                </CardContent>
                            </Card>
                             <Card>
                                <CardHeader className="p-4">
                                    <CardTitle className="text-sm flex items-center gap-2"><FileText className="h-4 w-4" /> Document 3</CardTitle>
                                </CardHeader>
                                <CardContent className="p-4 pt-0 text-xs text-muted-foreground">
                                   We build intelligent agents powered by our models.
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    <div className="md:col-span-2 space-y-6">
                        <div>
                            <form onSubmit={handleSubmit} className="flex items-center gap-2">
                                <Input
                                    id="rag-query"
                                    type="text"
                                    placeholder="Ask a question..."
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    className="flex-grow"
                                />
                                <Button type="submit" disabled={isLoading}>
                                    {isLoading ? (
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                    ) : (
                                        <Send className="h-4 w-4" />
                                    )}
                                    <span className="sr-only">Submit</span>
                                </Button>
                            </form>
                        </div>
                        
                        <div className="rounded-lg border p-6 min-h-[250px] flex flex-col justify-center">
                            {isLoading && (
                                <div className="text-center text-muted-foreground">
                                    <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
                                    <p>Thinking...</p>
                                </div>
                            )}
                            {!isLoading && !result && (
                                <div className="text-center text-muted-foreground">
                                    <Sparkles className="h-8 w-8 mx-auto mb-2" />
                                    <p>Your answer will appear here.</p>
                                </div>
                            )}
                            {result && (
                                <div className="space-y-4">
                                    <p className="text-foreground leading-relaxed">{result.answer}</p>
                                    {result.citations.length > 0 && (
                                        <div>
                                            <h4 className="text-sm font-semibold mb-2">Sources:</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {result.citations.map((citation, index) => (
                                                    <Badge key={index} variant="secondary">{citation}</Badge>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
