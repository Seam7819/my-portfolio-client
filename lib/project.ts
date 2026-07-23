
import { SAMPLE_PROJECTS } from "./sampleProjects";

export const getAllProjects = async () => {
  try {
    const baseApi = process.env.NEXT_PUBLIC_BASE_API || process.env.NEXT_PUBLIC_API_URL || "/api";
    const url = baseApi.replace(/\/$/, "") + "/projects";

    const res = await fetch(url, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch projects");
    
    const result = await res.json();
 
    const data = result && result.success ? result.data : result;

    // If API returns nothing, fallback to local sample projects so the UI shows content.
    if (!data || (Array.isArray(data) && data.length === 0)) {
      return SAMPLE_PROJECTS;
    }

    return data;
  } catch (err) {
    console.error("Error fetching projects:", err);
    return [];
  }
};