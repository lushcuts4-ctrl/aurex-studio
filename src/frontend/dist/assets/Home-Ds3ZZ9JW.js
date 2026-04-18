import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-ZBUK4wVs.js";
import { u as useActor, c as createActor, a as createLucideIcon, r as resolveElements, A as AnimatePresence, m as motion, F as Film } from "./proxy-CaE__vzk.js";
import { X, u as useProjects } from "./useProjects-BemaTbFB.js";
import { S as Sparkles } from "./sparkles-CpWFpcPg.js";
import { L as Layout, P as Play } from "./Layout-CGPnwd2e.js";
import { S as Star } from "./star-BYGhq2Ha.js";
function useActorLocal() {
  return useActor(
    createActor
  );
}
const WELCOME_MESSAGE = "Hi! I'm **Aurex AI**, your studio assistant. Ask me anything about our services, pricing, or creative process. ✨";
const FALLBACK_ERROR = "I'm having trouble connecting right now. Please reach us directly on WhatsApp at **+91 8303403819** or Instagram **@official.aurexstudio**";
function useChat() {
  const { actor } = useActorLocal();
  const [messages, setMessages] = reactExports.useState([
    {
      role: "assistant",
      content: WELCOME_MESSAGE,
      timestamp: Date.now()
    }
  ]);
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const sendMessage = reactExports.useCallback(
    async (content) => {
      if (!content.trim() || isLoading) return;
      const userMessage = {
        role: "user",
        content: content.trim(),
        timestamp: Date.now()
      };
      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);
      try {
        let reply;
        if (actor) {
          reply = await actor.chat(content.trim());
        } else {
          reply = getLocalReply(content.trim());
        }
        const assistantMessage = {
          role: "assistant",
          content: reply,
          timestamp: Date.now()
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch {
        const errMsg = {
          role: "assistant",
          content: FALLBACK_ERROR,
          timestamp: Date.now()
        };
        setMessages((prev) => [...prev, errMsg]);
      } finally {
        setIsLoading(false);
      }
    },
    [actor, isLoading]
  );
  const clearChat = reactExports.useCallback(() => {
    setMessages([
      {
        role: "assistant",
        content: WELCOME_MESSAGE,
        timestamp: Date.now()
      }
    ]);
  }, []);
  return { messages, isLoading, sendMessage, clearChat };
}
function getLocalReply(message) {
  const msg = message.toLowerCase();
  if (msg.includes("price") || msg.includes("cost") || msg.includes("rate") || msg.includes("pricing")) {
    return "Our pricing varies based on the project scope:\n\n• **Cinematic Reels** — Starting ₹1,500\n• **YouTube Videos** — Starting ₹2,000\n• **Advertisements** — Starting ₹3,000\n• **Brand Films** — Custom quote\n• **Wedding Edits** — Available on request\n\nContact us at +91 8303403819 for a custom quote!";
  }
  if (msg.includes("turnaround") || msg.includes("delivery") || msg.includes("time") || msg.includes("how long")) {
    return "Our typical turnaround times:\n\n• **Short Reels (under 60s)** — 24–48 hours\n• **YouTube Videos** — 2–4 days\n• **Advertisements** — 3–5 days\n• **Brand Films** — 5–7 days\n• **Rush delivery** available on request\n\nWe prioritize quality while meeting your deadlines!";
  }
  if (msg.includes("service") || msg.includes("what do you") || msg.includes("offer") || msg.includes("edit")) {
    return "Aurex Studio offers premium cinematic video editing services:\n\n🎬 **Cinematic Reels** — Instagram/YouTube shorts with film-grade grading\n📺 **YouTube Content** — Long-form videos, vlogs, documentaries\n📣 **Advertisements** — Brand commercials and promotional content\n💒 **Wedding Films** — Timeless cinematic wedding edits (on request)\n🎭 **Brand Films** — Corporate and product films\n\nPowered by Adobe Premiere Pro, After Effects & DaVinci Resolve.";
  }
  if (msg.includes("contact") || msg.includes("reach") || msg.includes("whatsapp") || msg.includes("call") || msg.includes("email")) {
    return "You can reach Aurex Studio through:\n\n📱 **WhatsApp/Call** — +91 8303403819\n📧 **Email** — official.aurexstudio@gmail.com\n📸 **Instagram** — @official.aurexstudio\n\n📍 **Location** — Near Khadim Rasool, Loha Mandi, Brahmnipura, Bahraich, UP 271801\n\n🕗 **Hours** — Open until 8:30 PM";
  }
  if (msg.includes("experience") || msg.includes("years") || msg.includes("project") || msg.includes("client")) {
    return "Aurex Studio has been crafting cinematic stories with:\n\n✨ **100+** projects delivered\n👥 **50+** happy clients\n⭐ **3+** years of experience\n\nWe serve influencers, celebrities, and modern brands — combining technical mastery with a deep understanding of digital trends.";
  }
  if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey") || msg.includes("namaste")) {
    return "Namaste! 🙏 Welcome to Aurex Studio — your destination for elite cinematic video editing.\n\nI can help you with:\n• Our services & pricing\n• Turnaround times\n• How to get started\n• Contact information\n\nWhat would you like to know?";
  }
  if (msg.includes("tool") || msg.includes("software") || msg.includes("premiere") || msg.includes("after effects") || msg.includes("davinci")) {
    return "Our industry-leading tech stack:\n\n🎬 **Adobe Premiere Pro** — Unmatched narrative flexibility for perfect pacing\n✨ **After Effects** — Mind-bending transitions & high-end motion graphics\n🎨 **DaVinci Resolve** — Professional-grade color grading for the big-screen look\n\nEvery project is treated with the same tools used on Hollywood productions.";
  }
  return "Thank you for reaching out to Aurex Studio! For detailed information, I'd recommend:\n\n📱 **WhatsApp us** — +91 8303403819 (quickest response)\n📧 **Email us** — official.aurexstudio@gmail.com\n\nOur team will be happy to assist you. Is there anything else I can help with?";
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$b = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$b);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$a = [
  [
    "path",
    {
      d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
      key: "l5xja"
    }
  ],
  ["path", { d: "M9 13a4.5 4.5 0 0 0 3-4", key: "10igwf" }],
  ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5", key: "105sqy" }],
  ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396", key: "ql3yin" }],
  ["path", { d: "M6 18a4 4 0 0 1-1.967-.516", key: "2e4loj" }],
  ["path", { d: "M12 13h4", key: "1ku699" }],
  ["path", { d: "M12 18h6a2 2 0 0 1 2 2v1", key: "105ag5" }],
  ["path", { d: "M12 8h8", key: "1lhi5i" }],
  ["path", { d: "M16 8V5a2 2 0 0 1 2-2", key: "u6izg6" }],
  ["circle", { cx: "16", cy: "13", r: ".5", key: "ry7gng" }],
  ["circle", { cx: "18", cy: "3", r: ".5", key: "1aiba7" }],
  ["circle", { cx: "20", cy: "21", r: ".5", key: "yhc1fs" }],
  ["circle", { cx: "20", cy: "8", r: ".5", key: "1e43v0" }]
];
const BrainCircuit = createLucideIcon("brain-circuit", __iconNode$a);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$9 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$9);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$8 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$8);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$7 = [
  [
    "path",
    {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ]
];
const Heart = createLucideIcon("heart", __iconNode$7);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  [
    "path",
    {
      d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
      key: "e79jfc"
    }
  ],
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }]
];
const Palette = createLucideIcon("palette", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  [
    "path",
    {
      d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
      key: "rib7q0"
    }
  ],
  [
    "path",
    {
      d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
      key: "1ymkrd"
    }
  ]
];
const Quote = createLucideIcon("quote", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",
      key: "1q2vi4"
    }
  ],
  ["path", { d: "m10 15 5-3-5-3z", key: "1jp15x" }]
];
const Youtube = createLucideIcon("youtube", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
const thresholds = {
  some: 0,
  all: 1
};
function inView(elementOrSelector, onStart, { root, margin: rootMargin, amount = "some" } = {}) {
  const elements = resolveElements(elementOrSelector);
  const activeIntersections = /* @__PURE__ */ new WeakMap();
  const onIntersectionChange = (entries) => {
    entries.forEach((entry) => {
      const onEnd = activeIntersections.get(entry.target);
      if (entry.isIntersecting === Boolean(onEnd))
        return;
      if (entry.isIntersecting) {
        const newOnEnd = onStart(entry.target, entry);
        if (typeof newOnEnd === "function") {
          activeIntersections.set(entry.target, newOnEnd);
        } else {
          observer.unobserve(entry.target);
        }
      } else if (typeof onEnd === "function") {
        onEnd(entry);
        activeIntersections.delete(entry.target);
      }
    });
  };
  const observer = new IntersectionObserver(onIntersectionChange, {
    root,
    rootMargin,
    threshold: typeof amount === "number" ? amount : thresholds[amount]
  });
  elements.forEach((element) => observer.observe(element));
  return () => observer.disconnect();
}
function useInView(ref, { root, margin, amount, once = false, initial = false } = {}) {
  const [isInView, setInView] = reactExports.useState(initial);
  reactExports.useEffect(() => {
    if (!ref.current || once && isInView)
      return;
    const onEnter = () => {
      setInView(true);
      return once ? void 0 : () => setInView(false);
    };
    const options = {
      root: root && root.current || void 0,
      margin,
      amount
    };
    return inView(ref.current, onEnter, options);
  }, [root, ref, margin, once, amount]);
  return isInView;
}
function renderLine(line, li) {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, pi) => {
    const k = `${li}-${pi}`;
    if (part.startsWith("**") && part.endsWith("**")) {
      return /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "font-semibold text-accent", children: part.slice(2, -2) }, k);
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: part }, k);
  });
}
function MessageContent({ content }) {
  const lines = content.split("\n");
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "leading-relaxed", children: lines.map((line, li) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
    li > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
    renderLine(line, li)
  ] }, line + String(li))) });
}
const DOT_INDICES = [0, 1, 2];
function TypingDots() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 py-0.5 px-1", children: DOT_INDICES.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.span,
    {
      className: "w-2 h-2 rounded-full",
      style: { background: "oklch(0.72 0.16 54 / 0.8)" },
      animate: { opacity: [0.3, 1, 0.3], scale: [0.8, 1.15, 0.8] },
      transition: {
        duration: 1.2,
        repeat: Number.POSITIVE_INFINITY,
        delay: i * 0.22,
        ease: "easeInOut"
      }
    },
    i
  )) });
}
function GoldPulse() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.span,
    {
      className: "absolute inset-0 rounded-full",
      style: { border: "1px solid oklch(0.72 0.16 54 / 0.6)" },
      animate: { scale: [1, 1.65], opacity: [0.6, 0] },
      transition: {
        duration: 2,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeOut"
      }
    }
  );
}
const GOLD = "oklch(0.72 0.16 54)";
const GOLD_DIM = "oklch(0.72 0.16 54 / 0.5)";
const GOLD_BG = "oklch(0.72 0.16 54 / 0.12)";
const GOLD_BORDER = "oklch(0.72 0.16 54 / 0.28)";
function ChatWidget() {
  const [open, setOpen] = reactExports.useState(false);
  const [input, setInput] = reactExports.useState("");
  const [hasUnread, setHasUnread] = reactExports.useState(false);
  const messagesEndRef = reactExports.useRef(null);
  const inputRef = reactExports.useRef(null);
  const { messages, isLoading, sendMessage, clearChat } = useChat();
  const prevMsgCount = reactExports.useRef(messages.length);
  const openRef = reactExports.useRef(open);
  openRef.current = open;
  reactExports.useEffect(() => {
    var _a;
    const newCount = messages.length;
    if (!open && newCount > prevMsgCount.current) {
      const latest = messages[newCount - 1];
      if ((latest == null ? void 0 : latest.role) === "assistant") setHasUnread(true);
    }
    prevMsgCount.current = newCount;
    if (openRef.current) {
      (_a = messagesEndRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);
  reactExports.useEffect(() => {
    var _a;
    if (open) {
      setHasUnread(false);
      (_a = messagesEndRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        var _a2;
        return (_a2 = inputRef.current) == null ? void 0 : _a2.focus();
      }, 150);
    }
  }, [open]);
  function handleSend() {
    if (!input.trim() || isLoading) return;
    void sendMessage(input.trim());
    setInput("");
  }
  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }
  function handleContainerFocus(e) {
    e.currentTarget.style.borderColor = "oklch(0.72 0.16 54 / 0.45)";
    e.currentTarget.style.boxShadow = "0 0 0 3px oklch(0.72 0.16 54 / 0.09)";
  }
  function handleContainerBlur(e) {
    e.currentTarget.style.borderColor = "oklch(0.22 0 0 / 0.7)";
    e.currentTarget.style.boxShadow = "none";
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 28, scale: 0.94 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 28, scale: 0.94 },
        transition: { duration: 0.32, ease: [0.23, 1, 0.32, 1] },
        className: "w-80 sm:w-[22rem] rounded-2xl overflow-hidden",
        style: {
          background: "oklch(0.09 0 0 / 0.97)",
          backdropFilter: "blur(28px) saturate(1.6)",
          WebkitBackdropFilter: "blur(28px) saturate(1.6)",
          boxShadow: "0 36px 90px oklch(0 0 0 / 0.75), 0 0 0 1px oklch(0.72 0.16 54 / 0.28)"
        },
        "aria-label": "Aurex AI Chat",
        "data-ocid": "chat-widget",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "relative flex items-center justify-between px-4 py-3.5 border-b",
              style: {
                background: "linear-gradient(135deg, oklch(0.14 0.01 52 / 0.95) 0%, oklch(0.11 0 0) 100%)",
                borderColor: "oklch(0.72 0.16 54 / 0.22)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute left-0 top-0 bottom-0 w-0.5 rounded-l-2xl",
                    style: {
                      background: `linear-gradient(to bottom, ${GOLD}, ${GOLD_DIM})`
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-9 h-9 rounded-xl flex items-center justify-center",
                      style: {
                        background: `linear-gradient(135deg, ${GOLD_BG}, oklch(0.72 0.16 54 / 0.04))`,
                        border: `1px solid ${GOLD_BORDER}`,
                        boxShadow: "0 0 16px oklch(0.72 0.16 54 / 0.12)"
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(BrainCircuit, { className: "w-4 h-4", style: { color: GOLD } })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "text-sm font-semibold tracking-wide",
                        style: { color: "oklch(0.96 0 0)" },
                        children: "Aurex AI"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-0.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.div,
                        {
                          className: "w-1.5 h-1.5 rounded-full",
                          style: { background: "oklch(0.72 0.85 145)" },
                          animate: { opacity: [1, 0.4, 1] },
                          transition: {
                            duration: 2,
                            repeat: Number.POSITIVE_INFINITY
                          }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-[10px] font-medium",
                          style: { color: "oklch(0.52 0 0)" },
                          children: "Studio Assistant · Online"
                        }
                      )
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: clearChat,
                      className: "p-2 rounded-lg transition-colors-smooth focus-gold",
                      style: { color: "oklch(0.42 0 0)" },
                      onMouseEnter: (e) => {
                        e.currentTarget.style.color = GOLD;
                      },
                      onMouseLeave: (e) => {
                        e.currentTarget.style.color = "oklch(0.42 0 0)";
                      },
                      "aria-label": "Clear chat",
                      "data-ocid": "chat-clear-btn",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-3.5 h-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setOpen(false),
                      className: "p-2 rounded-lg transition-colors-smooth focus-gold",
                      style: { color: "oklch(0.42 0 0)" },
                      onMouseEnter: (e) => {
                        e.currentTarget.style.color = "oklch(0.88 0 0)";
                      },
                      onMouseLeave: (e) => {
                        e.currentTarget.style.color = "oklch(0.42 0 0)";
                      },
                      "aria-label": "Close chat",
                      "data-ocid": "chat-close-btn",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "h-72 overflow-y-auto px-3.5 py-4 space-y-4",
              style: { background: "oklch(0.085 0 0)" },
              children: [
                messages.map((msg) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 10, scale: 0.97 },
                    animate: { opacity: 1, y: 0, scale: 1 },
                    transition: { duration: 0.25 },
                    className: `flex items-end gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`,
                    children: [
                      msg.role === "assistant" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-6 h-6 rounded-md flex items-center justify-center shrink-0 mb-0.5",
                          style: {
                            background: GOLD_BG,
                            border: `1px solid ${GOLD_BORDER}`
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3 h-3", style: { color: GOLD } })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "max-w-[78%] px-3.5 py-2.5 text-sm",
                          style: msg.role === "user" ? {
                            background: "oklch(0.72 0.16 54 / 0.22)",
                            border: "1px solid oklch(0.72 0.16 54 / 0.45)",
                            color: "oklch(0.95 0 0)",
                            borderRadius: "16px 16px 4px 16px",
                            fontWeight: 500
                          } : {
                            background: "oklch(0.13 0 0 / 0.85)",
                            border: "1px solid oklch(0.22 0 0 / 0.8)",
                            borderLeft: "2px solid oklch(0.72 0.16 54 / 0.6)",
                            color: "oklch(0.88 0 0)",
                            borderRadius: "16px 16px 16px 4px",
                            backdropFilter: "blur(12px)"
                          },
                          "data-ocid": `chat-message-${msg.role}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageContent, { content: msg.content })
                        }
                      )
                    ]
                  },
                  msg.timestamp
                )),
                isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 8 },
                    animate: { opacity: 1, y: 0 },
                    className: "flex items-end gap-2 justify-start",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-6 h-6 rounded-md flex items-center justify-center shrink-0",
                          style: {
                            background: GOLD_BG,
                            border: `1px solid ${GOLD_BORDER}`
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3 h-3", style: { color: GOLD } })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "px-4 py-2.5",
                          style: {
                            background: "oklch(0.13 0 0)",
                            border: "1px solid oklch(0.22 0 0 / 0.8)",
                            borderLeft: "2px solid oklch(0.72 0.16 54 / 0.6)",
                            borderRadius: "16px 16px 16px 4px"
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(TypingDots, {})
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: messagesEndRef })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "px-3 py-3 border-t",
              style: {
                background: "linear-gradient(to top, oklch(0.11 0 0), oklch(0.095 0 0))",
                borderColor: "oklch(0.18 0 0)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex gap-2 items-center rounded-xl px-1 py-1 transition-smooth",
                    style: {
                      background: "oklch(0.14 0 0)",
                      border: "1px solid oklch(0.22 0 0 / 0.7)"
                    },
                    onFocus: handleContainerFocus,
                    onBlur: handleContainerBlur,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          ref: inputRef,
                          type: "text",
                          value: input,
                          onChange: (e) => setInput(e.target.value),
                          onKeyDown: handleKeyDown,
                          placeholder: "Ask about our services…",
                          disabled: isLoading,
                          className: "flex-1 bg-transparent px-2.5 py-2 text-sm outline-none disabled:opacity-40",
                          style: { color: "oklch(0.9 0 0)", caretColor: GOLD },
                          "data-ocid": "chat-input"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.button,
                        {
                          type: "button",
                          onClick: handleSend,
                          disabled: !input.trim() || isLoading,
                          whileHover: { scale: 1.05 },
                          whileTap: { scale: 0.93 },
                          className: "w-9 h-9 rounded-lg flex items-center justify-center focus-gold shrink-0 disabled:opacity-30 disabled:cursor-not-allowed transition-smooth",
                          style: {
                            background: "linear-gradient(135deg, oklch(0.72 0.16 54), oklch(0.62 0.14 50))",
                            color: "oklch(0.07 0 0)",
                            boxShadow: input.trim() ? "0 4px 16px oklch(0.72 0.16 54 / 0.38)" : "none"
                          },
                          "aria-label": "Send message",
                          "data-ocid": "chat-send-btn",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-3.5 h-3.5" })
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center mt-2 gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    BrainCircuit,
                    {
                      className: "w-2.5 h-2.5",
                      style: { color: GOLD_DIM }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-[9px] tracking-widest uppercase",
                      style: { color: "oklch(0.32 0 0)" },
                      children: "Powered by Aurex AI"
                    }
                  )
                ] })
              ]
            }
          )
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", title: "Chat with Aurex AI", children: [
      !open && /* @__PURE__ */ jsxRuntimeExports.jsx(GoldPulse, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.button,
        {
          type: "button",
          onClick: () => setOpen((o) => !o),
          whileHover: { scale: 1.08 },
          whileTap: { scale: 0.92 },
          transition: { type: "spring", stiffness: 400, damping: 20 },
          className: "relative w-14 h-14 rounded-full flex items-center justify-center focus-gold",
          style: {
            background: open ? "oklch(0.18 0 0)" : "linear-gradient(135deg, oklch(0.72 0.16 54) 0%, oklch(0.62 0.14 50) 100%)",
            border: open ? "1px solid oklch(0.28 0 0)" : "1px solid oklch(0.72 0.16 54 / 0.6)",
            boxShadow: open ? "0 8px 32px oklch(0 0 0 / 0.5)" : "0 8px 36px oklch(0.72 0.16 54 / 0.38)",
            color: open ? GOLD : "oklch(0.07 0 0)"
          },
          "aria-label": open ? "Close Aurex AI chat" : "Open Aurex AI chat",
          "data-ocid": "chat-toggle-btn",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { rotate: -90, opacity: 0, scale: 0.6 },
              animate: { rotate: 0, opacity: 1, scale: 1 },
              exit: { rotate: 90, opacity: 0, scale: 0.6 },
              transition: { duration: 0.2 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
            },
            "x"
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { rotate: 90, opacity: 0, scale: 0.6 },
              animate: { rotate: 0, opacity: 1, scale: 1 },
              exit: { rotate: -90, opacity: 0, scale: 0.6 },
              transition: { duration: 0.2 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(BrainCircuit, { className: "w-5 h-5" })
            },
            "brain"
          ) })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: hasUnread && !open && /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.span,
        {
          initial: { scale: 0 },
          animate: { scale: 1 },
          exit: { scale: 0 },
          transition: { type: "spring", stiffness: 500, damping: 20 },
          className: "absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold",
          style: {
            background: "oklch(0.65 0.25 25)",
            color: "oklch(0.98 0 0)",
            border: "2px solid oklch(0.07 0 0)"
          },
          children: "●"
        }
      ) })
    ] })
  ] });
}
const SERVICES = [
  {
    icon: Film,
    title: "Cinematic Reels",
    description: "Short-form cinematic edits built for social media impact — Instagram reels, brand stories, and visual narratives with film-grade color grading that stop the scroll.",
    tag: "Most Popular",
    delay: 0
  },
  {
    icon: Youtube,
    title: "YouTube Content",
    description: "Long-form editing engineered for retention — vlogs, intros, channel branding, and documentaries that keep viewers watching from start to finish.",
    tag: null,
    delay: 0.08
  },
  {
    icon: TrendingUp,
    title: "High-Converting Ads",
    description: "Performance-driven advertisement edits for brands and influencers. Each cut, transition, and color grade is calibrated to convert viewers into customers.",
    tag: "High Impact",
    delay: 0.16
  },
  {
    icon: Heart,
    title: "Wedding Cinematic Edits",
    description: "Timeless wedding films crafted with emotional depth and cinematic storytelling — preserving every moment as a masterpiece. Available on request.",
    tag: "On Request",
    delay: 0.24
  }
];
function ServiceIcon({ Icon }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-14 h-14 flex items-center justify-center mb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 rounded-xl",
        style: {
          background: "linear-gradient(135deg, oklch(0.72 0.16 54 / 0.15), oklch(0.72 0.16 54 / 0.03))",
          border: "1px solid oklch(0.72 0.16 54 / 0.25)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-2 rounded-lg",
        style: { background: "oklch(0.72 0.16 54 / 0.06)" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "relative z-10 w-5 h-5 text-accent" })
  ] });
}
function ServicesSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "services",
      className: "section-pad relative overflow-hidden",
      style: { background: "oklch(0.09 0 0)" },
      "data-ocid": "services-section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute -top-32 -left-32 w-96 h-96 rounded-full pointer-events-none",
            style: {
              background: "radial-gradient(circle, oklch(0.72 0.16 54 / 0.06) 0%, transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute -bottom-32 -right-32 w-80 h-80 rounded-full pointer-events-none",
            style: {
              background: "radial-gradient(circle, oklch(0.72 0.16 54 / 0.04) 0%, transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 relative z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.55 },
              className: "text-center mb-16",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-3 mb-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-px w-12",
                      style: {
                        background: "linear-gradient(to right, transparent, oklch(0.72 0.16 54 / 0.7))"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-label text-accent tracking-[0.2em]", children: "Our Craft" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-px w-12",
                      style: {
                        background: "linear-gradient(to left, transparent, oklch(0.72 0.16 54 / 0.7))"
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-display text-foreground mb-5", children: [
                  "What We",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("em", { className: "gold-accent not-italic font-display italic", children: "Create" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-subheader max-w-xl mx-auto", children: "Every format mastered. Every story told with cinematic precision and an obsessive attention to craft." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5", children: SERVICES.map((svc) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 28 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: svc.delay },
              whileHover: { y: -6 },
              className: "group relative p-7 rounded-xl gold-shimmer cursor-default",
              style: {
                background: "oklch(0.11 0 0)",
                border: "1px solid oklch(0.2 0 0 / 0.8)",
                transition: "border-color 0.3s ease, box-shadow 0.3s ease"
              },
              onMouseEnter: (e) => {
                e.currentTarget.style.borderColor = "oklch(0.72 0.16 54 / 0.4)";
                e.currentTarget.style.boxShadow = "0 8px 40px oklch(0.72 0.16 54 / 0.08), 0 0 0 1px oklch(0.72 0.16 54 / 0.1)";
              },
              onMouseLeave: (e) => {
                e.currentTarget.style.borderColor = "oklch(0.2 0 0 / 0.8)";
                e.currentTarget.style.boxShadow = "none";
              },
              "data-ocid": `service-card-${svc.title.toLowerCase().replace(/\s+/g, "-")}`,
              children: [
                svc.tag && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "absolute top-4 right-4 text-label text-xs px-2.5 py-1 rounded-sm",
                    style: {
                      background: "oklch(0.72 0.16 54 / 0.1)",
                      border: "1px solid oklch(0.72 0.16 54 / 0.25)",
                      color: "oklch(0.72 0.16 54)"
                    },
                    children: svc.tag
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ServiceIcon, { Icon: svc.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute bottom-5 right-5 font-display italic text-6xl font-bold leading-none pointer-events-none select-none",
                    style: { color: "oklch(0.72 0.16 54 / 0.05)" },
                    children: (SERVICES.indexOf(svc) + 1).toString().padStart(2, "0")
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display italic text-xl text-foreground group-hover:text-accent transition-colors duration-300 mb-3 leading-snug", children: svc.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-sm leading-relaxed",
                    style: { color: "oklch(0.56 0 0)" },
                    children: svc.description
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute bottom-0 left-0 right-0 h-0.5 rounded-b-xl transition-transform duration-500 origin-left scale-x-0 group-hover:scale-x-100",
                    style: {
                      background: "linear-gradient(to right, oklch(0.72 0.16 54 / 0.8), oklch(0.72 0.16 54 / 0.2))"
                    }
                  }
                )
              ]
            },
            svc.title
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0 },
              whileInView: { opacity: 1 },
              viewport: { once: true },
              transition: { delay: 0.5 },
              className: "mt-14 flex flex-col items-center gap-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-px w-48",
                    style: {
                      background: "linear-gradient(to right, transparent, oklch(0.72 0.16 54 / 0.4), transparent)"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-label text-muted-foreground text-xs", children: "8+ Years · 10,000+ Projects · 500+ Clients" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
const TESTIMONIALS = [
  {
    name: "Samad Khan",
    role: "Verified Client",
    text: "Amazing video edits with great creativity and attention to detail. The color grading and transitions were exactly what I envisioned — even better, honestly.",
    stars: 5,
    initials: "SK"
  },
  {
    name: "Cutting Room",
    role: "Creative Studio",
    text: "Amazing aesthetic studio. The team at Aurex brings a level of cinematic sensibility you rarely find. Every project feels like a film, not just a video.",
    stars: 5,
    initials: "CR"
  },
  {
    name: "Gufran",
    role: "Verified Client",
    text: "Awesome Edits. Fast delivery, premium quality, and a team that actually cares about the final result. Will definitely be coming back for all future projects.",
    stars: 5,
    initials: "GF"
  },
  {
    name: "Sahab King",
    role: "Content Creator",
    text: "Fantastic edits. Aurex Studio captured the exact vibe I was going for — cinematic, high-energy, and incredibly polished. My audience loved it.",
    stars: 5,
    initials: "SB"
  }
];
function StarRow({ count }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1", children: [1, 2, 3, 4, 5].slice(0, count).map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Star,
    {
      className: "w-3.5 h-3.5 fill-accent text-accent",
      "aria-hidden": "true"
    },
    n
  )) });
}
function Avatar({ initials }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "w-11 h-11 rounded-full flex items-center justify-center font-display italic text-sm font-semibold flex-shrink-0",
      style: {
        background: "linear-gradient(135deg, oklch(0.72 0.16 54 / 0.2), oklch(0.72 0.16 54 / 0.06))",
        border: "1px solid oklch(0.72 0.16 54 / 0.35)",
        color: "oklch(0.72 0.16 54)"
      },
      children: initials
    }
  );
}
function TestimonialsCarousel() {
  const [active, setActive] = reactExports.useState(0);
  const [direction, setDirection] = reactExports.useState(1);
  const [isPaused, setIsPaused] = reactExports.useState(false);
  const timerRef = reactExports.useRef(null);
  const total = TESTIMONIALS.length;
  const go = reactExports.useCallback(
    (idx, dir) => {
      setDirection(dir);
      setActive((idx + total) % total);
    },
    [total]
  );
  const next = reactExports.useCallback(() => go(active + 1, 1), [active, go]);
  const prev = reactExports.useCallback(() => go(active - 1, -1), [active, go]);
  reactExports.useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      setDirection(1);
      setActive((a) => (a + 1) % total);
    }, 5e3);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, total]);
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.45,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    exit: (dir) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
      transition: { duration: 0.3, ease: "easeIn" }
    })
  };
  const t = TESTIMONIALS[active];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      className: "section-pad relative overflow-hidden",
      style: { background: "oklch(0.07 0 0)" },
      "data-ocid": "testimonials-section",
      onMouseEnter: () => setIsPaused(true),
      onMouseLeave: () => setIsPaused(false),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none",
            style: {
              background: "radial-gradient(ellipse, oklch(0.72 0.16 54 / 0.04) 0%, transparent 65%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-6 relative z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.55 },
              className: "text-center mb-14",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-3 mb-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-px w-12",
                      style: {
                        background: "linear-gradient(to right, transparent, oklch(0.72 0.16 54 / 0.7))"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-label text-accent tracking-[0.2em]", children: "Client Stories" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-px w-12",
                      style: {
                        background: "linear-gradient(to left, transparent, oklch(0.72 0.16 54 / 0.7))"
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-display text-foreground mb-4", children: [
                  "What",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("em", { className: "gold-accent not-italic font-display italic", children: "Clients Say" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "inline-flex items-center gap-2.5 px-4 py-2 rounded-full mt-2",
                    style: {
                      background: "oklch(0.72 0.16 54 / 0.08)",
                      border: "1px solid oklch(0.72 0.16 54 / 0.25)"
                    },
                    "data-ocid": "rating-badge",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 fill-accent text-accent" }, i)) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "font-body font-semibold text-sm",
                          style: { color: "oklch(0.72 0.16 54)" },
                          children: "5.0"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-label text-muted-foreground text-xs", children: "Verified Reviews" })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "relative overflow-hidden rounded-2xl mx-auto max-w-3xl",
                style: {
                  background: "oklch(0.11 0 0)",
                  border: "1px solid oklch(0.2 0 0 / 0.8)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute top-6 right-8 pointer-events-none",
                      "aria-hidden": "true",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Quote,
                        {
                          className: "w-16 h-16 rotate-180",
                          style: { color: "oklch(0.72 0.16 54 / 0.07)" }
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute top-0 left-0 right-0 h-0.5",
                      style: {
                        background: "linear-gradient(to right, transparent, oklch(0.72 0.16 54 / 0.6), transparent)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", custom: direction, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      custom: direction,
                      variants: slideVariants,
                      initial: "enter",
                      animate: "center",
                      exit: "exit",
                      className: "p-10 md:p-14",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(StarRow, { count: t.stars }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("blockquote", { className: "mt-6 mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "p",
                          {
                            className: "font-display italic text-xl md:text-2xl leading-relaxed",
                            style: { color: "oklch(0.88 0 0)" },
                            children: [
                              "“",
                              t.text,
                              "”"
                            ]
                          }
                        ) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { initials: t.initials }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-body font-semibold text-foreground text-sm", children: t.name }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-0.5", children: t.role })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-auto flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "span",
                            {
                              className: "font-mono text-xs tabular-nums",
                              style: { color: "oklch(0.72 0.16 54 / 0.7)" },
                              children: [
                                String(active + 1).padStart(2, "0"),
                                "/",
                                String(total).padStart(2, "0")
                              ]
                            }
                          ) })
                        ] })
                      ]
                    },
                    active
                  ) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-4 mt-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: prev,
                  "aria-label": "Previous testimonial",
                  className: "group w-11 h-11 rounded-full flex items-center justify-center transition-smooth focus-gold",
                  style: {
                    background: "oklch(0.13 0 0)",
                    border: "1px solid oklch(0.22 0 0)"
                  },
                  onMouseEnter: (e) => {
                    e.currentTarget.style.borderColor = "oklch(0.72 0.16 54 / 0.5)";
                    e.currentTarget.style.background = "oklch(0.72 0.16 54 / 0.1)";
                  },
                  onMouseLeave: (e) => {
                    e.currentTarget.style.borderColor = "oklch(0.22 0 0)";
                    e.currentTarget.style.background = "oklch(0.13 0 0)";
                  },
                  "data-ocid": "testimonial-prev",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors duration-200" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: TESTIMONIALS.map((testimonial, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => go(i, i > active ? 1 : -1),
                  "aria-label": `Go to testimonial ${i + 1}`,
                  className: "rounded-full transition-all duration-400 focus-gold",
                  style: {
                    width: i === active ? "24px" : "6px",
                    height: "6px",
                    background: i === active ? "oklch(0.72 0.16 54)" : "oklch(0.3 0 0)"
                  },
                  "data-ocid": `testimonial-dot-${i}`
                },
                testimonial.name
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: next,
                  "aria-label": "Next testimonial",
                  className: "group w-11 h-11 rounded-full flex items-center justify-center transition-smooth focus-gold",
                  style: {
                    background: "oklch(0.13 0 0)",
                    border: "1px solid oklch(0.22 0 0)"
                  },
                  onMouseEnter: (e) => {
                    e.currentTarget.style.borderColor = "oklch(0.72 0.16 54 / 0.5)";
                    e.currentTarget.style.background = "oklch(0.72 0.16 54 / 0.1)";
                  },
                  onMouseLeave: (e) => {
                    e.currentTarget.style.borderColor = "oklch(0.22 0 0)";
                    e.currentTarget.style.background = "oklch(0.13 0 0)";
                  },
                  "data-ocid": "testimonial-next",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors duration-200" })
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  );
}
const STATS = [
  { end: 100, suffix: "+", label: "Projects Delivered" },
  { end: 50, suffix: "+", label: "Happy Clients" },
  { end: 3, suffix: "+", label: "Years Experience" }
];
const STATIC_PROJECTS = [
  {
    title: "Luxury Brand Campaign",
    category: "Advertisement",
    desc: "High-impact commercial for a premium fashion brand with cinematic color grading"
  },
  {
    title: "Cinematic Travel Reel",
    category: "Cinematic Reel",
    desc: "Immersive travel documentary with film-grade grading and atmospheric transitions"
  },
  {
    title: "Royal Wedding Highlights",
    category: "Wedding Film",
    desc: "Timeless cinematic wedding story capturing every emotion with artistic depth"
  }
];
const TOOLS = [
  {
    icon: Film,
    title: "Adobe Premiere Pro",
    desc: "Unmatched narrative flexibility for dialing in the perfect pacing for every story."
  },
  {
    icon: Zap,
    title: "After Effects",
    desc: "Mind-bending transitions and high-end motion graphics — turning static ideas into dynamic reality."
  },
  {
    icon: Palette,
    title: "DaVinci Resolve",
    desc: "Professional-grade color grading ensuring every shot is vibrant, moody, and perfectly balanced."
  }
];
function StatCard({ stat, delay }) {
  const ref = reactExports.useRef(null);
  const inView2 = useInView(ref, { once: true, margin: "-60px" });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      ref,
      initial: { opacity: 0, y: 20 },
      animate: inView2 ? { opacity: 1, y: 0 } : {},
      transition: { duration: 0.55, delay },
      className: "relative text-center px-8 py-6",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute right-0 top-1/4 bottom-1/4 w-px hidden md:block",
            style: { background: "oklch(0.72 0.16 54 / 0.18)" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display italic text-3xl md:text-4xl text-accent mb-1 leading-none tabular-nums", children: [
          stat.end,
          stat.suffix
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-label text-xs text-muted-foreground tracking-widest", children: stat.label })
      ]
    }
  );
}
function ProjectCard({
  project,
  index
}) {
  const isBackend = (p) => "id" in p;
  const title = project.title;
  const category = project.category;
  const desc = isBackend(project) ? project.description : project.desc;
  const thumb = isBackend(project) ? project.thumbnailUrl : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 28 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-100px" },
      transition: {
        delay: index * 0.12,
        duration: 0.6,
        ease: [0.21, 1, 0.81, 1]
      },
      className: "group cursor-pointer overflow-hidden rounded-xl",
      style: {
        border: "1px solid oklch(0.72 0.16 54 / 0.15)",
        transition: "border-color 0.35s ease, box-shadow 0.35s ease"
      },
      onMouseEnter: (e) => {
        e.currentTarget.style.borderColor = "oklch(0.72 0.16 54 / 0.5)";
        e.currentTarget.style.boxShadow = "0 12px 40px oklch(0.72 0.16 54 / 0.1)";
      },
      onMouseLeave: (e) => {
        e.currentTarget.style.borderColor = "oklch(0.72 0.16 54 / 0.15)";
        e.currentTarget.style.boxShadow = "none";
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "aspect-video relative overflow-hidden bg-black", children: [
        thumb ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: thumb,
            alt: title,
            className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-full h-full flex items-center justify-center",
            style: { background: "oklch(0.08 0 0)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Film, { className: "w-12 h-12 text-muted-foreground/20" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-60 group-hover:opacity-90 transition-smooth" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth",
            initial: false,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-16 h-16 rounded-full flex items-center justify-center backdrop-blur-sm",
                style: {
                  background: "oklch(0.07 0 0 / 0.7)",
                  border: "1px solid oklch(0.72 0.16 54 / 0.7)",
                  boxShadow: "0 0 24px oklch(0.72 0.16 54 / 0.25)"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-5 h-5 text-accent ml-1", fill: "currentColor" })
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.span,
          {
            className: "absolute bottom-3 left-4 text-label text-xs px-2.5 py-1 rounded-sm",
            style: {
              background: "oklch(0.07 0 0 / 0.85)",
              border: "1px solid oklch(0.72 0.16 54 / 0.35)",
              color: "oklch(0.72 0.16 54)",
              opacity: 0
            },
            whileInView: { opacity: 1 },
            viewport: { once: true },
            children: category
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-350 ease-out", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display italic text-lg text-foreground leading-tight", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 line-clamp-1", children: desc })
        ] })
      ] })
    }
  );
}
function AnimatedGoldLine() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "hidden md:block absolute bottom-24 left-0 right-0 z-10 pointer-events-none",
      initial: { scaleX: 0, opacity: 0 },
      animate: { scaleX: 1, opacity: 1 },
      transition: { duration: 1.2, delay: 0.7, ease: [0.21, 1, 0.81, 1] },
      style: { transformOrigin: "left" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-px w-full",
          style: {
            background: "linear-gradient(90deg, transparent 0%, oklch(0.72 0.16 54 / 0.18) 30%, oklch(0.72 0.16 54 / 0.35) 50%, oklch(0.72 0.16 54 / 0.18) 70%, transparent 100%)"
          }
        }
      )
    }
  );
}
function Home() {
  const { data: projects, isLoading } = useProjects();
  const featuredProjects = (projects == null ? void 0 : projects.filter((p) => p.featured).slice(0, 3)) ?? [];
  function scrollToContact() {
    var _a;
    (_a = document.getElementById("contact-cta")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  }
  function scrollToPortfolio() {
    var _a;
    (_a = document.getElementById("featured-work")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative min-h-screen flex flex-col items-center justify-center overflow-hidden",
        "data-ocid": "hero-section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 z-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: "/assets/generated/hero-cinematic.dim_1920x1080.jpg",
                alt: "Aurex Studio cinematic editing suite",
                className: "w-full h-full object-cover",
                style: { opacity: 0.38 }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute inset-0",
                style: {
                  background: "radial-gradient(ellipse 75% 75% at 50% 50%, transparent 20%, oklch(0.04 0 0 / 0.7) 80%, oklch(0.04 0 0) 100%)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-background/85 via-background/30 to-background" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute top-0 left-0 right-0 h-16",
                style: { background: "oklch(0.03 0 0)" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute bottom-0 left-0 right-0 h-16",
                style: { background: "oklch(0.03 0 0)" }
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 z-[1] pointer-events-none grain-overlay",
              style: { opacity: 1 }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute left-6 top-1/2 z-10 hidden lg:block",
              style: {
                transform: "rotate(-90deg) translateX(-50%)",
                transformOrigin: "left center",
                whiteSpace: "nowrap"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-label text-muted-foreground/25 tracking-[0.45em]",
                  style: { fontSize: "0.52rem" },
                  children: "BAHRAICH · UTTAR PRADESH · IN"
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute right-6 top-1/2 z-10 hidden lg:block",
              style: {
                transform: "rotate(90deg) translateX(50%)",
                transformOrigin: "right center",
                whiteSpace: "nowrap"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-label text-muted-foreground/25 tracking-[0.45em]",
                  style: { fontSize: "0.52rem" },
                  children: "CINEMATIC · PREMIUM · EDITORIAL"
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedGoldLine, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 text-center max-w-5xl mx-auto px-6 pt-24 pb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: -14 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5 },
                className: "mb-8 inline-flex items-center gap-2.5 px-5 py-2 rounded-sm border-gold",
                style: { background: "oklch(0.72 0.16 54 / 0.07)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3 h-3 text-accent" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-label text-accent text-xs tracking-widest", children: "Elite Cinematic Video Editing" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.h1,
                {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { duration: 0.1, delay: 0.1 },
                  className: "font-display italic leading-none tracking-tight",
                  style: { fontSize: "clamp(2.8rem, 8vw, 7rem)" },
                  children: ["We", "Engineer", "Visual"].map((word, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.span,
                    {
                      initial: { opacity: 0, y: 32 },
                      animate: { opacity: 1, y: 0 },
                      transition: {
                        duration: 0.65,
                        delay: 0.15 + i * 0.1,
                        ease: [0.21, 1, 0.81, 1]
                      },
                      className: "inline-block mr-[0.25em] text-foreground",
                      children: word
                    },
                    word
                  ))
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.h1,
                {
                  className: "font-display italic leading-none tracking-tight",
                  style: { fontSize: "clamp(2.8rem, 8vw, 7rem)" },
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { duration: 0.1, delay: 0.45 },
                  children: [
                    ["Experiences", "That"].map((word, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.span,
                      {
                        initial: { opacity: 0, y: 32 },
                        animate: { opacity: 1, y: 0 },
                        transition: {
                          duration: 0.65,
                          delay: 0.45 + i * 0.1,
                          ease: [0.21, 1, 0.81, 1]
                        },
                        className: "inline-block mr-[0.25em] text-foreground",
                        children: word
                      },
                      word
                    )),
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.span,
                      {
                        initial: { opacity: 0, y: 32 },
                        animate: { opacity: 1, y: 0 },
                        transition: {
                          duration: 0.65,
                          delay: 0.65,
                          ease: [0.21, 1, 0.81, 1]
                        },
                        className: "inline-block text-accent",
                        children: "Demand"
                      }
                    ),
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.span,
                      {
                        initial: { opacity: 0, y: 32 },
                        animate: { opacity: 1, y: 0 },
                        transition: {
                          duration: 0.65,
                          delay: 0.75,
                          ease: [0.21, 1, 0.81, 1]
                        },
                        className: "inline-block text-accent",
                        children: "Attention"
                      }
                    )
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { duration: 0.5, delay: 0.85 },
                className: "font-display italic mb-6",
                style: {
                  fontSize: "clamp(0.9rem, 2.2vw, 1.5rem)",
                  color: "oklch(0.72 0.16 54 / 0.6)",
                  letterSpacing: "0.04em"
                },
                children: "ओरेक्स स्टूडियो"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0, y: 14 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.55, delay: 0.92 },
                className: "text-subheader max-w-2xl mx-auto mb-10",
                children: "In a world saturated with content, Aurex Studio ensures your brand stands out with clinical precision and cinematic flair."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 14 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5, delay: 1.05 },
                className: "flex flex-col sm:flex-row items-center justify-center gap-4 mb-12",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.button,
                    {
                      type: "button",
                      onClick: scrollToPortfolio,
                      whileHover: { scale: 1.03 },
                      whileTap: { scale: 0.97 },
                      className: "group px-9 py-4 rounded-sm bg-accent text-accent-foreground font-body font-semibold text-sm transition-smooth shadow-elevated flex items-center gap-2.5 focus-gold",
                      style: {
                        letterSpacing: "0.04em",
                        boxShadow: "0 6px 28px oklch(0.72 0.16 54 / 0.3)"
                      },
                      "data-ocid": "hero-cta-portfolio",
                      children: [
                        "View Portfolio",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.button,
                    {
                      type: "button",
                      onClick: scrollToContact,
                      whileHover: { scale: 1.03 },
                      whileTap: { scale: 0.97 },
                      className: "px-9 py-4 rounded-sm border-gold text-foreground font-body font-medium text-sm transition-smooth hover:text-accent hover:bg-accent/8 flex items-center gap-2.5 focus-gold",
                      style: { letterSpacing: "0.04em" },
                      "data-ocid": "hero-cta-contact",
                      children: "Contact Studio"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 24 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.65, delay: 1.15 },
                className: "inline-grid grid-cols-3 overflow-hidden rounded-xl",
                style: {
                  border: "1px solid oklch(0.72 0.16 54 / 0.18)",
                  background: "oklch(0.09 0 0 / 0.9)",
                  backdropFilter: "blur(24px)",
                  WebkitBackdropFilter: "blur(24px)"
                },
                "data-ocid": "stats-bar",
                children: STATS.map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { stat, delay: i * 0.08 }, stat.label))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 1.4, duration: 0.5 },
              className: "absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-px h-10 animate-pulse",
                    style: {
                      background: "linear-gradient(to bottom, oklch(0.72 0.16 54 / 0.5), transparent)"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-label text-muted-foreground/30",
                    style: { fontSize: "0.55rem", letterSpacing: "0.42em" },
                    children: "SCROLL"
                  }
                )
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ServicesSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        id: "about",
        className: "section-pad relative overflow-hidden",
        style: { background: "oklch(0.06 0 0)" },
        "data-ocid": "philosophy-section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-0 left-0 w-96 h-96 rounded-full pointer-events-none",
              style: {
                background: "radial-gradient(circle, oklch(0.72 0.16 54 / 0.05) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 relative z-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 24 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, margin: "-100px" },
                transition: { duration: 0.6, ease: [0.21, 1, 0.81, 1] },
                className: "text-center mb-16",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-3 mb-5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "h-px w-12",
                        style: {
                          background: "linear-gradient(to right, transparent, oklch(0.72 0.16 54 / 0.7))"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-label text-accent tracking-[0.2em]", children: "Our Philosophy" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "h-px w-12",
                        style: {
                          background: "linear-gradient(to left, transparent, oklch(0.72 0.16 54 / 0.7))"
                        }
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-display text-foreground", children: [
                    "The Craft",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("em", { className: "gold-accent not-italic font-display italic", children: "Behind the Lens" })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-14 items-start mb-16", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, x: -28 },
                  whileInView: { opacity: 1, x: 0 },
                  viewport: { once: true, margin: "-100px" },
                  transition: { duration: 0.65, ease: [0.21, 1, 0.81, 1] },
                  className: "relative",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute -top-4 -left-2 font-display italic leading-none select-none pointer-events-none",
                        style: {
                          fontSize: "7rem",
                          color: "oklch(0.72 0.16 54 / 0.18)",
                          lineHeight: 1
                        },
                        "aria-hidden": "true",
                        children: '"'
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative pt-10 pl-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: "text-base leading-relaxed mb-5",
                          style: { color: "oklch(0.78 0 0)" },
                          children: [
                            "At Aurex Studio, we don't just cut clips; we",
                            " ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-semibold", children: "engineer visual experiences" }),
                            " ",
                            "that demand attention. In a world saturated with content, our mission is to ensure your brand doesn't just blend in, but stands out with clinical precision and cinematic flair."
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-base leading-relaxed mb-5",
                          style: { color: "oklch(0.78 0 0)" },
                          children: "We specialize in high-retention storytelling, blending fast-paced editing with deep emotional resonance to keep your audience hooked from the first frame to the very last second."
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: "text-base leading-relaxed",
                          style: { color: "oklch(0.78 0 0)" },
                          children: [
                            "Whether it's a high-energy social media reel, a professional brand film, or a long-form YouTube masterpiece, we treat",
                            " ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-semibold", children: "every pixel with the respect it deserves." })
                          ]
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, x: 28 },
                  whileInView: { opacity: 1, x: 0 },
                  viewport: { once: true, margin: "-100px" },
                  transition: { duration: 0.65, ease: [0.21, 1, 0.81, 1] },
                  className: "flex flex-col gap-4",
                  children: TOOLS.map((tool, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, y: 16 },
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true, margin: "-100px" },
                      transition: {
                        delay: i * 0.1,
                        duration: 0.5,
                        ease: [0.21, 1, 0.81, 1]
                      },
                      whileHover: { y: -4 },
                      className: "group flex items-start gap-5 p-5 rounded-xl transition-smooth cursor-default",
                      style: {
                        background: "oklch(0.10 0 0 / 0.85)",
                        border: "1px solid oklch(0.72 0.16 54 / 0.12)",
                        backdropFilter: "blur(20px)",
                        transition: "border-color 0.35s ease, box-shadow 0.35s ease"
                      },
                      onMouseEnter: (e) => {
                        e.currentTarget.style.borderColor = "oklch(0.72 0.16 54 / 0.4)";
                        e.currentTarget.style.boxShadow = "0 8px 32px oklch(0.72 0.16 54 / 0.08)";
                      },
                      onMouseLeave: (e) => {
                        e.currentTarget.style.borderColor = "oklch(0.72 0.16 54 / 0.12)";
                        e.currentTarget.style.boxShadow = "none";
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "w-11 h-11 rounded-lg flex items-center justify-center shrink-0",
                            style: {
                              background: "oklch(0.72 0.16 54 / 0.1)",
                              border: "1px solid oklch(0.72 0.16 54 / 0.25)"
                            },
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(tool.icon, { className: "w-5 h-5 text-accent" })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display italic text-base text-foreground mb-1 group-hover:text-accent transition-colors-smooth", children: tool.title }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "text-sm leading-relaxed",
                              style: { color: "oklch(0.55 0 0)" },
                              children: tool.desc
                            }
                          )
                        ] })
                      ]
                    },
                    tool.title
                  ))
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 20 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, margin: "-100px" },
                transition: { duration: 0.6, ease: [0.21, 1, 0.81, 1] },
                className: "text-center max-w-3xl mx-auto",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-px w-full mb-10",
                      style: {
                        background: "linear-gradient(to right, transparent, oklch(0.72 0.16 54 / 0.25), transparent)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      className: "font-display italic text-xl md:text-2xl leading-relaxed",
                      style: { color: "oklch(0.82 0 0)" },
                      children: [
                        "We combine ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "technical mastery" }),
                        " ",
                        "with a deep understanding of digital trends, making us the ultimate partner for creators who refuse to settle for anything less than perfection."
                      ]
                    }
                  )
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "featured-work",
        className: "section-pad",
        style: { background: "oklch(0.09 0 0)" },
        "data-ocid": "featured-work-section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, margin: "-100px" },
              transition: { duration: 0.6, ease: [0.21, 1, 0.81, 1] },
              className: "text-center mb-6",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-3 mb-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-px w-12",
                      style: {
                        background: "linear-gradient(to right, transparent, oklch(0.72 0.16 54 / 0.7))"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-label text-accent tracking-[0.2em]", children: "Our Portfolio" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-px w-12",
                      style: {
                        background: "linear-gradient(to left, transparent, oklch(0.72 0.16 54 / 0.7))"
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-display text-foreground mb-3", children: [
                  "Featured",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("em", { className: "gold-accent not-italic font-display italic", children: "Work" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-subheader max-w-lg mx-auto", children: "A curated selection of our finest cinematic projects" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/portfolio",
              className: "group flex items-center gap-2 text-sm font-body text-muted-foreground hover:text-accent transition-colors-smooth",
              "data-ocid": "featured-view-all",
              children: [
                "View All Projects",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-5", children: isLoading ? [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "overflow-hidden rounded-xl animate-pulse",
              style: { border: "1px solid oklch(0.72 0.16 54 / 0.15)" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "aspect-video",
                  style: { background: "oklch(0.12 0 0)" }
                }
              )
            },
            i
          )) : featuredProjects.length > 0 ? featuredProjects.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectCard, { project: p, index: i }, p.id.toString())) : STATIC_PROJECTS.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectCard, { project: p, index: i }, p.title)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 14 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, margin: "-100px" },
              className: "mt-10 text-center",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/portfolio",
                  className: "group inline-flex items-center gap-2 px-8 py-3.5 rounded-sm border-gold text-foreground font-body font-medium text-sm transition-smooth hover:bg-accent/10 hover:text-accent focus-gold",
                  "data-ocid": "portfolio-cta",
                  children: [
                    "Explore Full Portfolio",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" })
                  ]
                }
              )
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialsCarousel, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        id: "contact-cta",
        className: "section-pad relative overflow-hidden grain-overlay",
        style: { background: "oklch(0.06 0 0)" },
        "data-ocid": "contact-section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full pointer-events-none",
              style: {
                background: "oklch(0.72 0.16 54 / 0.04)",
                filter: "blur(80px)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 max-w-4xl mx-auto px-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.97 },
              whileInView: { opacity: 1, scale: 1 },
              viewport: { once: true, margin: "-100px" },
              transition: { duration: 0.55, ease: [0.21, 1, 0.81, 1] },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-3 mb-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-px w-12",
                      style: {
                        background: "linear-gradient(to right, transparent, oklch(0.72 0.16 54 / 0.7))"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-label text-accent tracking-[0.2em]", children: "Let's Create Together" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-px w-12",
                      style: {
                        background: "linear-gradient(to left, transparent, oklch(0.72 0.16 54 / 0.7))"
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-display text-foreground mb-5", children: [
                  "Ready to Elevate",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("em", { className: "gold-accent not-italic font-display italic", children: "Your Vision?" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-subheader mb-10 max-w-xl mx-auto", children: "Reach out via WhatsApp, email, or Instagram. We respond within hours and deliver projects that genuinely impress." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-center gap-4 mb-12", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.a,
                    {
                      href: "https://wa.me/918303403819",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      whileHover: { scale: 1.03 },
                      whileTap: { scale: 0.97 },
                      className: "group px-9 py-4 rounded-sm bg-accent text-accent-foreground font-body font-semibold text-sm transition-smooth hover:bg-accent/90 shadow-elevated flex items-center gap-2.5 focus-gold",
                      "data-ocid": "contact-whatsapp",
                      style: {
                        letterSpacing: "0.04em",
                        boxShadow: "0 6px 28px oklch(0.72 0.16 54 / 0.28)"
                      },
                      children: [
                        "WhatsApp Us",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.a,
                    {
                      href: "mailto:official.aurexstudio@gmail.com",
                      whileHover: { scale: 1.03 },
                      whileTap: { scale: 0.97 },
                      className: "px-9 py-4 rounded-sm border-gold text-foreground font-body font-medium text-sm transition-smooth hover:bg-accent/10 hover:text-accent focus-gold",
                      "data-ocid": "contact-email",
                      style: { letterSpacing: "0.04em" },
                      children: "Send an Email"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-2xl mx-auto", children: [
                  { label: "WhatsApp / Call", value: "+91 8303403819" },
                  { label: "Email", value: "official.aurexstudio@gmail.com" },
                  { label: "Instagram", value: "@official.aurexstudio" }
                ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "rounded-xl p-4",
                    style: {
                      background: "oklch(0.09 0 0)",
                      border: "1px solid oklch(0.72 0.16 54 / 0.15)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-label text-muted-foreground mb-1.5", children: item.label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-foreground/90 break-all", children: item.value })
                    ]
                  },
                  item.label
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-label text-muted-foreground/35 mt-8",
                    style: { fontSize: "0.62rem", letterSpacing: "0.12em" },
                    children: "📍 NEAR KHADIM RASOOL · LOHA MANDI · BRAHMNIPURA · BAHRAICH UP 271801 · OPEN UNTIL 8:30 PM"
                  }
                )
              ]
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ChatWidget, {})
  ] });
}
export {
  Home as default
};
