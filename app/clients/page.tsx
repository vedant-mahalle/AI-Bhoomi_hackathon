import { DashboardLayout } from "@/components/dashboard-layout"
import { ClientsManagement } from "@/components/clients-management"

export default function ClientsPage() {
  return (
    <DashboardLayout>
      <ClientsManagement />
    </DashboardLayout>
  )
}
