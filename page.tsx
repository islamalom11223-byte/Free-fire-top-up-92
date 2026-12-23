import type { Metadata } from "next";
import AdminDashboard from "@/components/admin/admin-dashboard";
import AdminLogin from "@/components/admin/admin-login";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { listOrders } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    return <AdminLogin />;
  }

  const orders = await listOrders({ status: "all" });

  return (
    <AdminDashboard
      initialOrders={orders.map((order) => ({
        id: order.id,
        orderCode: order.orderCode,
        playerUid: order.playerUid,
        diamonds: order.diamonds,
        price: order.price,
        paymentMethod: order.paymentMethod,
        trxId: order.trxId,
        phone: order.phone,
        status: order.status,
        adminNote: order.adminNote,
        createdAt: order.createdAt.toISOString(),
        updatedAt: order.updatedAt.toISOString(),
      }))}
    />
  );
}
