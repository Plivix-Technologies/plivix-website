/**
 * The Plivix products, as shown on /products. Only features that exist in
 * the apps today; no prices (they are quoted per company). Every screen
 * shows made-up demo data. Pictures: src/assets/products. The frame
 * takes each picture's own shape, so a file can simply be replaced.
 */
import tasksHome from "@/assets/products/tasks-home.webp";
import tasksChat from "@/assets/products/tasks-chat.webp";
import tasksGoals from "@/assets/products/tasks-goals.webp";
import tasksWhiteboard from "@/assets/products/tasks-whiteboard.webp";
import tasksMeetings from "@/assets/products/tasks-meetings.webp";
import tasksPhone from "@/assets/products/tasks-phone.webp";
import monitorTeam from "@/assets/products/monitor-team.webp";
import monitorPerson from "@/assets/products/monitor-person.webp";
import monitorReports from "@/assets/products/monitor-reports.webp";
import monitorPhone from "@/assets/products/monitor-phone.webp";
import erpDashboard from "@/assets/products/erp-dashboard.webp";
import erpInvoices from "@/assets/products/erp-invoices.webp";
import erpNewInvoice from "@/assets/products/erp-new-invoice.webp";
import erpPipeline from "@/assets/products/erp-pipeline.webp";
import erpPhone from "@/assets/products/erp-phone.webp";
import mailInbox from "@/assets/products/mail-inbox.webp";
import mailCompose from "@/assets/products/mail-compose.webp";
import mailDark from "@/assets/products/mail-dark.webp";
import mailPhone from "@/assets/products/mail-phone.webp";

export const PRODUCTS = [
  {
    id: "tasks",
    name: "Plivix Tasks",
    word: "Tasks",
    short: "Projects, chat and meetings",
    title: "Work, and the talk about it, in one app",
    lead: "Plan a project, assign it, discuss it and meet about it without changing windows.",
    also: "Also in Tasks: docs, a notepad, sprints, recurring tasks, checklists and reports.",
    ground: "#d4cbff",
    views: [
      { icon: "kanban", label: "Tasks", text: "See any list as a board, calendar, Gantt chart or table. Give each task an owner, a date and a priority.", image: tasksHome, alt: "Plivix Tasks home screen with recent work, an agenda and a personal task list" },
      { icon: "chat", label: "Chat", text: "Channels, threads and direct messages, next to the work they are about.", image: tasksChat, alt: "A team channel in Plivix Tasks with messages, replies and reactions" },
      { icon: "target", label: "Goals", text: "Set targets as a number, an amount of money, a yes or no, or a set of tasks, and watch them fill up.", image: tasksGoals, alt: "Seven goals in Plivix Tasks, each with its progress and due date" },
      { icon: "brush", label: "Whiteboards", text: "Sketch an idea, then turn it into a task from the same board.", image: tasksWhiteboard, alt: "A whiteboard in Plivix Tasks with coloured boxes joined by arrows" },
      { icon: "video", label: "Meetings", text: "Rooms for video calls and screen sharing, and a list of every meeting coming up.", image: tasksMeetings, alt: "Upcoming meetings in Plivix Tasks, with a button to join" },
      { icon: "phone", label: "On your phone", text: "The same lists, chat and tasks, with a bottom bar made for one hand.", image: tasksPhone, phone: true, alt: "A task list in Plivix Tasks on a phone" },
    ],
  },
  {
    id: "monitor",
    name: "Plivix Monitor",
    word: "Monitor",
    short: "Remote team hours and activity",
    title: "Know how a remote team’s day is going",
    lead: "Hours, activity and screens during working hours, for managers who can’t walk over to a desk.",
    also: "Everyone accepts the monitoring policy before it starts, and can see all of their own data. Every live view and remote session is written to a log.",
    ground: "#080808",
    views: [
      { icon: "users", label: "Team", text: "One card for each person: active, idle or offline, hours today and the app they are in.", image: monitorTeam, alt: "Plivix Monitor team page with a card for each person" },
      { icon: "clock", label: "One person’s day", text: "A timeline from the first start to the last activity, with screenshots taken along the way.", image: monitorPerson, alt: "One person's day in Plivix Monitor: hours, timeline and screenshots" },
      { icon: "chart", label: "Reports", text: "Hours, late arrivals, overtime and time per task for any dates, ready to export as CSV or PDF.", image: monitorReports, alt: "Team report in Plivix Monitor with totals and hours for each person" },
      { icon: "phone", label: "On your phone", text: "Check the team, their hours and the reports from anywhere.", image: monitorPhone, phone: true, alt: "Plivix Monitor team page on a phone" },
    ],
  },
  {
    id: "erp",
    name: "PlivixERP",
    word: "ERP",
    short: "Sales, stock and accounts",
    title: "Sales, stock and accounts that agree with each other",
    lead: "A quotation becomes an order, a delivery, an invoice and a payment. You type it once.",
    also: "Also in PlivixERP: point of sale, purchasing, manufacturing, projects and support. HR and payroll, schools, hospitals, loans and real estate are modules you can switch on.",
    ground: "#2c2167",
    views: [
      { icon: "dashboard", label: "Dashboard", text: "Sales this month, who owes you, what you owe and what is in stock, on the first screen.", image: erpDashboard, alt: "PlivixERP dashboard with sales, money owed and top products" },
      { icon: "invoice", label: "Invoices", text: "Search and filter every invoice, and see at a glance which are still unpaid.", image: erpInvoices, alt: "List of sales invoices in PlivixERP" },
      { icon: "calculator", label: "New invoice", text: "Prices, taxes and totals are worked out as you type. Print it, save a PDF or email it.", image: erpNewInvoice, alt: "New sales invoice form in PlivixERP" },
      { icon: "handshake", label: "Sales pipeline", text: "Follow each opportunity from the first call to a signed deal, with its value and closing date.", image: erpPipeline, alt: "Sales opportunities in PlivixERP with stage, amount and closing date" },
      { icon: "phone", label: "On your phone", text: "The same figures and records, wherever you are. Choose from 18 languages.", image: erpPhone, phone: true, alt: "PlivixERP dashboard on a phone" },
    ],
  },
  {
    id: "mail",
    name: "Plivix Mail",
    word: "Mail",
    short: "Email on your own domain",
    title: "Email with your own name on it",
    lead: "Mailboxes on your company’s domain, in a webmail that looks like the rest of your apps.",
    also: "Prefer the mail app you already have? Plivix Mail also works with apps that support IMAP.",
    ground: "#d4cbff",
    views: [
      { icon: "mail", label: "Inbox", text: "Folders, the message list and the open message side by side.", image: mailInbox, alt: "Plivix Mail inbox with a message open" },
      { icon: "pen", label: "Write", text: "Attachments, saved replies, signatures and read receipts are beside the message.", image: mailCompose, alt: "Writing a message in Plivix Mail" },
      { icon: "moon", label: "Dark mode", text: "One click, for late evenings.", image: mailDark, alt: "Plivix Mail inbox in dark mode" },
      { icon: "phone", label: "On your phone", text: "Read, search and write from the browser, with nothing to set up.", image: mailPhone, phone: true, alt: "Plivix Mail inbox on a phone" },
    ],
  },
];
