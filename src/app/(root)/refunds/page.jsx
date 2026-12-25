import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Refund Policy — Plivix Technologies",
  description: "How payments, cancellations and refunds work for projects and services from Plivix Technologies.",
  alternates: { canonical: "/refunds" },
};

/* Says only what is true today: nothing is sold on the site. Add fixed refund
   terms here once Plivix has decided them. */
const sections = [
  {
    h: { en: "Nothing is sold on this website" },
    p: { en: "You cannot pay on this website, and sending an enquiry costs nothing and commits you to nothing. No payment is taken automatically." },
  },
  {
    h: { en: "Projects and monthly services" },
    p: {
      en: "The price, the payment dates, how either side can cancel, and what is refunded are written in the agreement you receive before any work starts. Read them before you accept, and ask us about anything that is not clear. We do not add a charge that is not in the agreement without your approval.",
    },
  },
  {
    h: { en: "How to ask for a refund or cancel" },
    p: {
      en: "Email [contact@plivix-tech.com](mailto:contact@plivix-tech.com) with your name, the project or invoice number and the reason. We answer in writing and give our reasons, based on your agreement.",
    },
  },
  {
    h: { en: "Your legal rights" },
    p: {
      en: "Nothing here limits the rights the law gives you. If you are a consumer in the UK, services must be carried out with reasonable care and skill, and you usually have 14 days to cancel a contract made online, by phone or by email. If you ask us to start within those 14 days, you may have to pay for the work already done.",
    },
  },
];

export default function RefundsPage() {
  return <LegalPage title={{ en: "Refund Policy", bn: "রিফান্ড নীতি" }} sections={sections} />;
}
