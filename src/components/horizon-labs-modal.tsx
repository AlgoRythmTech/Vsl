"use client"

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Code, Loader2, PlayCircle, Sparkles } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { generateCodeSnippet } from '@/ai/flows/code-generation-demo';
import { siteConfig } from '@/config/site';

function CodeGenerationWidget() {
  const [prompt, setPrompt] = useState('Create a React button component');
  const [generatedCode, setGeneratedCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsLoading(true);
    setGeneratedCode('');
    try {
      // Simulate streaming
      const mockCode = `
import React from 'react';

const MyButton = ({ children, onClick }) => {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: '#00C2B3',
        color: '#0B2140',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
      }}
    >
      {children}
    </button>
  );
};

export default MyButton;
      `;
      
      let streamedCode = '';
      for (let i = 0; i < mockCode.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 5));
        streamedCode += mockCode[i];
        setGeneratedCode(streamedCode);
      }
    } catch (error) {
      console.error('Error generating code:', error);
      setGeneratedCode('// Sorry, something went wrong.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-4 rounded-lg border p-4">
      <div className="space-y-2">
        <Label htmlFor="code-prompt">AI Prompt</Label>
        <Textarea
          id="code-prompt"
          placeholder="e.g., Create a React button component"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <Button onClick={handleGenerate} disabled={isLoading} className="w-full">
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Generate Code
        </Button>
      </div>
      {generatedCode && (
        <div className="mt-4">
          <Label>Generated Code</Label>
          <div className="mt-2 relative rounded-md bg-muted p-4 font-mono text-xs max-h-48 overflow-auto">
            <pre><code>{generatedCode}</code></pre>
          </div>
        </div>
      )}
    </div>
  );
}


export function HorizonLabsModal() {
  const demoVideoThumbnail = PlaceHolderImages.find(img => img.id === 'demo-video-thumbnail');
  
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <Code className="mr-2 h-4 w-4" />
          Horizon Labs
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">
            Inside Horizon Labs
          </DialogTitle>
          <DialogDescription>
            A glimpse into the AI-powered development platform.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4">
          <div className="space-y-6">
            <div>
              <h3 className="font-headline font-semibold text-lg mb-2">Product Overview</h3>
              <p className="text-sm text-muted-foreground">
                Horizon Labs is an integrated platform that empowers developers to build, test, and deploy applications with unprecedented speed and quality. By leveraging cutting-edge AI, we automate repetitive tasks and provide intelligent assistance throughout the development lifecycle.
              </p>
            </div>
            
            {demoVideoThumbnail && (
                <div className="relative rounded-lg overflow-hidden group">
                <Image
                    src={demoVideoThumbnail.imageUrl}
                    alt={demoVideoThumbnail.description}
                    width={1280}
                    height={720}
                    className="aspect-video object-cover"
                    data-ai-hint={demoVideoThumbnail.imageHint}
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <PlayCircle className="h-16 w-16 text-white/80 group-hover:text-white group-hover:scale-110 transition-transform" />
                </div>
                </div>
            )}

            <div>
              <h3 className="font-headline font-semibold text-lg mb-2">Code Generation Demo</h3>
              <CodeGenerationWidget />
            </div>

          </div>
          <div className="space-y-6">
            <div className="rounded-lg border p-6">
              <h3 className="font-headline font-semibold text-lg mb-4">Request a Pilot</h3>
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="Ada Lovelace" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Work Email</Label>
                  <Input id="email" type="email" placeholder="ada@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="organization">Organization</Label>
                  <Input id="organization" placeholder="Your Company" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="use-case">Tell us about your use case</Label>
                  <Textarea id="use-case" placeholder="We want to build..." />
                </div>
                <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Submit Request</Button>
              </form>
            </div>
            <div className="text-center text-sm text-muted-foreground">
              Built with ❤️ by{' '}
              <a href={siteConfig.url} target="_blank" rel="noopener noreferrer" className="underline font-semibold">
                AlgoRythm Horizon Labs
              </a>.
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
