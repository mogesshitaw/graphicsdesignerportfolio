import React from "react";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-20 text-center">
      <div className="max-w-md mx-auto space-y-6">
        <div className="text-8xl font-black text-accent tracking-tighter">
          404
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-primary">Page Not Found</h1>
          <p className="text-neutral-600 text-sm">
            The design page or project case study you are looking for doesn&apos;t
            exist or has been relocated.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <Button href="/" variant="primary" size="md">
            Return Home
          </Button>
          <Button href="/portfolio" variant="outline" size="md">
            Browse Portfolio
          </Button>
        </div>
      </div>
    </div>
  );
}
