import React from 'react';
import * as Icons from 'lucide-react';

interface DynamicIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function DynamicIcon({ name, className = '', size }: DynamicIconProps) {
  // Safe dynamic look-up
  const IconComponent = (Icons as any)[name];

  if (!IconComponent) {
    // Elegant fallback icon
    return <Icons.Sparkles className={className} size={size} />;
  }

  return <IconComponent className={className} size={size} />;
}
