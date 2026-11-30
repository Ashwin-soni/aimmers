// Demo data for the student and admin dashboards (saved in the browser only).
// Every batch has its own students, attendance, weekly scores, homework and lectures.

const SCHOOL = ["Maths", "Science", "English", "Social Science"];
const COMMERCE = ["Accountancy", "Business Studies", "Economics", "English"];

export const BATCHES = [
  { id: "c6", name: "Class 6", subjects: SCHOOL, max: 30, count: 5 },
  { id: "c7", name: "Class 7", subjects: SCHOOL, max: 30, count: 5 },
  { id: "c8", name: "Class 8", subjects: SCHOOL, max: 30, count: 5 },
  { id: "c9", name: "Class 9", subjects: SCHOOL, max: 50, count: 6 },
  { id: "c10", name: "Class 10", subjects: SCHOOL, max: 50, count: 6 },
  { id: "c11c", name: "Class 11 Commerce", subjects: COMMERCE, max: 50, count: 5 },
  { id: "c12c", name: "Class 12 Commerce", subjects: COMMERCE, max: 50, count: 5 },
  { id: "caf", name: "CA Foundation", subjects: ["Accounting", "Business Laws", "Quantitative Aptitude", "Business Economics"], max: 100, count: 6 },
  { id: "cuet", name: "CUET", subjects: ["General Test", "English", "Domain Subject", "Mathematics"], max: 100, count: 5 },
];

const FIRST = ["Aarav", "Diya", "Kabir", "Anaya", "Vihaan", "Saanvi", "Reyansh", "Myra", "Arjun", "Ira", "Dev", "Kiara", "Rohan", "Navya", "Aditya", "Tara", "Ishaan", "Riya", "Yash", "Meera", "Krish", "Pari", "Vivaan", "Anvi", "Samar", "Zoya", "Neil", "Aisha", "Parth", "Sia", "Rudra", "Mahi", "Atharv", "Kavya", "Shaurya", "Tanvi", "Ayaan", "Nisha", "Veer", "Prisha", "Om", "Esha", "Lakshya", "Avni", "Harsh", "Jiya", "Manav", "Trisha"];
const LAST = ["Sharma", "Gupta", "Singh", "Patel", "Rao", "Mehta", "Jain", "Khan", "Verma", "Joshi", "Agarwal", "Nair", "Reddy", "Malhotra", "Kapoor", "Bansal", "Chopra", "Desai", "Iyer", "Saxena", "Tiwari", "Yadav", "Pandey", "Mishra"];
const KINDS = ["worksheet", "practice set", "chapter questions", "revision notes"];
const TOPICS = ["Chapter 1, full lesson", "Doubt clearing session", "Revision marathon"];

export const iso = (d) => {
  const x = new Date(d);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
};
const hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 9973; return h; };

function lastWeekdays(n) {
  const out = []; const d = new Date();
  while (out.length < n) { if (d.getDay() !== 0) out.unshift(iso(d)); d.setDate(d.getDate() - 1); }
  return out;
}

export function makeSeed() {
  const batches = BATCHES.map(({ id, name, subjects }) => ({ id, name, subjects }));
  const students = []; const attendance = {}; const homework = {}; const weeks = {}; const lectures = [];
  const dates = lastWeekdays(8);
  let n = 0, lid = 1;

  BATCHES.forEach((b) => {
    const mine = [];
    for (let i = 0; i < b.count; i++) {
      n++;
      mine.push({ id: `AIM${String(n).padStart(3, "0")}`, name: `${FIRST[(n * 5) % FIRST.length]} ${LAST[(n * 7) % LAST.length]}`, pass: `pass${n}`, batch: b.id, active: true });
    }
    students.push(...mine);

    attendance[b.id] = {}; homework[b.id] = {};
    dates.forEach((d, di) => {
      attendance[b.id][d] = {};
      homework[b.id][d] = { title: `${b.subjects[di % b.subjects.length]} ${KINDS[di % KINDS.length]}`, done: {} };
      mine.forEach((s) => {
        attendance[b.id][d][s.id] = hash(s.id + d) % 100 > 14;
        homework[b.id][d].done[s.id] = hash(d + s.id + "h") % 100 > 22;
      });
    });

    weeks[b.id] = [1, 2, 3].map((w) => ({
      n: w, title: `Week ${w} test`, max: b.max,
      scores: Object.fromEntries(mine.map((s) => [s.id, Math.round(b.max * (0.42 + (hash(s.id + w) % 50) / 100))])),
    }));

    TOPICS.forEach((t, i) => lectures.push({ id: lid++, batch: b.id, title: `${b.subjects[i % b.subjects.length]}: ${t}`, subject: b.subjects[i % b.subjects.length], url: "https://www.youtube.com/", date: dates[2 + i * 2] }));
  });

  const today = iso(new Date());
  const announcements = [
    { id: 1, target: "website", text: "Admissions open for Class 6 to 12, CA Foundation and CUET.", link: "/courses", linkText: "See courses", active: true, date: today },
    { id: 2, target: "students", batch: "all", text: "Weekly test this Saturday. Please bring your ID card.", active: true, date: today },
    { id: 3, target: "students", batch: "caf", text: "CA Foundation mock test, paper 1, on Sunday at 10 AM.", active: true, date: today },
  ];
  return { batches, students, attendance, homework, weeks, lectures, announcements };
}
