import React from "react";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  TrendingUp, 
  Activity, 
  Clock, 
  ArrowUpRight, 
  Search, 
  Bell, 
  MoreVertical,
  LogOut
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/context/AuthContext";
import AdminLoginForm from "@/components/auth/AdminLoginForm";

const stats = [
  {
    title: "Total Projects",
    value: "1,284",
    change: "+12.5%",
    icon: LayoutDashboard,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    title: "Active Users",
    value: "8,432",
    change: "+18.2%",
    icon: Users,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    title: "Monthly Revenue",
    value: "$42,500",
    change: "+7.4%",
    icon: TrendingUp,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    title: "System Uptime",
    value: "99.99%",
    change: "Stable",
    icon: Activity,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
];

const recentActivity = [
  {
    id: "1",
    user: "Alex Johnson",
    email: "alex@addistech.com",
    action: "Updated ESP32 Training",
    date: "2 mins ago",
    status: "Completed",
  },
  {
    id: "2",
    user: "Sarah Chen",
    email: "sarah@addistech.com",
    action: "Created new Product: AddisThings",
    date: "1 hour ago",
    status: "Processing",
  },
  {
    id: "3",
    user: "Michael Ross",
    email: "michael@addistech.com",
    action: "System maintenance",
    date: "3 hours ago",
    status: "Completed",
  },
  {
    id: "4",
    user: "Emma Wilson",
    email: "emma@addistech.com",
    action: "New user registered",
    date: "5 hours ago",
    status: "Review",
  },
  {
    id: "5",
    user: "David Kim",
    email: "david@addistech.com",
    action: "Database backup",
    date: "Yesterday",
    status: "Completed",
  },
];

const AdminPage = () => {
  const { isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-zinc-50 pt-20">
        <AdminLoginForm />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 pt-20">
      <div className="flex flex-col lg:flex-row h-[calc(100vh-80px)]">
        {/* Sidebar */}
        <aside className="hidden lg:flex w-64 flex-col bg-white border-r border-zinc-200 p-6 space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-4 px-2">
              Dashboard
            </p>
            <nav className="space-y-1">
              {[
                { icon: LayoutDashboard, label: "Overview", active: true },
                { icon: Users, label: "Users", active: false },
                { icon: TrendingUp, label: "Analytics", active: false },
                { icon: Activity, label: "Logs", active: false },
                { icon: Settings, label: "Settings", active: false },
              ].map((item) => (
                <button
                  key={item.label}
                  className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    item.active
                      ? "bg-primary/10 text-primary"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-auto pt-6 border-t border-zinc-100">
            <button 
              onClick={logout}
              className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-zinc-900">Admin Dashboard</h1>
                <p className="text-zinc-500">Welcome back, System Admin.</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative hidden md:block">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                  <Input 
                    placeholder="Search..." 
                    className="pl-10 w-64 bg-white border-zinc-200 rounded-full h-10"
                  />
                </div>
                <Button variant="outline" size="icon" className="rounded-full relative">
                  <Bell className="h-4 w-4" />
                  <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
                </Button>
                <Avatar className="h-10 w-10 border border-zinc-200">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-primary/10 text-primary font-bold">AD</AvatarFallback>
                </Avatar>
                <Button variant="ghost" size="icon" className="lg:hidden" onClick={logout}>
                   <LogOut className="h-5 w-5 text-red-600" />
                </Button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium text-zinc-500">{stat.title}</CardTitle>
                      <div className={`p-2 rounded-lg ${stat.bg}`}>
                        <stat.icon className={`h-4 w-4 ${stat.color}`} />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1">
                        <span className="text-green-500 font-medium flex items-center">
                          {stat.change} <ArrowUpRight className="h-3 w-3 ml-0.5" />
                        </span>
                        <span>from last month</span>
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Content Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Activity Table */}
              <Card className="lg:col-span-2 border-none shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>Real-time updates across the platform</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">View All</Button>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow className="hover:bg-transparent border-zinc-100">
                        <TableHead>User</TableHead>
                        <TableHead>Activity</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {recentActivity.map((activity) => (
                        <TableRow key={activity.id} className="hover:bg-zinc-50 transition-colors border-zinc-100">
                          <TableCell>
                            <div className="font-medium">{activity.user}</div>
                            <div className="text-xs text-zinc-500">{activity.email}</div>
                          </TableCell>
                          <TableCell className="text-zinc-600">{activity.action}</TableCell>
                          <TableCell className="text-zinc-500">{activity.date}</TableCell>
                          <TableCell>
                            <Badge 
                              variant="outline" 
                              className={
                                activity.status === "Completed" 
                                  ? "bg-green-50 text-green-700 border-green-200" 
                                  : activity.status === "Processing"
                                  ? "bg-blue-50 text-blue-700 border-blue-200"
                                  : "bg-orange-50 text-orange-700 border-orange-200"
                              }
                            >
                              {activity.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Quick Info / Tips */}
              <div className="space-y-8">
                <Card className="bg-primary text-primary-foreground border-none shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      System Health
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm opacity-90">
                      All systems are operational. Last check performed 5 minutes ago.
                    </p>
                    <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                      <div className="bg-white h-full w-[98%] rounded-full"></div>
                    </div>
                    <Button variant="secondary" className="w-full">Run Diagnostic</Button>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-sm">
                  <CardHeader>
                    <CardTitle>Team Notifications</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex gap-4 p-3 rounded-lg hover:bg-zinc-50 transition-colors">
                        <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0"></div>
                        <div>
                          <p className="text-sm font-medium">New design proposal for Addis Medical</p>
                          <p className="text-xs text-zinc-500">2 hours ago by Sarah C.</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminPage;