import { cn } from "@/lib/utils";
import { GraduationCap, User } from "lucide-react";

interface ChatMessageProps {
  content: string;
  role: "user" | "assistant";
  timestamp?: Date;
}

export function ChatMessage({ content, role, timestamp }: ChatMessageProps) {
  const isUser = role === "user";

  // Simple markdown-like formatting for bold and bullet points
  const formatContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      // Handle bullet points
      if (line.startsWith('• ') || line.startsWith('- ')) {
        const bulletContent = line.slice(2);
        return (
          <div key={i} className="flex gap-2 ml-2">
            <span className="text-primary">•</span>
            <span>{formatInlineStyles(bulletContent)}</span>
          </div>
        );
      }
      // Handle numbered lists
      const numberedMatch = line.match(/^(\d+)\.\s/);
      if (numberedMatch) {
        const listContent = line.slice(numberedMatch[0].length);
        return (
          <div key={i} className="flex gap-2 ml-2">
            <span className="text-primary font-medium">{numberedMatch[1]}.</span>
            <span>{formatInlineStyles(listContent)}</span>
          </div>
        );
      }
      // Regular line
      if (line.trim() === '') {
        return <div key={i} className="h-2" />;
      }
      return <p key={i}>{formatInlineStyles(line)}</p>;
    });
  };

  // Format **bold** text
  const formatInlineStyles = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div
      className={cn(
        "flex gap-3 p-4 rounded-lg",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      <div
        className={cn(
          "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
          isUser ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"
        )}
      >
        {isUser ? <User className="w-4 h-4" /> : <GraduationCap className="w-4 h-4" />}
      </div>
      <div
        className={cn(
          "flex flex-col max-w-[80%] space-y-1",
          isUser ? "items-end" : "items-start"
        )}
      >
        <div
          className={cn(
            "px-4 py-3 rounded-2xl text-sm leading-relaxed",
            isUser
              ? "bg-primary text-primary-foreground rounded-br-md"
              : "bg-card text-card-foreground rounded-bl-md border border-border"
          )}
        >
          <div className="space-y-1">
            {formatContent(content)}
          </div>
        </div>
        {timestamp && (
          <span className="text-xs text-muted-foreground px-1">
            {timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
        )}
      </div>
    </div>
  );
}
