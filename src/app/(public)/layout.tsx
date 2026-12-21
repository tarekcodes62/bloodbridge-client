import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import ChatbotWidget from '@/components/chatbot/chatbot-widget';

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <ChatbotWidget />
    </>
  );
}
