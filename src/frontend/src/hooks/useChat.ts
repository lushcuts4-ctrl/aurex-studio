import { createActor } from "@/backend";
import { useActor as useActorBase } from "@caffeineai/core-infrastructure";
import { useCallback, useState } from "react";

type CA = typeof createActor;

function useActorLocal() {
  return useActorBase<ReturnType<CA>>(
    createActor as Parameters<typeof useActorBase<ReturnType<CA>>>[0],
  );
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

const WELCOME_MESSAGE =
  "Hi! I'm **Aurex AI**, your studio assistant. Ask me anything about our services, pricing, or creative process. ✨";

const FALLBACK_ERROR =
  "I'm having trouble connecting right now. Please reach us directly on WhatsApp at **+91 8303403819** or Instagram **@official.aurexstudio**";

export function useChat() {
  const { actor } = useActorLocal();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: WELCOME_MESSAGE,
      timestamp: Date.now(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isLoading) return;

      const userMessage: ChatMessage = {
        role: "user",
        content: content.trim(),
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);

      try {
        let reply: string;
        if (actor) {
          reply = await (
            actor as unknown as { chat: (msg: string) => Promise<string> }
          ).chat(content.trim());
        } else {
          reply = getLocalReply(content.trim());
        }
        const assistantMessage: ChatMessage = {
          role: "assistant",
          content: reply,
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch {
        const errMsg: ChatMessage = {
          role: "assistant",
          content: FALLBACK_ERROR,
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, errMsg]);
      } finally {
        setIsLoading(false);
      }
    },
    [actor, isLoading],
  );

  const clearChat = useCallback(() => {
    setMessages([
      {
        role: "assistant",
        content: WELCOME_MESSAGE,
        timestamp: Date.now(),
      },
    ]);
  }, []);

  return { messages, isLoading, sendMessage, clearChat };
}

function getLocalReply(message: string): string {
  const msg = message.toLowerCase();

  if (
    msg.includes("price") ||
    msg.includes("cost") ||
    msg.includes("rate") ||
    msg.includes("pricing")
  ) {
    return "Our pricing varies based on the project scope:\n\n• **Cinematic Reels** — Starting ₹1,500\n• **YouTube Videos** — Starting ₹2,000\n• **Advertisements** — Starting ₹3,000\n• **Brand Films** — Custom quote\n• **Wedding Edits** — Available on request\n\nContact us at +91 8303403819 for a custom quote!";
  }
  if (
    msg.includes("turnaround") ||
    msg.includes("delivery") ||
    msg.includes("time") ||
    msg.includes("how long")
  ) {
    return "Our typical turnaround times:\n\n• **Short Reels (under 60s)** — 24–48 hours\n• **YouTube Videos** — 2–4 days\n• **Advertisements** — 3–5 days\n• **Brand Films** — 5–7 days\n• **Rush delivery** available on request\n\nWe prioritize quality while meeting your deadlines!";
  }
  if (
    msg.includes("service") ||
    msg.includes("what do you") ||
    msg.includes("offer") ||
    msg.includes("edit")
  ) {
    return "Aurex Studio offers premium cinematic video editing services:\n\n🎬 **Cinematic Reels** — Instagram/YouTube shorts with film-grade grading\n📺 **YouTube Content** — Long-form videos, vlogs, documentaries\n📣 **Advertisements** — Brand commercials and promotional content\n💒 **Wedding Films** — Timeless cinematic wedding edits (on request)\n🎭 **Brand Films** — Corporate and product films\n\nPowered by Adobe Premiere Pro, After Effects & DaVinci Resolve.";
  }
  if (
    msg.includes("contact") ||
    msg.includes("reach") ||
    msg.includes("whatsapp") ||
    msg.includes("call") ||
    msg.includes("email")
  ) {
    return "You can reach Aurex Studio through:\n\n📱 **WhatsApp/Call** — +91 8303403819\n📧 **Email** — official.aurexstudio@gmail.com\n📸 **Instagram** — @official.aurexstudio\n\n📍 **Location** — Near Khadim Rasool, Loha Mandi, Brahmnipura, Bahraich, UP 271801\n\n🕗 **Hours** — Open until 8:30 PM";
  }
  if (
    msg.includes("experience") ||
    msg.includes("years") ||
    msg.includes("project") ||
    msg.includes("client")
  ) {
    return "Aurex Studio has been crafting cinematic stories with:\n\n✨ **100+** projects delivered\n👥 **50+** happy clients\n⭐ **3+** years of experience\n\nWe serve influencers, celebrities, and modern brands — combining technical mastery with a deep understanding of digital trends.";
  }
  if (
    msg.includes("hello") ||
    msg.includes("hi") ||
    msg.includes("hey") ||
    msg.includes("namaste")
  ) {
    return "Namaste! 🙏 Welcome to Aurex Studio — your destination for elite cinematic video editing.\n\nI can help you with:\n• Our services & pricing\n• Turnaround times\n• How to get started\n• Contact information\n\nWhat would you like to know?";
  }
  if (
    msg.includes("tool") ||
    msg.includes("software") ||
    msg.includes("premiere") ||
    msg.includes("after effects") ||
    msg.includes("davinci")
  ) {
    return "Our industry-leading tech stack:\n\n🎬 **Adobe Premiere Pro** — Unmatched narrative flexibility for perfect pacing\n✨ **After Effects** — Mind-bending transitions & high-end motion graphics\n🎨 **DaVinci Resolve** — Professional-grade color grading for the big-screen look\n\nEvery project is treated with the same tools used on Hollywood productions.";
  }

  return "Thank you for reaching out to Aurex Studio! For detailed information, I'd recommend:\n\n📱 **WhatsApp us** — +91 8303403819 (quickest response)\n📧 **Email us** — official.aurexstudio@gmail.com\n\nOur team will be happy to assist you. Is there anything else I can help with?";
}
