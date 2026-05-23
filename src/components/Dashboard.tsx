import { ArrowUpRight, MessageSquare, Package, TrendingUp, Users } from "lucide-react";
import { orders, chats } from "../data/mock";
import { formatCurrency } from "../utils";

interface DashboardProps {
  onNavigate: (view: "chats" | "orders") => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const totalRevenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const unreadChats = chats.reduce((sum, c) => sum + c.unread, 0);

  const stats = [
    {
      label: "Ingresos del mes",
      value: formatCurrency(totalRevenue),
      change: "+12.4%",
      icon: TrendingUp,
      color: "text-success",
    },
    {
      label: "Pedidos activos",
      value: String(orders.filter((o) => !["delivered", "cancelled"].includes(o.status)).length),
      change: `${pendingOrders} pendientes`,
      icon: Package,
      color: "text-accent",
    },
    {
      label: "Chats sin leer",
      value: String(unreadChats),
      change: `${chats.length} conversaciones`,
      icon: MessageSquare,
      color: "text-warning",
    },
    {
      label: "Clientes nuevos",
      value: "24",
      change: "+8 esta semana",
      icon: Users,
      color: "text-accent",
    },
  ];

  const recentOrders = orders.slice(0, 4);

  return (
    <div className="animate-fade-in space-y-6 p-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-text-muted">
          Resumen de tu tienda — sábado, 23 de mayo de 2026
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-surface-raised p-5 transition-colors hover:border-border/80"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-text-muted">{stat.label}</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight">{stat.value}</p>
                <p className={`mt-1 text-xs font-medium ${stat.color}`}>{stat.change}</p>
              </div>
              <div className="rounded-lg bg-surface-overlay p-2.5">
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-border bg-surface-raised">
          <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
            <h2 className="font-semibold">Pedidos recientes</h2>
            <button
              type="button"
              onClick={() => onNavigate("orders")}
              className="flex items-center gap-1 text-sm text-accent hover:text-accent/80"
            >
              Ver todos
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
          <ul className="divide-y divide-border-subtle">
            {recentOrders.map((order) => (
              <li key={order.id} className="flex items-center justify-between px-5 py-3.5">
                <div>
                  <p className="text-sm font-medium">{order.customer}</p>
                  <p className="text-xs text-text-subtle">{order.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{formatCurrency(order.total)}</p>
                  <p className="text-xs capitalize text-text-subtle">{order.status}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-surface-raised">
          <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
            <h2 className="font-semibold">Chats activos</h2>
            <button
              type="button"
              onClick={() => onNavigate("chats")}
              className="flex items-center gap-1 text-sm text-accent hover:text-accent/80"
            >
              Abrir inbox
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
          <ul className="divide-y divide-border-subtle">
            {chats.slice(0, 4).map((chat) => (
              <li key={chat.id} className="flex items-center gap-3 px-5 py-3.5">
                <div className="relative">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-overlay text-xs font-semibold">
                    {chat.avatar}
                  </div>
                  {chat.online && (
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-surface-raised bg-success" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{chat.name}</p>
                  <p className="truncate text-xs text-text-subtle">{chat.lastMessage}</p>
                </div>
                {chat.unread > 0 && (
                  <span className="rounded-full bg-accent-muted px-2 py-0.5 text-[10px] font-semibold text-white">
                    {chat.unread}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
