import { supabase } from "@/lib/supabase";

const BASE = import.meta.env.VITE_API_BASE_URL;

export type TimelineEvent = { time: string; description: string };

export type Finding = { title: string; body: string; why_it_matters: string };

export type Report = {
  investigation_code: string;
  target_url: string;
  status: "running" | "complete" | "failed";
  risk_level: "High" | "Medium" | "Low" | null;
  confidence: number | null;
  significant_indicators: number | null;
  conclusion: string | null;
  created_at: string;
  evidence: { High: Finding[]; Medium: Finding[]; Low: Finding[] };
  timeline: TimelineEvent[];
  intelligence: Record<string, { key: string; value: string }[]>;
};

export type InvestigationSummary = Report;

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request(path: string, init?: RequestInit) {
  if (!BASE) throw new ApiError("The API address is not configured.", 0);

  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw new ApiError("Your session has expired. Please log in again.", 401);

  let res: Response;
  try {
    res = await fetch(`${BASE}${path}`, {
      ...init,
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
  } catch {
    throw new ApiError("Could not reach the CipherQuest service. Please try again.", 0);
  }

  if (!res.ok) {
    let detail = "Something went wrong. Please try again.";
    try {
      const body = await res.json();
      if (typeof body.detail === "string") detail = body.detail;
    } catch {
      // keep the default message
    }
    throw new ApiError(detail, res.status);
  }
  return res.json();
}

export function createInvestigation(url: string): Promise<{
  id: string;
  investigation_code: string;
  status: string;
}> {
  return request("/investigations", { method: "POST", body: JSON.stringify({ url }) });
}

export function getInvestigation(code: string): Promise<InvestigationSummary> {
  return request(`/investigations/${encodeURIComponent(code)}`);
}

// Public: no login needed, so shared report links work for anyone who has the code.
export async function getPublicReport(code: string): Promise<Report> {
  if (!BASE) throw new ApiError("The API address is not configured.", 0);

  let res: Response;
  try {
    res = await fetch(`${BASE}/reports/${encodeURIComponent(code)}`);
  } catch {
    throw new ApiError("Could not reach the CipherQuest service. Please try again.", 0);
  }

  if (res.status === 404) throw new ApiError("This report could not be found.", 404);
  if (!res.ok) throw new ApiError("Something went wrong loading this report.", res.status);
  return res.json();
}
