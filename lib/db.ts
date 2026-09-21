import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";

export type AttachmentMode = "school" | "external";
export type ApplicationStatus = "pending" | "approved" | "rejected";
export type PaymentStatus = "unpaid" | "paid";
export type ProjectStatus = "planned" | "ongoing" | "completed";

export interface Project {
  id: string;
  title: string;
  summary: string;
  description: string;
  imageUrl: string;
  status: ProjectStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Application {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  idNumber: string;
  institution: string;
  course: string;
  yearOfStudy: string;
  mode: AttachmentMode;
  orgName?: string;
  orgLocation?: string;
  supervisorName?: string;
  supervisorContact?: string;
  preferredUnit?: string;
  startDate: string;
  endDate: string;
  notes?: string;
  amount: number;
  currency: string;
  status: ApplicationStatus;
  paymentStatus: PaymentStatus;
  paymentMethod?: string;
  paymentRef?: string;
  paidAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Admin {
  id: string;
  username: string;
  passwordHash: string;
  createdAt: string;
}

export interface ThemeColors {
  cream: string;
  surface: string;
  surfaceSoft: string;
  ink: string;
  inkSoft: string;
  accentYellow: string;
  accentRed: string;
  accentGreen: string;
}

export const DEFAULT_THEME: ThemeColors = {
  cream: "#e7e1d3",
  surface: "#fdfbf6",
  surfaceSoft: "#f2ede1",
  ink: "#1e1c15",
  inkSoft: "#8b8471",
  accentYellow: "#f0c233",
  accentRed: "#ea5a3d",
  accentGreen: "#6f8f5b",
};

interface DbShape {
  admins: Admin[];
  projects: Project[];
  applications: Application[];
  theme: ThemeColors;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

const DEFAULT_ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "changeme123";

function seedData(): DbShape {
  const now = new Date().toISOString();
  const passwordHash = bcrypt.hashSync(DEFAULT_ADMIN_PASSWORD, 10);

  const projects: Project[] = [
    {
      id: crypto.randomUUID(),
      title: "Smart Campus Sensor Network",
      summary:
        "A low-power IoT sensor mesh monitoring occupancy, air quality and energy use across campus buildings.",
      description:
        "The R&D department is building a mesh of low-power environmental sensors deployed across lecture halls and labs. Data is streamed to a central dashboard used to optimise HVAC scheduling and report on campus sustainability metrics. Attaches students work on firmware, edge data pipelines and the visualisation dashboard.",
      imageUrl: "",
      status: "ongoing",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      title: "AI-Assisted Academic Advising",
      summary:
        "A recommendation engine that helps students plan course loads based on historical performance data.",
      description:
        "This project explores applying lightweight ML models to anonymised academic records to suggest course sequencing and flag students who may need early support. Currently in a research and data-pipeline phase.",
      imageUrl: "",
      status: "planned",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      title: "Departmental Records Digitisation",
      summary:
        "Migrating decades of paper attachment and research records into a searchable digital archive.",
      description:
        "A completed initiative that scanned, OCR'd and indexed over 20 years of departmental records, now searchable internally by staff and available for research reference.",
      imageUrl: "",
      status: "completed",
      createdAt: now,
      updatedAt: now,
    },
  ];

  return {
    admins: [
      {
        id: crypto.randomUUID(),
        username: DEFAULT_ADMIN_USERNAME,
        passwordHash,
        createdAt: now,
      },
    ],
    projects,
    applications: [],
    theme: { ...DEFAULT_THEME },
  };
}

function ensureDb(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    writeDb(seedData());
  }
}

function readDb(): DbShape {
  ensureDb();
  const raw = fs.readFileSync(DB_FILE, "utf-8");
  const data = JSON.parse(raw) as DbShape;
  // Self-heal older db.json files created before the theme field existed.
  if (!data.theme) data.theme = { ...DEFAULT_THEME };
  return data;
}

function writeDb(data: DbShape): void {
  const tmpFile = `${DB_FILE}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), "utf-8");
  fs.renameSync(tmpFile, DB_FILE);
}

// Serialise writes within a single process to avoid read-modify-write races.
let writeQueue: Promise<unknown> = Promise.resolve();
function withWriteLock<T>(fn: (db: DbShape) => T): Promise<T> {
  const run = writeQueue.then(() => {
    const db = readDb();
    const result = fn(db);
    writeDb(db);
    return result;
  });
  // Keep the queue alive even if this particular write rejects.
  writeQueue = run.catch(() => undefined);
  return run;
}

// ----- Projects -----

export function listProjects(): Project[] {
  return readDb().projects.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function getProject(id: string): Project | undefined {
  return readDb().projects.find((p) => p.id === id);
}

export async function createProject(
  input: Omit<Project, "id" | "createdAt" | "updatedAt">
): Promise<Project> {
  const now = new Date().toISOString();
  const project: Project = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  };
  await withWriteLock((db) => {
    db.projects.push(project);
  });
  return project;
}

export async function updateProject(
  id: string,
  input: Partial<Omit<Project, "id" | "createdAt" | "updatedAt">>
): Promise<Project | undefined> {
  return withWriteLock((db) => {
    const project = db.projects.find((p) => p.id === id);
    if (!project) return undefined;
    Object.assign(project, input, { updatedAt: new Date().toISOString() });
    return project;
  });
}

export async function deleteProject(id: string): Promise<boolean> {
  return withWriteLock((db) => {
    const before = db.projects.length;
    db.projects = db.projects.filter((p) => p.id !== id);
    return db.projects.length < before;
  });
}

// ----- Applications -----

export function listApplications(): Application[] {
  return readDb().applications.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function getApplication(id: string): Application | undefined {
  return readDb().applications.find((a) => a.id === id);
}

export async function createApplication(
  input: Omit<
    Application,
    "id" | "status" | "paymentStatus" | "createdAt" | "updatedAt"
  >
): Promise<Application> {
  const now = new Date().toISOString();
  const application: Application = {
    ...input,
    id: crypto.randomUUID(),
    status: "pending",
    paymentStatus: "unpaid",
    createdAt: now,
    updatedAt: now,
  };
  await withWriteLock((db) => {
    db.applications.push(application);
  });
  return application;
}

export async function updateApplication(
  id: string,
  input: Partial<Omit<Application, "id" | "createdAt" | "updatedAt">>
): Promise<Application | undefined> {
  return withWriteLock((db) => {
    const application = db.applications.find((a) => a.id === id);
    if (!application) return undefined;
    Object.assign(application, input, { updatedAt: new Date().toISOString() });
    return application;
  });
}

export function getStats() {
  const applications = listApplications();
  const paidApps = applications.filter((a) => a.paymentStatus === "paid");
  const unpaidApps = applications.filter((a) => a.paymentStatus === "unpaid");
  const approved = applications.filter((a) => a.status === "approved").length;
  const rejected = applications.filter((a) => a.status === "rejected").length;
  return {
    total: applications.length,
    paid: paidApps.length,
    unpaid: unpaidApps.length,
    paidAmount: paidApps.reduce((sum, a) => sum + a.amount, 0),
    unpaidAmount: unpaidApps.reduce((sum, a) => sum + a.amount, 0),
    pending: applications.filter((a) => a.status === "pending").length,
    approved,
    rejected,
    reviewed: approved + rejected,
    school: applications.filter((a) => a.mode === "school").length,
    external: applications.filter((a) => a.mode === "external").length,
  };
}

// ----- Admins -----

export function findAdminByUsername(username: string): Admin | undefined {
  return readDb().admins.find(
    (a) => a.username.toLowerCase() === username.toLowerCase()
  );
}

export function verifyAdminPassword(admin: Admin, password: string): boolean {
  return bcrypt.compareSync(password, admin.passwordHash);
}

// ----- Theme -----

export function getTheme(): ThemeColors {
  return readDb().theme;
}

export async function updateTheme(theme: ThemeColors): Promise<ThemeColors> {
  return withWriteLock((db) => {
    db.theme = theme;
    return db.theme;
  });
}
