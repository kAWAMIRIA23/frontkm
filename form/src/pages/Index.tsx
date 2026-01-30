import { ChatContainer } from "@/components/chat/ChatContainer";
import { ConversationSidebar } from "@/components/chat/ConversationSidebar";
import { useChat } from "@/hooks/useChat";

const Index = () => {
  const {
    conversations,
    activeConversationId,
    messages,
    isLoading,
    createNewConversation,
    selectConversation,
    deleteConversation,
    sendMessage,
  } = useChat();

  return (
    <div className="flex h-screen w-full bg-background">
      <ConversationSidebar
        conversations={conversations}
        activeConversationId={activeConversationId ?? undefined}
        onSelectConversation={selectConversation}
        onNewConversation={createNewConversation}
        onDeleteConversation={deleteConversation}
      />
      <main className="flex-1 flex flex-col min-w-0">
        <ChatContainer
          messages={messages}
          onSendMessage={sendMessage}
          isLoading={isLoading}
        />
      </main>
    </div>
  );
};

export default Index;
