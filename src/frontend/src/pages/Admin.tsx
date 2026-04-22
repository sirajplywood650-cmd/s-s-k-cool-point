import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAdminCheck, useRegisterAdmin } from "@/hooks/use-admin";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import {
  Calendar,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageSquare,
  Package,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";

const ADMIN_PASSWORD = "sskadmin2026";

export default function Admin() {
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const { data: isAdmin } = useAdminCheck();
  const registerAdmin = useRegisterAdmin();
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const handleAdminAccess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== ADMIN_PASSWORD) {
      setAuthError("Incorrect password. Please try again.");
      return;
    }
    if (!identity) {
      setAuthError("Please login first.");
      return;
    }
    await registerAdmin.mutateAsync();
    setPassword("");
    setAuthError("");
  };

  if (loginStatus !== "success" || !identity) {
    return (
      <div className="container py-20 flex flex-col items-center">
        <Card className="w-full max-w-md" data-ocid="admin.login.card">
          <CardContent className="p-8 space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold">Admin Access</h1>
              <p className="text-muted-foreground text-sm mt-1">
                Sign in with Internet Identity to continue
              </p>
            </div>
            <Button
              size="lg"
              className="w-full font-semibold"
              onClick={() => login()}
              data-ocid="admin.login.primary_button"
            >
              <ShieldCheck className="w-4 h-4 mr-2" /> Login with Internet
              Identity
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="container py-20 flex flex-col items-center">
        <Card className="w-full max-w-md" data-ocid="admin.password.card">
          <CardContent className="p-8 space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-primary" />
              </div>
              <h1 className="font-display text-2xl font-bold">
                Admin Authentication
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                Enter the admin password to access the dashboard
              </p>
            </div>
            <form onSubmit={handleAdminAccess} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="apass">Admin Password</Label>
                <Input
                  id="apass"
                  type="password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  data-ocid="admin.password.input"
                />
                {authError && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="admin.password.error_state"
                  >
                    {authError}
                  </p>
                )}
              </div>
              <Button
                type="submit"
                className="w-full font-semibold"
                disabled={registerAdmin.isPending}
                data-ocid="admin.password.submit_button"
              >
                {registerAdmin.isPending ? "Verifying..." : "Access Dashboard"}
              </Button>
            </form>
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-xs text-muted-foreground"
              onClick={clear}
              data-ocid="admin.logout.secondary_button"
            >
              <LogOut className="w-3.5 h-3.5 mr-1.5" /> Logout
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const DASHBOARD_LINKS = [
    {
      to: "/admin/bookings",
      icon: Calendar,
      label: "Service Bookings",
      desc: "View and manage all service requests",
      color: "bg-primary/10 text-primary",
    },
    {
      to: "/admin/products",
      icon: Package,
      label: "AC Products",
      desc: "Add, edit, or remove AC listings",
      color: "bg-success/10 text-success",
    },
    {
      to: "/admin/inquiries",
      icon: MessageSquare,
      label: "Inquiries",
      desc: "View customer messages and queries",
      color: "bg-secondary/40 text-secondary-foreground",
    },
  ];

  return (
    <div className="container py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">
            Admin Panel
          </p>
          <h1 className="font-display text-3xl font-bold flex items-center gap-2">
            <LayoutDashboard className="w-6 h-6" /> Dashboard
          </h1>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={clear}
          data-ocid="admin.logout.button"
        >
          <LogOut className="w-4 h-4 mr-2" /> Logout
        </Button>
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-5"
        data-ocid="admin.dashboard.section"
      >
        {DASHBOARD_LINKS.map((link, i) => {
          const Icon = link.icon;
          return (
            <Link
              to={link.to}
              key={link.to}
              data-ocid={`admin.dashboard.item.${i + 1}`}
            >
              <Card className="hover:shadow-elevated transition-smooth group cursor-pointer">
                <CardContent className="p-6 flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${link.color}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-base group-hover:text-primary transition-colors">
                      {link.label}
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {link.desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
