"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import Tabs, { TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";

interface CodePreviewProps {
  html?: string;
  css?: string;
  javascript?: string;
  react?: string;
}

export default function CodePreview({
  html,
  css,
  javascript,
  react,
}: CodePreviewProps) {
  const [copiedTab, setCopiedTab] = useState<string | null>(null);

  const copyToClipboard = async (code: string, tab: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedTab(tab);
      setTimeout(() => setCopiedTab(null), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const tabs = [
    { id: "html", label: "HTML", code: html },
    { id: "css", label: "CSS", code: css },
    { id: "javascript", label: "JavaScript", code: javascript },
    { id: "react", label: "React", code: react },
  ].filter((tab) => tab.code);

  if (tabs.length === 0) return null;

  return (
    <div className="rounded-lg border border-toss-gray-200 bg-white overflow-hidden">
      <Tabs defaultValue={tabs[0].id} className="w-full">
        <div className="flex items-center justify-between border-b border-toss-gray-200 bg-toss-gray-50 px-4 py-2">
          <TabsList>
            {tabs.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {tabs.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} className="mt-0">
            <div className="relative">
              <button
                onClick={() => copyToClipboard(tab.code!, tab.id)}
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-toss-gray-800 text-white hover:bg-toss-gray-700 transition-colors z-10"
                aria-label="Copy code"
              >
                {copiedTab === tab.id ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
              <pre className="overflow-x-auto bg-toss-gray-900 p-4 text-sm">
                <code className="text-toss-gray-100 font-mono">{tab.code}</code>
              </pre>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
