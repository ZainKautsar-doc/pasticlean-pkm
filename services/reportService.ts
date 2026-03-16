import { promises as fs } from "fs";
import path from "path";
import { CreateReportPayload, Report, ReportStatus } from "@/types/report";

const reportsFilePath = path.join(process.cwd(), "data", "reports.json");

async function readReports(): Promise<Report[]> {
  const raw = await fs.readFile(reportsFilePath, "utf-8");
  return JSON.parse(raw) as Report[];
}

async function writeReports(reports: Report[]): Promise<void> {
  await fs.writeFile(reportsFilePath, JSON.stringify(reports, null, 2), "utf-8");
}

export async function createReport(payload: CreateReportPayload): Promise<Report> {
  const reports = await readReports();
  const nextId = reports.length > 0 ? Math.max(...reports.map((report) => report.id)) + 1 : 1;

  const report: Report = {
    id: nextId,
    user_id: payload.user_id,
    title: payload.title.trim(),
    description: payload.description.trim(),
    waste_type: payload.waste_type,
    photo: payload.photo,
    latitude: payload.latitude,
    longitude: payload.longitude,
    status: "pending",
    created_at: new Date().toISOString().slice(0, 10),
  };

  await writeReports([report, ...reports]);
  return report;
}

export async function getReportsByUser(userId: number): Promise<Report[]> {
  const reports = await readReports();
  return reports.filter((report) => report.user_id === userId);
}

export async function getAllReports(): Promise<Report[]> {
  return readReports();
}

export async function updateReportStatus(id: number, status: ReportStatus): Promise<Report | null> {
  const reports = await readReports();
  const index = reports.findIndex((report) => report.id === id);

  if (index === -1) {
    return null;
  }

  const updated = { ...reports[index], status };
  reports[index] = updated;
  await writeReports(reports);

  return updated;
}
