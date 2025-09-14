"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles } from 'lucide-react';
import { generateCodeSnippet } from '@/ai/flows/code-generation-demo';

export default function CodeGenerationPage() {
    const [prompt, setPrompt] = useState('Create a full-width hero section with a centered title, subtitle, and two CTA buttons using Tailwind CSS and React.');
    const [generatedCode, setGeneratedCode] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleGenerate = async () => {
        if (!prompt) return;
        setIsLoading(true);
        setGeneratedCode('');
        try {
            const { codeSnippet } = await generateCodeSnippet({ prompt });
            setGeneratedCode(codeSnippet);
        } catch (error) {
            console.error('Error generating code:', error);
            setGeneratedCode('// Sorry, something went wrong while generating the code.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 md:px-6 py-16 sm:py-24">
            <div className="text-center max-w-3xl mx-auto">
                <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    Code Generation Demo
                </h1>
                <p className="mt-6 text-lg text-muted-foreground">
                    Describe a UI component or function in plain English, and watch our AI bring it to life. This demo uses a live Genkit flow to generate code.
                </p>
            </div>

            <div className="mt-12 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <Label htmlFor="code-prompt" className="text-lg font-headline">Your Prompt</Label>
                    <Textarea
                        id="code-prompt"
                        placeholder="e.g., Create a responsive pricing table with three tiers"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        rows={8}
                    />
                    <Button onClick={handleGenerate} disabled={isLoading} className="w-full text-lg py-6">
                        {isLoading ? (
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        ) : (
                            <Sparkles className="mr-2 h-5 w-5" />
                        )}
                        Generate Code
                    </Button>
                </div>
                <div className="space-y-4">
                    <Label className="text-lg font-headline">Generated Code</Label>
                    <div className="relative rounded-md bg-muted p-4 font-mono text-xs h-[284px] overflow-auto border">
                        <pre><code className={isLoading ? 'opacity-50' : ''}>{generatedCode}</code></pre>
                         {isLoading && !generatedCode && (
                            <div className="absolute inset-0 flex items-center justify-center bg-muted/50">
                                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
