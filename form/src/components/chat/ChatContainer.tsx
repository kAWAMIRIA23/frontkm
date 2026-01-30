import { useRef, useEffect } from "react";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BookOpen, Sparkles, Brain, HelpCircle, FileText, Lightbulb } from "lucide-react";

export interface Message {
  id: string;
  content: string;
  role: "user" | "assistant";
  timestamp: Date;
}

interface ChatContainerProps {
  messages: Message[];
  onSendMessage: (message: string) => void;
  isLoading?: boolean;
}

export function ChatContainer({ messages, onSendMessage, isLoading = false }: ChatContainerProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Chat Header */}
      <div className="border-b border-border bg-card px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">AI Study Assistant</h1>
            <p className="text-sm text-muted-foreground">Your friendly study companion</p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 px-4" ref={scrollRef}>
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mb-4">
              <Sparkles className="w-8 h-8 text-accent-foreground" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Welcome to AI Study Assistant!</h2>
            <p className="text-muted-foreground max-w-md mb-6">
              Share your notes or describe the topic you're studying. I'll help you understand concepts, 
              quiz you, and provide memory tips!
            </p>
            
            {/* Features from README */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-2xl mb-8">
              <FeatureChip icon={Brain} label="Clear Explanations" />
              <FeatureChip icon={HelpCircle} label="Interactive Quizzes" />
              <FeatureChip icon={FileText} label="Summaries" />
              <FeatureChip icon={Lightbulb} label="Memory Tips" />
              <FeatureChip icon={BookOpen} label="Note Feedback" />
              <FeatureChip icon={Sparkles} label="Patient & Encouraging" />
            </div>

            {/* Help type suggestions from README */}
            <p className="text-sm text-muted-foreground mb-4">Choose how I can help you:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
              <SuggestionCard
                title="Explain a topic"
                description="Get clear, simple explanations"
                onClick={() => onSendMessage("I'm studying photosynthesis for biology class. Can you explain it simply?")}
              />
              <SuggestionCard
                title="Quiz me"
                description="Test your understanding"
                onClick={() => onSendMessage("Can you quiz me on my understanding of the water cycle?")}
              />
              <SuggestionCard
                title="Summarize notes"
                description="Get concise summaries"
                onClick={() => onSendMessage("Can you provide a summary of the key concepts in cellular respiration?")}
              />
              <SuggestionCard
                title="All of the above"
                description="Explanation, quiz & summary"
                onClick={() => onSendMessage("I'm studying Newton's laws of motion. Can you explain, quiz me, and provide a summary?")}
              />
            </div>
          </div>
        ) : (
          <div className="py-4 space-y-2">
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                content={message.content}
                role={message.role}
                timestamp={message.timestamp}
              />
            ))}
            {isLoading && (
              <div className="flex gap-3 p-4">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-accent-foreground" />
                </div>
                <div className="bg-card border border-border rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </ScrollArea>

      {/* Input Area */}
      <ChatInput 
        onSend={onSendMessage} 
        isLoading={isLoading} 
        placeholder="Share your notes or ask for help with a subject..."
      />
    </div>
  );
}

interface FeatureChipProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}

function FeatureChip({ icon: Icon, label }: FeatureChipProps) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-card border border-border text-sm">
      <Icon className="w-4 h-4 text-primary" />
      <span className="text-foreground">{label}</span>
    </div>
  );
}

interface SuggestionCardProps {
  title: string;
  description: string;
  onClick: () => void;
}

function SuggestionCard({ title, description, onClick }: SuggestionCardProps) {
  return (
    <button
      onClick={onClick}
      className="p-4 rounded-xl border border-border bg-card hover:bg-accent/50 transition-colors text-left group"
    >
      <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </button>
  );
}
