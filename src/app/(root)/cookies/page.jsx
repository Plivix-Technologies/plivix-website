import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Cookie Policy — Plivix Technologies",
  description: "The cookies and browser storage used by the Plivix website, Plivix Tasks, Plivix Monitor, PlivixERP and Plivix Mail.",
  alternates: { canonical: "/cookies" },
};

const head = ["Name", "What it is for", "How long"];

const sections = [
  {
    h: { en: "In short" },
    p: {
      en: "We use only cookies and browser storage that a page needs to work or that remember a choice you made. We use no advertising cookies, and no analytics at present. The law does not ask for consent for these, so there is no cookie banner. If we add analytics, it will stay off until you agree, and saying no will be as easy as saying yes.",
    },
  },
  {
    id: "website",
    h: { en: "This website" },
    p: { en: "Names with a star are kept in your browser's own storage and are not sent to us." },
    table: {
      head,
      rows: [
        ["plx_lang", "Remembers your language.", "1 year"],
        ["plivix.theme *", "Remembers light or dark, if you choose one.", "Until you clear it"],
        ["plx_seen and the assistant's note *", "Stop the opening animation and the assistant's greeting from repeating.", "Until you close the tab"],
      ],
    },
  },
  {
    h: { en: "Google map" },
    p: {
      en: "The map on the contact page loads only when you press the button. Google then receives your IP address and may set its own cookies, under [Google's privacy policy](https://policies.google.com/privacy).",
    },
  },
  {
    id: "apps",
    h: { en: "Our apps" },
    p: { en: "The apps need these to keep you signed in and safe. They also remember layout choices, such as the theme or an open menu, in your browser's storage." },
    table: {
      head: ["App", "Cookies", "What they are for"],
      rows: [
        ["Plivix Tasks", "session-id, csrftoken", "Keep you signed in; protect forms from misuse."],
        ["Plivix Monitor", "Names starting with __Host- or __Secure-", "Keep you signed in; protect the sign-in."],
        ["PlivixERP", "sid, user_id, full_name, system_user, user_lang", "Keep you signed in; show your name and language."],
        ["Plivix Mail", "roundcube_sessid, roundcube_sessauth, plivix_push", "Keep you signed in; remember that you switched on notifications (up to 1 year)."],
      ],
    },
  },
  {
    h: { en: "How to remove them" },
    p: {
      en: "You can delete or block cookies in your browser's settings at any time. This website still works without them. The apps cannot keep you signed in without theirs.",
    },
  },
  {
    h: { en: "Questions" },
    p: { en: "Write to [contact@plivix-tech.com](mailto:contact@plivix-tech.com). See also the [privacy policy](/privacy)." },
  },
];

export default function CookiesPage() {
  return <LegalPage title={{ en: "Cookie Policy", bn: "কুকি নীতি" }} sections={sections} />;
}
