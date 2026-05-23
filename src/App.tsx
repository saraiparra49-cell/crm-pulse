import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { ChatsView } from "./components/ChatsView";
import { OrdersView } from "./components/OrdersView";
import { PlaceholderView } from "./components/PlaceholderView";
import type { View } from "./types";

const viewTitles: Record<View, string> = {
  dashboard: "Dashboard",
  chats: "Chats",
  orders: "Pedidos",
  customers: "Clientes",
  products: "Productos",
};

export default function App() {
  const [activeView, setActiveView] = useState<View>("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderView = () => {
    switch (activeView) {
      case "dashboard":
        return <Dashboard onNavigate={setActiveView} />;
      case "chats":
        return <ChatsView />;
      case "orders":
        return <OrdersView />;
      case "customers":
        return (
          <PlaceholderView
            title="Clientes"
            description="Gestiona tu base de clientes, historial de compras y segmentación."
          />
        );
      case "products":
        return (
          <PlaceholderView
            title="Productos"
            description="Catálogo, inventario y precios de tu tienda ecommerce."
          />
        );
    }
  };

  const isFullBleed = activeView === "chats";

  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      <Sidebar
        activeView={activeView}
        onNavigate={setActiveView}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
      />

      <main className="flex flex-1 flex-col overflow-hidden">
        {!isFullBleed && activeView !== "dashboard" && (
          <div className="hidden border-b border-border-subtle px-6 py-3 text-sm text-text-subtle sm:block">
            CRM Pulse / {viewTitles[activeView]}
          </div>
        )}

        <div className={`flex-1 overflow-hidden ${isFullBleed ? "" : "overflow-y-auto"}`}>
          {renderView()}
        </div>
      </main>
    </div>
  );
}
