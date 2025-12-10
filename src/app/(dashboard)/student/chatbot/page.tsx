import { ChatbotClient } from "@/components/student/chatbot-client";

export default function ChatbotPage() {
    return (
        <div className="h-[calc(100vh-10rem)]">
            <h2 className="text-2xl font-bold tracking-tight mb-4">Course Assistant Chatbot</h2>
            <p className="text-muted-foreground mb-4">
                Have a question about your courses? Ask the AI assistant!
            </p>
            <ChatbotClient />
        </div>
    );
}
