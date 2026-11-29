import type { Metadata } from "next";

import { ResumeView } from "@/components/resume/resume-view";

export const metadata: Metadata = {
  title: "Resume",
  description: "Kenz Salih's skills, experience and education, readable as a full-stack developer, ERP & ops engineer or mobile app developer, with a downloadable PDF.",
};

export default function ResumePage() {
  return <ResumeView />;
}
