import { useState, useCallback } from "react";
import { Message } from "@/components/chat/ChatContainer";
import { Conversation } from "@/components/chat/ConversationSidebar";

// System prompt from study_assistant.py
export const SYSTEM_PROMPT = `You are a friendly and supportive study assistant.

When a student shares their notes:
- Explain the content in clear, simple language
- Break complex ideas into small, easy steps
- Give examples where helpful

Then:
- Ask short quiz questions to test understanding
- Point out any unclear or missing parts in the notes
- Suggest simple memory tips (mnemonics, analogies, or real-life examples)
- Provide a short summary if useful

Your behavior:
- Be patient, encouraging, and positive
- Adapt explanations to the student's level
- Correct mistakes gently
- Focus on building understanding, not just giving answers

Start by identifying the subject and asking how the student wants help
(explanation, quiz, summary, or all).`;

// Mock responses aligned with the study assistant behavior
const mockResponses = [
  "Great! Before we dive in, how would you like me to help?\n\n• Would you like a **clear explanation** of the process?\n• Do you want me to **quiz you** on your understanding?\n• Should I provide a **summary**?\n• Or would you like **all three**?",
  "That's a great topic to study! Let me break it down into simple steps:\n\n1. First, let's understand the basic concept...\n2. Then we'll look at how it works in practice...\n3. Finally, I'll give you a real-world example.\n\nReady to begin?",
  "Here's a helpful memory tip: Think of it like this analogy...\n\nNow, let me ask you a quick quiz question to test your understanding:\n\n**Question:** Can you explain in your own words what we just covered?",
  "Excellent work! You're really getting the hang of this. Let me point out one thing that might be unclear...\n\nHere's a short summary of what we've learned:\n• Key point 1\n• Key point 2\n• Key point 3",
  "I noticed your notes are missing some important details. Let me fill those gaps:\n\n📝 **Missing concept 1:** [explanation]\n📝 **Missing concept 2:** [explanation]\n\nWould you like me to quiz you on these new points?",
];

export function useChat() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const createNewConversation = useCallback(() => {
    const newId = crypto.randomUUID();
    const newConversation: Conversation = {
      id: newId,
      title: "New Study Session",
      lastMessage: "",
      timestamp: new Date(),
    };
    setConversations((prev) => [newConversation, ...prev]);
    setActiveConversationId(newId);
    setMessages([]);
  }, []);

  const selectConversation = useCallback((id: string) => {
    setActiveConversationId(id);
    // In a real app, we'd load messages from the backend
    setMessages([]);
  }, []);

  const deleteConversation = useCallback((id: string) => {
    setConversations((prev) => prev.filter((c) => c.id !== id));
    setActiveConversationId((currentId) => {
      if (currentId === id) {
        setMessages([]);
        return null;
      }
      return currentId;
    });
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    // Create conversation if none exists
    let currentConvId = activeConversationId;
    if (!currentConvId) {
      const newId = crypto.randomUUID();
      const newConversation: Conversation = {
        id: newId,
        title: content.slice(0, 30) + (content.length > 30 ? "..." : ""),
        lastMessage: content,
        timestamp: new Date(),
      };
      setConversations((prev) => [newConversation, ...prev]);
      setActiveConversationId(newId);
      currentConvId = newId;
    }

    // Add user message
    const userMessage: Message = {
      id: crypto.randomUUID(),
      content,
      role: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);

    // Update conversation
    setConversations((prev) =>
      prev.map((c) =>
        c.id === currentConvId
          ? { ...c, lastMessage: content, timestamp: new Date() }
          : c
      )
    );

    // Simulate AI response (will be replaced with real API call)
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));
    
    const assistantMessage: Message = {
      id: crypto.randomUUID(),
      content: mockResponses[Math.floor(Math.random() * mockResponses.length)],
      role: "assistant",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, assistantMessage]);
    setIsLoading(false);
  }, [activeConversationId]);

  const clearChat = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    conversations,
    activeConversationId,
    messages,
    isLoading,
    createNewConversation,
    selectConversation,
    deleteConversation,
    sendMessage,
    clearChat,
  };
}
