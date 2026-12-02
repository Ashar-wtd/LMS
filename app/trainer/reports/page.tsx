import type { Metadata } from "next";
import { ReportCardGrid } from "@/components/trainer/report-card-grid";
import { TRAINER_REPORT_ROWS } from "@/config/trainer-reports";

export const metadata: Metadata = {
  title: "Reports",
};

export default function TrainerReportsPage() {
  return (
    <>
      <h1 className="sr-only">Reports</h1>
      <ReportCardGrid rows={TRAINER_REPORT_ROWS} />
    </>
  );
}
