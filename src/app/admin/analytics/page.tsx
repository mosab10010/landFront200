"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BarChart3,
  TrendingUp,
  Users,
  FileText,
  Calendar,
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  Edit,
  AlertCircle,
} from "lucide-react";
import { Permit, PermitStatus, PermitType } from "@/types";

export default function AdminAnalyticsPage() {
  const [permits, setPermits] = useState<Permit[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeFilter, setTimeFilter] = useState("all");

  useEffect(() => {
    fetchPermits();
  }, []);

  const fetchPermits = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/admin/permits");
      if (response.ok) {
        const data = await response.json();
        setPermits(data);
      }
    } catch (error) {
      console.error("Error fetching permits:", error);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredPermits = () => {
    if (timeFilter === "all") return permits;

    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    return permits.filter((permit) => {
      const permitDate = new Date(permit.createdAt);
      switch (timeFilter) {
        case "7days":
          return permitDate >= sevenDaysAgo;
        case "30days":
          return permitDate >= thirtyDaysAgo;
        default:
          return true;
      }
    });
  };

  const getStatusStats = () => {
    const filtered = getFilteredPermits();
    const total = filtered.length;

    return {
      total,
      pending: filtered.filter((p) => p.status === PermitStatus.PENDING).length,
      approved: filtered.filter((p) => p.status === PermitStatus.APPROVED)
        .length,
      rejected: filtered.filter((p) => p.status === PermitStatus.REJECTED)
        .length,
      editRequested: filtered.filter(
        (p) => p.status === PermitStatus.EDIT_REQUESTED
      ).length,
    };
  };

  const getTypeStats = () => {
    const filtered = getFilteredPermits();
    const typeCounts: Record<string, number> = {};

    filtered.forEach((permit) => {
      typeCounts[permit.permitType] = (typeCounts[permit.permitType] || 0) + 1;
    });

    return typeCounts;
  };

  const getMonthlyStats = () => {
    const filtered = getFilteredPermits();
    const monthlyData: Record<string, number> = {};

    filtered.forEach((permit) => {
      const date = new Date(permit.createdAt);
      const monthKey = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;
      monthlyData[monthKey] = (monthlyData[monthKey] || 0) + 1;
    });

    return monthlyData;
  };

  const getPermitTypeLabel = (type: string) => {
    const typeLabels: Record<string, string> = {
      COMMERCIAL_EVENT: "فعالية تجارية",
      CONSTRUCTION: "بناء",
      LAND_USE: "استخدام أرض",
      TEMPORARY_STRUCTURE: "هيكل مؤقت",
    };
    return typeLabels[type] || type;
  };

  const getStatusLabel = (status: PermitStatus) => {
    const statusLabels: Record<PermitStatus, string> = {
      [PermitStatus.PENDING]: "في الانتظار",
      [PermitStatus.APPROVED]: "تمت الموافقة",
      [PermitStatus.REJECTED]: "مرفوض",
      [PermitStatus.EDIT_REQUESTED]: "طلب تعديل",
    };
    return statusLabels[status];
  };

  const getStatusColor = (status: PermitStatus) => {
    const statusColors: Record<PermitStatus, string> = {
      [PermitStatus.PENDING]: "bg-yellow-100 text-yellow-800",
      [PermitStatus.APPROVED]: "bg-green-100 text-green-800",
      [PermitStatus.REJECTED]: "bg-red-100 text-red-800",
      [PermitStatus.EDIT_REQUESTED]: "bg-blue-100 text-blue-800",
    };
    return statusColors[status];
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center h-64">
          <div className="text-lg">جاري التحميل...</div>
        </div>
      </div>
    );
  }

  const statusStats = getStatusStats();
  const typeStats = getTypeStats();
  const monthlyStats = getMonthlyStats();

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          تحليلات وإحصائيات
        </h1>
        <p className="text-gray-600">نظرة شاملة على طلبات التصاريح</p>
      </div>

      {/* Time Filter */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">الفترة الزمنية:</span>
            <Select value={timeFilter} onValueChange={setTimeFilter}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الفترات</SelectItem>
                <SelectItem value="7days">آخر 7 أيام</SelectItem>
                <SelectItem value="30days">آخر 30 يوم</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              إجمالي الطلبات
            </CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{statusStats.total}</div>
            <p className="text-xs text-muted-foreground">
              {timeFilter === "all"
                ? "جميع الفترات"
                : timeFilter === "7days"
                ? "آخر 7 أيام"
                : "آخر 30 يوم"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">معدل الموافقة</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {statusStats.total > 0
                ? Math.round((statusStats.approved / statusStats.total) * 100)
                : 0}
              %
            </div>
            <p className="text-xs text-muted-foreground">
              {statusStats.approved} من {statusStats.total}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              متوسط وقت المعالجة
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3-5 أيام</div>
            <p className="text-xs text-muted-foreground">متوقع</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">طلبات جديدة</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{statusStats.pending}</div>
            <p className="text-xs text-muted-foreground">تتطلب مراجعة</p>
          </CardContent>
        </Card>
      </div>

      {/* Status Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              توزيع الحالات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(statusStats).map(([key, value]) => {
                if (key === "total") return null;
                const status = key as PermitStatus;
                const percentage =
                  statusStats.total > 0
                    ? Math.round((value / statusStats.total) * 100)
                    : 0;

                return (
                  <div key={key} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(status)}>
                        {getStatusLabel(status)}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{value}</span>
                      <span className="text-xs text-gray-500">
                        ({percentage}%)
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              توزيع أنواع التصاريح
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(typeStats).map(([type, count]) => {
                const percentage =
                  statusStats.total > 0
                    ? Math.round((count / statusStats.total) * 100)
                    : 0;

                return (
                  <div key={type} className="flex items-center justify-between">
                    <span className="text-sm font-medium">
                      {getPermitTypeLabel(type)}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{count}</span>
                      <span className="text-xs text-gray-500">
                        ({percentage}%)
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            النشاط الأخير
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {getFilteredPermits()
              .sort(
                (a, b) =>
                  new Date(b.createdAt).getTime() -
                  new Date(a.createdAt).getTime()
              )
              .slice(0, 10)
              .map((permit) => (
                <div
                  key={permit.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <div>
                      <p className="text-sm font-medium">
                        طلب جديد من {permit.applicantName}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(permit.createdAt).toLocaleDateString("ar-SA")}{" "}
                        - {getPermitTypeLabel(permit.permitType)}
                      </p>
                    </div>
                  </div>
                  <Badge className={getStatusColor(permit.status)}>
                    {getStatusLabel(permit.status)}
                  </Badge>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
