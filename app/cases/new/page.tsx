import { DashboardLayout } from "@/components/dashboard-layout"
import { CaseIntakeWizard } from "@/components/case-intake-wizard"

export default function NewCasePage() {
  return (
    <DashboardLayout>
      <CaseIntakeWizard />
    </DashboardLayout>
  )
}
