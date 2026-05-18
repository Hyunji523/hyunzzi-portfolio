import type { Profile, Experience, SkillGroup } from "@/types";
import data from "./resume.json";

export const profile  = data.profile  as Profile;
export const experiences = data.experiences as Experience[];
export const skills   = data.skills   as SkillGroup[];
