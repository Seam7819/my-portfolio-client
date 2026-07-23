
import { SAMPLE_PROJECTS } from "./sampleProjects";

export const getAllProjects = async (): Promise<any[]> => {
  try {
    const baseApi = process.env.NEXT_PUBLIC_BASE_API || process.env.NEXT_PUBLIC_API_URL || "";
    const url = baseApi ? baseApi.replace(/\/$/, "") + "/projects" : "";

    if (!url) {
      return SAMPLE_PROJECTS;
    }

    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch projects");

    const result = await res.json();
    const data = result && result.success ? result.data : result;

    if (!Array.isArray(data) || data.length === 0) {
      return SAMPLE_PROJECTS;
    }

    return data;
  } catch (err) {
    console.error("Error fetching projects:", err);
    return SAMPLE_PROJECTS;
  }
};