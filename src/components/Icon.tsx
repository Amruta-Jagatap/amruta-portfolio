import React from 'react';
import * as LucideIcons from 'lucide-react';

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function Icon({ name, className = '', size = 20 }: IconProps) {
  // Safe mapping of string names to Lucide icons
  const LucideIcon = (LucideIcons as any)[name];
  
  if (!LucideIcon) {
    // Return a fallback code icon if name not found
    const Fallback = LucideIcons.Code2;
    return <Fallback className={className} size={size} />;
  }
  
  return <LucideIcon className={className} size={size} />;
}
