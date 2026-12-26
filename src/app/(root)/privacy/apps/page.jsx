import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Privacy notice for our apps — Plivix Technologies",
  description: "What Plivix Tasks, Plivix Monitor, PlivixERP and Plivix Mail collect, why, who can see it and how long it is kept.",
  alternates: { canonical: "/privacy/apps" },
};

/* Every app links here. Change an app's data handling and this page together. */
const sections = [
  {
    h: { en: "Who is responsible for your data" },
    p: {
      en: [
        "When Plivix uses an app for its own team, Plivix Technologies, part of Ai tech & touch, 1A Edmundson Street, Blackburn, BB2 1QN, United Kingdom, is the controller.",
        "When another organisation uses one of our apps, that organisation decides what goes into it and is the controller. We process the data for it and on its instructions. Ask your organisation first about your data; we help it to answer you.",
      ],
    },
  },
  {
    id: "tasks",
    h: { en: "Plivix Tasks" },
    p: { en: "Used to plan and discuss work." },
    list: {
      en: [
        "Your account: name, email, photo if you add one, language, time zone and a protected (hashed) password.",
        "Your work: tasks, comments, files, pages, messages and who changed what and when.",
        "Technical data: sign-in times, IP address and browser, to keep accounts safe.",
        "Voice and video calls run through our own server.",
        "If you switch on notifications, your browser's maker (such as Google, Apple, Mozilla or Microsoft) delivers them.",
        "People in the same workspace or project see your name and your work there. Notification emails have a link to change or stop them.",
      ],
    },
  },
  {
    id: "monitor",
    h: { en: "Plivix Monitor" },
    p: {
      en: [
        "Records working time on a work computer. Nobody can use it before reading and accepting the monitoring policy, and the policy they accept is the full description. In short:",
      ],
    },
    list: {
      en: [
        "While you run the timer, at any hour, it records worked time, active and idle time, the programs and website addresses you use, and a picture of your screen from time to time. When the timer is stopped, none of this is recorded.",
        "It shows whether your work computer is online. An authorised manager can view the screen or give remote help; you see a notice on your computer while this happens, and it is logged.",
        "It does not record your webcam, your microphone or what you type.",
        "You can see all of your own data. Managers see only the teams or people the Owner has given them, which can be everyone. The Owner sees everyone. Each view of a screenshot or a live screen is logged.",
        "The time recorded on a task can be shown on that task in Plivix Tasks, to the people who can open it.",
        "Screenshots are deleted automatically, after 30 days unless your organisation has set another period. Logs of remote sessions are deleted after a year unless another period is set. Time records are kept for as long as payroll and accounting need them.",
        "The lawful basis Plivix relies on for its own team is legitimate interests: fair time records, security and remote support. You can object at any time.",
      ],
    },
  },
  {
    id: "erp",
    h: { en: "PlivixERP" },
    p: { en: "Used to run a business. Each organisation has its own separate database." },
    list: {
      en: [
        "Your account: name, email, language, role and a protected (hashed) password.",
        "What your organisation enters: for example customers, suppliers, invoices, stock and, where it uses those modules, staff, student or patient records. Your organisation decides what it keeps and for how long.",
        "Technical data: sign-in times, IP address and who changed which record.",
        "If your organisation turns on the assistant, your question and the records needed to answer it go to the AI provider it has chosen. The assistant can see only what you can see.",
        "If you ask for a workspace on our website, we use the details in the form only to contact you about PlivixERP.",
        "Our support staff open an organisation's workspace only to help it, and each visit is logged.",
      ],
    },
  },
  {
    id: "mail",
    h: { en: "Plivix Mail" },
    p: { en: "Used for email at a company address." },
    list: {
      en: [
        "Your address, a protected password, and the mail, contacts and folders in your mailbox.",
        "Technical data that email needs: the time, the sender and receiver, and the servers a message passed through.",
        "Mail you send is delivered to the other person's email provider, which has its own privacy policy.",
        "If you switch on notifications, your browser's maker delivers them.",
        "The mailbox belongs to the organisation that gave it to you. Its administrator can reset the password or close the mailbox.",
      ],
    },
  },
  {
    h: { en: "Who else handles the data" },
    p: { en: "We do not sell your data and there is no advertising in our apps. These companies handle data for us:" },
    list: {
      en: [
        "Hostinger: the server the apps run on.",
        "Backblaze: encrypted backup copies. A backup is replaced by newer ones after a short time.",
        "Some of them may process data outside the UK. Where they do, we rely on the safeguards the UK GDPR allows, such as adequacy regulations or approved contract clauses.",
      ],
    },
  },
  {
    h: { en: "How long we keep it" },
    p: {
      en: "For as long as you or your organisation use the app, except where a shorter period is given above. When an account or workspace is deleted, copies stay in backups until newer backups replace them. Records the law tells us to keep, such as invoices, are kept for that period.",
    },
  },
  {
    h: { en: "Your rights and complaints" },
    p: {
      en: "You can ask to see, correct, move, restrict or delete your data, or object to how it is used: write to [contact@plivix-tech.com](mailto:contact@plivix-tech.com). See [how to have your data deleted](/delete-account), [how to complain](/privacy#complaints) and the [cookie policy](/cookies).",
    },
  },
  {
    h: { en: "Children" },
    p: {
      en: "Our apps are for people aged 18 or over. A school or clinic may keep records about children in PlivixERP. It is then the controller, and must have a lawful basis and a parent's permission where the law asks for one.",
    },
  },
];

export default function AppPrivacyPage() {
  return (
    <LegalPage
      title={{ en: "Privacy notice for our apps" }}
      intro={{ en: "This notice covers Plivix Tasks, Plivix Monitor, PlivixERP and Plivix Mail. For this website, see the [privacy policy](/privacy)." }}
      sections={sections}
    />
  );
}
