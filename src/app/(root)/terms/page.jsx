import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Terms of Service — Plivix Technologies",
  description: "The terms that apply to using the website of Plivix Technologies, part of Ai tech & touch (United Kingdom).",
  alternates: { canonical: "/terms" },
};

const sections = [
  {
    h: { en: "Who we are", bn: "আমরা কারা" },
    p: {
      en: "This website is operated by Plivix Technologies, part of Ai tech & touch, 1A Edmundson Street, Blackburn, Lancashire, BB2 1QN, United Kingdom (\"we\", \"us\"). By using the site you agree to these terms.",
      bn: "এই ওয়েবসাইট পরিচালনা করে Plivix Technologies, যা Ai tech & touch-এর অংশ — 1A Edmundson Street, Blackburn, Lancashire, BB2 1QN, যুক্তরাজ্য (\"আমরা\")। সাইটটি ব্যবহার করলে আপনি এই শর্তাবলিতে সম্মত হন।",
    },
  },
  {
    h: { en: "This website", bn: "এই ওয়েবসাইট" },
    p: {
      en: "The content on this site is general information about our work and services. It is not an offer and does not form a contract. The site's design, text and images belong to Ai tech & touch or are used with permission, and may not be copied without our consent.",
      bn: "এই সাইটের কনটেন্ট আমাদের কাজ ও সার্ভিস সম্পর্কে সাধারণ তথ্য। এটি কোনো প্রস্তাব নয় এবং কোনো চুক্তি তৈরি করে না। সাইটের ডিজাইন, লেখা ও ছবি Ai tech & touch-এর মালিকানাধীন বা অনুমতি নিয়ে ব্যবহৃত, এবং আমাদের সম্মতি ছাড়া কপি করা যাবে না।",
    },
  },
  {
    h: { en: "AI assistant", bn: "AI অ্যাসিস্ট্যান্ট" },
    p: {
      en: "The assistant on this site gives automated answers that can be incomplete or wrong. Its replies are not advice or commitments from us. Anything that matters to your project is confirmed by our team in writing.",
      bn: "এই সাইটের অ্যাসিস্ট্যান্ট স্বয়ংক্রিয় উত্তর দেয়, যা অসম্পূর্ণ বা ভুল হতে পারে। এর উত্তর আমাদের পরামর্শ বা প্রতিশ্রুতি নয়। আপনার প্রজেক্টের জন্য গুরুত্বপূর্ণ সবকিছু আমাদের টিম লিখিতভাবে নিশ্চিত করে।",
    },
  },
  {
    h: { en: "Projects", bn: "প্রজেক্ট" },
    p: {
      en: "Every project is covered by its own written agreement, which sets out the scope, timeline, payments and ownership of the delivered work. Unless that agreement says otherwise, you own the source code once the project is handed over and paid for.",
      bn: "প্রতিটি প্রজেক্টের নিজস্ব লিখিত চুক্তি থাকে, যেখানে স্কোপ, সময়সীমা, পেমেন্ট ও হস্তান্তরিত কাজের মালিকানা লেখা থাকে। চুক্তিতে ভিন্ন কিছু না থাকলে প্রজেক্ট হস্তান্তর ও পরিশোধের পর সোর্স কোডের মালিক আপনি।",
    },
  },
  {
    h: { en: "Liability", bn: "দায়" },
    p: {
      en: "We take care to keep this site accurate and available but provide it as is. Our liability on any project is limited as set out in the agreement for that project. Nothing in these terms limits liability that cannot be limited under the law of England and Wales.",
      bn: "আমরা সাইটটি সঠিক ও চালু রাখার চেষ্টা করি, তবে যেমন আছে তেমনভাবে দিই। কোনো প্রজেক্টে আমাদের দায় সেই প্রজেক্টের চুক্তিতে বর্ণিত সীমার মধ্যে। ইংল্যান্ড ও ওয়েলসের আইনে যে দায় সীমিত করা যায় না, এই শর্তাবলি তা সীমিত করে না।",
    },
  },
  {
    h: { en: "Governing law", bn: "প্রযোজ্য আইন" },
    p: {
      en: "These terms are governed by the law of England and Wales, and the courts of England and Wales have jurisdiction over any dispute.",
      bn: "এই শর্তাবলি ইংল্যান্ড ও ওয়েলসের আইন দ্বারা পরিচালিত, এবং যেকোনো বিরোধে ইংল্যান্ড ও ওয়েলসের আদালতের এখতিয়ার থাকবে।",
    },
  },
  {
    h: { en: "Contact", bn: "যোগাযোগ" },
    p: {
      en: "Questions about these terms: contact@plivix-tech.com or +44 7878 361409.",
      bn: "এই শর্তাবলি নিয়ে প্রশ্ন: contact@plivix-tech.com অথবা +44 7878 361409।",
    },
  },
];

export default function TermsPage() {
  return <LegalPage title={{ en: "Terms of Service", bn: "সেবার শর্তাবলি" }} sections={sections} />;
}
