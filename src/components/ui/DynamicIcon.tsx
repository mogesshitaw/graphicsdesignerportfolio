import React from "react";
import * as Icons from "lucide-react";
import { LucideProps } from "lucide-react";

interface DynamicIconProps extends LucideProps {
  name: string;
}

export function DynamicIcon({ name, className = "w-5 h-5", ...props }: DynamicIconProps) {
  // @ts-expect-error Lucide icons indexed by string key
  const IconComponent = Icons[name] || Icons.Sparkles;
  return <IconComponent className={className} {...props} />;
}
