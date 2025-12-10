'use client';

import { useState } from 'react';
import { studentCourseAssistanceChatbot, type StudentCourseAssistanceChatbotOutput } from '@/ai/flows/student-course-assistance-chatbot';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Send, Loader2, Bot, User, Youtube, Book, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

type Resource = NonNullable<StudentCourseAssistanceChatbotOutput['resources']>[number];

interface Message {
  sender: 'user' | 'bot';
  text: string;
  resources?: Resource[];
}

const resourceIcons: Record<Resource['type'], React.ReactNode> = {
  video: <Youtube className="h-4 w-4 text-red-500" />,
  article: <FileText className="h-4 w-4" />,
  book: <Book className="h-4 w-4" />,
};


export function ChatbotClient() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await studentCourseAssistanceChatbot({
        question: input,
        courseName: 'General Inquiry', // This could be dynamic in a real app
        studentId: 'student123',
      });
      const botMessage: Message = { sender: 'bot', text: response.answer, resources: response.resources };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Chatbot Error',
        description: 'Could not get a response from the assistant. Please try again.',
        variant: 'destructive',
      });
      // Optionally remove the user's message if the bot fails to respond
      // setMessages(prev => prev.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full rounded-lg border bg-card text-card-foreground shadow-sm">
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={cn(
                'flex items-start gap-3',
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.sender === 'bot' && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    <Bot className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-xs md:max-w-md lg:max-w-lg rounded-lg p-3 text-sm',
                  message.sender === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary'
                )}
              >
                <p className="whitespace-pre-wrap">{message.text}</p>
                 {message.resources && message.resources.length > 0 && (
                  <div className='mt-4'>
                    <h4 className="font-semibold mb-2 text-xs uppercase tracking-wider">Further Reading:</h4>
                    <div className="space-y-2">
                        {message.resources.map((resource, rIndex) => (
                             <Button key={rIndex} asChild variant="outline" className="w-full justify-start gap-2 h-auto py-2">
                                <Link href={resource.url} target="_blank" rel="noopener noreferrer">
                                    {resourceIcons[resource.type] || <FileText className="h-4 w-4" />}
                                    <span className="truncate flex-1 text-left">{resource.title}</span>
                                </Link>
                            </Button>
                        ))}
                    </div>
                  </div>
                )}
              </div>
              {message.sender === 'user' && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                     <User className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-3 justify-start">
                 <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    <Bot className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-secondary rounded-lg p-3 flex items-center">
                    <Loader2 className="h-5 w-5 animate-spin"/>
                </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="border-t p-4">
        <div className="flex items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSend()}
            placeholder="Type your question..."
            disabled={isLoading}
          />
          <Button onClick={handleSend} disabled={isLoading || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
