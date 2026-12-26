import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Delete your data — Plivix Technologies",
  description: "How to have your account and personal data deleted from the Plivix website, Plivix Tasks, Plivix Monitor, PlivixERP and Plivix Mail.",
  alternates: { canonical: "/delete-account" },
};

const sections = [
  {
    h: { en: "How to ask" },
    p: {
      en: "Email [contact@plivix-tech.com](mailto:contact@plivix-tech.com?subject=Delete%20my%20data) with the subject \"Delete my data\". Write from the address your account uses and name the app. If we cannot be sure it is you, we ask one question to check. It is free.",
    },
  },
  {
    h: { en: "What happens next" },
    list: {
      en: [
        "We answer within one month. If a request is complex the law allows up to two months more, and we tell you if we need them.",
        "If your account belongs to another organisation, such as your employer or school, that organisation decides. We pass your request on and tell you so.",
        "Deleted data stays in encrypted backups until newer backups replace them.",
      ],
    },
  },
  {
    h: { en: "What is deleted in each app" },
    list: {
      en: [
        "Website: your enquiry and the emails about it.",
        "Plivix Tasks: your account and profile. Tasks and comments that belong to a team's work may stay, without your profile where that is possible. Deactivating your account in the app's settings stops your access; it does not delete everything, so email us for that.",
        "Plivix Monitor: your account, screenshots and activity. Time records needed for payroll or accounting stay for as long as the law asks.",
        "PlivixERP: your user account. Business records such as invoices belong to the organisation and may have to be kept by law.",
        "Plivix Mail: the mailbox and all mail in it, once the organisation that owns the address agrees. Save what you need first, because it cannot be brought back.",
      ],
    },
  },
  {
    h: { en: "When we may say no" },
    p: {
      en: "Sometimes the law lets us or obliges us to keep something, for example an invoice or evidence in a dispute. We then tell you what we keep, why and for how long. If you disagree, see [how to complain](/privacy#complaints).",
    },
  },
];

export default function DeleteAccountPage() {
  return <LegalPage title={{ en: "Delete your data", bn: "আপনার তথ্য মুছে ফেলুন" }} sections={sections} />;
}
