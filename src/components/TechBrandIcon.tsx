import React from 'react';
import {
  Bot,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  Layers,
  Sparkles,
  Terminal,
  Workflow,
  Braces,
} from 'lucide-react';

interface TechBrandIconProps {
  iconKey: string;
  className?: string;
}

/**
 * Renders crisp monogram / Lucide icons for technical skills and floating constellation nodes.
 */
export const TechBrandIcon: React.FC<TechBrandIconProps> = ({
  iconKey,
  className = 'w-6 h-6',
}) => {
  switch (iconKey) {
    case 'python':
      return <Terminal className={className} />;
    case 'c':
      return (
        <span className="font-display font-bold text-lg leading-none select-none">
          C
        </span>
      );
    case 'java':
      return <Code2 className={className} />;
    case 'ai':
      return <Brain className={className} />;
    case 'ml':
      return <Cpu className={className} />;
    case 'genai':
      return <Sparkles className={className} />;
    case 'agentic':
      return <Bot className={className} />;
    case 'html':
      return <FileCode2 className={className} />;
    case 'css':
      return <Layers className={className} />;
    case 'javascript':
      return <Braces className={className} />;
    case 'mysql':
      return <Database className={className} />;
    case 'git':
      return <GitBranch className={className} />;
    case 'github':
      return <Github className={className} />;
    case 'vscode':
      return <Globe className={className} />;
    case 'aws':
      return <Cloud className={className} />;
    default:
      return <Workflow className={className} />;
  }
};
