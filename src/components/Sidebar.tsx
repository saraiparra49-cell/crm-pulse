import {
  LayoutDashboard,
  MessageSquare,
  Package,
  Users,
  ShoppingBag,
  Search,
  Bell,
  Settings,
  ChevronLeft,
  Zap,
} from "lucide-react";
import type { View } from "../types";

interface SidebarProps {
  activeView: View;
  onNavigate: (view: View) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const navItems: { id: View; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "chats", label: "Chats", icon: MessageSquare, badge: 6 },
  { id: "orders", label: "Pedidos", icon: Package },
  { id: "customers", label: "Clientes", icon: Users },
  { id: "products", label: "Productos", icon: ShoppingBag },
];

export function Sidebar({
  activeView,
  onNavigate,
  collapsed,
  onToggleCollapse,
}: SidebarProps) {
  return (
    <aside
      className={`flex flex-col border-r border-border bg-surface-raised transition-all duration-300 ${
        collapsed ? "w-[72px]" : "w-64"
      }`}
    >
      <div className="flex h-16 items-center gap-3 border-b border-border-subtle px-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-muted shadow-[0_0_20px_var(--color-accent-glow)]">
          <Zap className="h-5 w-5 text-white" strokeWidth={2.5} />
        </div>
        {!collapsed && (
          <div className="min-w-0 animate-fade-in">
            <p className="truncate text-sm font-semibold tracking-tight">CRM Pulse</p>
            <p className="truncate text-xs text-text-subtle">Ecommerce</p>
          </div>
        )}
      </div>

      {!collapsed && (
        <div className="px-3 pt-4">
          <div className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2">
            <Search className="h-4 w-4 shrink-0 text-text-subtle" />
            <input
              type="text"
              placeholder="Buscar..."
              className="w-full bg-transparent text-sm text-text placeholder:text-text-subtle outline-none"
            />
            <kbd className="hidden rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-text-subtle sm:inline">
              ⌘K
            </kbd>
          </div>
        </div>
      )}

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map(({ id, label, icon: Icon, badge }) => {
          const active = activeView === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              title={collapsed ? label : undefined}
              className={`group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-accent-glow text-accent"
                  : "text-text-muted hover:bg-surface-overlay hover:text-text"
              }`}
            >
              {active && (
                <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-accent" />
              )}
              <Icon className={`h-[18px] w-[18px] shrink-0 ${active ? "text-accent" : ""}`} />
              {!collapsed && <span className="truncate">{label}</span>}
              {!collapsed && badge !== undefined && badge > 0 && (
                <span className="ml-auto rounded-full bg-accent-muted px-2 py-0.5 text-[10px] font-semibold text-white">
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-border-subtle p-3 space-y-1">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-text-muted transition-colors hover:bg-surface-overlay hover:text-text"
        >
          <Bell className="h-[18px] w-[18px] shrink-0" />
          {!collapsed && <span>Notificaciones</span>}
        </button>
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-text-muted transition-colors hover:bg-surface-overlay hover:text-text"
        >
          <Settings className="h-[18px] w-[18px] shrink-0" />
          {!collapsed && <span>Configuración</span>}
        </button>

        <button
          type="button"
          onClick={onToggleCollapse}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-text-subtle transition-colors hover:bg-surface-overlay hover:text-text-muted"
        >
          <ChevronLeft
            className={`h-[18px] w-[18px] shrink-0 transition-transform ${collapsed ? "rotate-180" : ""}`}
          />
          {!collapsed && <span>Colapsar</span>}
        </button>
      </div>

      <div className="border-t border-border-subtle p-3">
        <div className={`flex items-center gap-3 ${collapsed ? "justify-center" : ""}`}>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-muted text-xs font-semibold text-white">
            SA
          </div>
          {!collapsed && (
            <div className="min-w-0 animate-fade-in">
              <p className="truncate text-sm font-medium">Sarai Admin</p>
              <p className="truncate text-xs text-text-subtle">admin@crmpulse.com</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
