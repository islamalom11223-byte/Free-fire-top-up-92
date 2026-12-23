export const siteConfig = {
  name: "Free Fire Top Up BD",
  shortName: "FF TOP UP BD",
  tagline: "বাংলাদেশের গেমারদের জন্য সাশ্রয়ী মূল্যে ডায়মন্ড টপআপ",
  paymentNumber: process.env.PAYMENT_NUMBER ?? "01851885592",
  whatsapp: process.env.WHATSAPP_NUMBER ?? "8801851885592",
  telegram: process.env.TELEGRAM_USERNAME ?? "your_support_username",
  email: process.env.SUPPORT_EMAIL ?? "support@fftopupbd.com",
  hours: "সকাল ৯টা – রাত ১২টা",
};

export const paymentMethods = [
  { id: "bKash", label: "bKash", color: "#E2136E", hint: "Send Money" },
  { id: "Nagad", label: "Nagad", color: "#F7941D", hint: "Send Money" },
  { id: "Rocket", label: "Rocket", color: "#8B3A9F", hint: "Send Money" },
] as const;

export const statusMeta: Record<
  string,
  { label: string; badge: string; dot: string; description: string }
> = {
  pending: {
    label: "Pending",
    badge: "bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/40",
    dot: "bg-amber-400",
    description: "আপনার পেমেন্ট যাচাইয়ের অপেক্ষায় আছে",
  },
  reviewing: {
    label: "Reviewing",
    badge: "bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/40",
    dot: "bg-sky-400",
    description: "পেমেন্ট যাচাই করা হচ্ছে",
  },
  completed: {
    label: "Completed",
    badge: "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/40",
    dot: "bg-emerald-400",
    description: "ডায়মন্ড আপনার UID তে পাঠানো হয়েছে",
  },
  cancelled: {
    label: "Cancelled",
    badge: "bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/40",
    dot: "bg-rose-400",
    description: "অর্ডারটি বাতিল করা হয়েছে",
  },
};

export const faqItems = [
  {
    q: "ডায়মন্ড পাঠানোর সময় কত দিন লাগে?",
    a: "সাধারণত পেমেন্ট যাচাইয়ের পর ৫–৩০ মিনিটের মধ্যে ডায়মন্ড আপনার Player UID তে পাঠানো হয়। দিনের শেষে অর্ডার এলে সময় একটু বেশি লাগতে পারে।",
  },
  {
    q: "সঠিক Player UID কোথায় পাব?",
    a: "Free Fire অ্যাপ খুলে প্রোফাইল আইকনে ট্যাপ করুন। প্রোফাইল পেজে আপনার ৯ থেকে ১২ ডিজিটের নম্বরটিই UID। উদাহরণ: 123456789",
  },
  {
    q: "পেমেন্টের পর কী করব?",
    a: "অর্ডার ফর্মে Transaction ID (TrxID) লিখে অর্ডার সাবমিট করুন। সাথে সাথে একটি অর্ডার ID পাবেন, WhatsApp বা Telegram এ সেই ID ও TrxID পাঠান।",
  },
  {
    q: "TrxID ভুল বা ভুল নম্বর দিলে কী হবে?",
    a: "ভুল TrxID বা ভুল নম্বরের অর্ডার স্বয়ংক্রিয়ভাবে বাতিল হয়ে যায় এবং আপনার টাকা ফেরত দেওয়া হয়। সন্দেহ হলে WhatsApp-এ আগে যোগাযোগ করুন।",
  },
  {
    q: "রিফান্ড পাব কি?",
    a: "পেমেন্ট যাচাই করা সময় যদি টাকা উঠে না পাওয়া যায় অথবা অর্ডার ভুল UID দিয়ে হয়, সেক্ষেত্রে সম্পূর্ণ টাকা ফেরত দেওয়া হয়।",
  },
  {
    q: "ডায়মন্ডের বাইরে আর কী কী পাওয়া যায়?",
    a: "এই মুহূর্তে শুধু ডায়মন্ড টপআপ এবং মেম্বারশিপ ডায়মন্ড পাওয়া যাচ্ছে। আসন্ন আপডেটের জন্য আমাদের পেজে ফলো করে থাকুন।",
  },
];

export function formatTaka(amount: number): string {
  return `৳${amount.toLocaleString("en-US")}`;
}

export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Dhaka",
  }).format(d);
}
