"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle,
  XCircle,
  Edit,
  Eye,
  Search,
  Calendar,
  MapPin,
  User,
  FileText,
  Shield,
  TrendingUp,
  Clock,
  AlertTriangle,
} from "lucide-react";
import { Permit, PermitStatus } from "@/types";

export default function AdminPage() {
  const [permits, setPermits] = useState<Permit[]>([]);
  const [filteredPermits, setFilteredPermits] = useState<Permit[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [comment, setComment] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [showDetails, setShowDetails] = useState<{ [key: number]: boolean }>(
    {}
  );
  const [showRejectDialog, setShowRejectDialog] = useState<{
    [key: number]: boolean;
  }>({});
  const [showEditDialog, setShowEditDialog] = useState<{
    [key: number]: boolean;
  }>({});

  useEffect(() => {
    fetchPermits();
  }, []);

  const filterPermits = useCallback(() => {
    let filtered = permits;

    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter((permit) => permit.status === statusFilter);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (permit) =>
          permit.applicantName
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          permit.nationalIdOrCr.includes(searchTerm) ||
          permit.permitType.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredPermits(filtered);
  }, [permits, statusFilter, searchTerm]);

  useEffect(() => {
    filterPermits();
  }, [filterPermits]);

  const fetchPermits = async () => {
    try {
      const response = await fetch(
        "http://localhost:8080/api/admin/permits-list"
      );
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

  const handleAction = async (
    permitId: number,
    action: string,
    comment?: string
  ) => {
    setActionLoading(true);
    try {
      const response = await fetch(
        `http://localhost:8080/api/admin/permits/${permitId}/${action}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: comment ? JSON.stringify({ comment }) : undefined,
        }
      );

      if (response.ok) {
        await fetchPermits();
        // Reset dialog states
        setShowRejectDialog({});
        setShowEditDialog({});
        setComment("");
      }
    } catch (error) {
      console.error("Error performing action:", error);
    } finally {
      setActionLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      [PermitStatus.PENDING]: {
        label: "في الانتظار",
        className: "bg-yellow-100 text-yellow-800 border-yellow-200",
        icon: Clock,
      },
      [PermitStatus.APPROVED]: {
        label: "تمت الموافقة",
        className: "bg-green-100 text-green-800 border-green-200",
        icon: CheckCircle,
      },
      [PermitStatus.REJECTED]: {
        label: "مرفوض",
        className: "bg-red-100 text-red-800 border-red-200",
        icon: XCircle,
      },
      [PermitStatus.EDIT_REQUESTED]: {
        label: "طلب تعديل",
        className: "bg-blue-100 text-blue-800 border-blue-200",
        icon: Edit,
      },
    };

    const config = statusConfig[status as keyof typeof statusConfig];
    if (!config) return null;

    const Icon = config.icon;
    return (
      <Badge className={`${config.className} flex items-center gap-1`}>
        <Icon className="h-3 w-3" />
        {config.label}
      </Badge>
    );
  };

  const getPermitTypeLabel = (type: string) => {
    const typeLabels = {
      BUILDING: "تصريح بناء",
      AGRICULTURAL: "تصريح زراعي",
      COMMERCIAL_EVENT: "تصريح حدث تجاري",
      OTHER: "تصريح آخر",
    };
    return typeLabels[type as keyof typeof typeLabels] || type;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">جاري تحميل البيانات...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mb-6">
            <Shield className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            لوحة تحكم المشرف
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            إدارة طلبات التصاريح والموافقات. مراجعة واتخاذ القرارات بشأن الطلبات
            المقدمة.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                إجمالي الطلبات
              </CardTitle>
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="h-5 w-5 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">
                {permits.length}
              </div>
              <p className="text-xs text-gray-500 mt-1">جميع الطلبات</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                في الانتظار
              </CardTitle>
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">
                {
                  permits.filter((p) => p.status === PermitStatus.PENDING)
                    .length
                }
              </div>
              <p className="text-xs text-yellow-600 mt-1">تتطلب مراجعة</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                تمت الموافقة
              </CardTitle>
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">
                {
                  permits.filter((p) => p.status === PermitStatus.APPROVED)
                    .length
                }
              </div>
              <p className="text-xs text-green-600 mt-1">تمت الموافقة عليها</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                مرفوض
              </CardTitle>
              <div className="p-2 bg-red-100 rounded-lg">
                <XCircle className="h-5 w-5 text-red-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">
                {
                  permits.filter((p) => p.status === PermitStatus.REJECTED)
                    .length
                }
              </div>
              <p className="text-xs text-red-600 mt-1">تم رفضها</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="البحث في الطلبات..."
                    value={searchTerm}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setSearchTerm(e.target.value)
                    }
                    className="pl-10 bg-white/90 border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="flex h-10 w-full md:w-48 rounded-md border border-gray-200 bg-white/90 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 focus:outline-none"
              >
                <option value="all">جميع الحالات</option>
                <option value={PermitStatus.PENDING}>في الانتظار</option>
                <option value={PermitStatus.APPROVED}>تمت الموافقة</option>
                <option value={PermitStatus.REJECTED}>مرفوض</option>
                <option value={PermitStatus.EDIT_REQUESTED}>طلب تعديل</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Permits List */}
        <div className="space-y-4">
          {filteredPermits.map((permit) => (
            <Card
              key={permit.id}
              className="bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <CardContent className="pt-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-4">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {permit.applicantName}
                      </h3>
                      {getStatusBadge(permit.status)}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-blue-500" />
                        <span>الهوية: {permit.nationalIdOrCr}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-green-500" />
                        <span>
                          النوع: {getPermitTypeLabel(permit.permitType)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-purple-500" />
                        <span>المساحة: {permit.area} م²</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-orange-500" />
                        <span>
                          من:{" "}
                          {new Date(permit.startDate).toLocaleDateString(
                            "ar-SA"
                          )}
                        </span>
                      </div>
                    </div>

                    {permit.adminComment && (
                      <div className="bg-blue-50 p-3 rounded-md border border-blue-200">
                        <p className="text-sm text-blue-700">
                          <strong>تعليق المشرف:</strong> {permit.adminComment}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setShowDetails({
                          ...showDetails,
                          [permit.id]: !showDetails[permit.id],
                        })
                      }
                      className="border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300"
                    >
                      <Eye className="h-4 w-4 ml-2" />
                      {showDetails[permit.id]
                        ? "إخفاء التفاصيل"
                        : "عرض التفاصيل"}
                    </Button>
                  </div>

                  {permit.status === PermitStatus.PENDING && (
                    <div className="flex flex-col gap-2 mt-4">
                      <Button
                        onClick={() => handleAction(permit.id, "approve")}
                        disabled={actionLoading}
                        className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0 shadow-lg"
                        size="sm"
                      >
                        <CheckCircle className="h-4 w-4 ml-2" />
                        موافقة
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        className="border-red-200 text-red-700 hover:bg-red-50 hover:border-red-300"
                        onClick={() =>
                          setShowRejectDialog({
                            ...showRejectDialog,
                            [permit.id]: !showRejectDialog[permit.id],
                          })
                        }
                      >
                        <XCircle className="h-4 w-4 ml-2" />
                        رفض
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        className="border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300"
                        onClick={() =>
                          setShowEditDialog({
                            ...showEditDialog,
                            [permit.id]: !showEditDialog[permit.id],
                          })
                        }
                      >
                        <Edit className="h-4 w-4 ml-2" />
                        طلب تعديل
                      </Button>
                    </div>
                  )}

                  {/* Details Section */}
                  {showDetails[permit.id] && (
                    <div className="mt-4 p-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-gray-200">
                      <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
                        <FileText className="h-5 w-5 text-blue-600" />
                        تفاصيل الطلب
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <strong className="text-gray-700">
                              اسم مقدم الطلب:
                            </strong>
                            <span className="text-gray-900">
                              {permit.applicantName}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <strong className="text-gray-700">الهوية:</strong>
                            <span className="text-gray-900">
                              {permit.nationalIdOrCr}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <strong className="text-gray-700">
                              نوع التصريح:
                            </strong>
                            <span className="text-gray-900">
                              {getPermitTypeLabel(permit.permitType)}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <strong className="text-gray-700">المساحة:</strong>
                            <span className="text-gray-900">
                              {permit.area} م²
                            </span>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <strong className="text-gray-700">
                              تاريخ البداية:
                            </strong>
                            <span className="text-gray-900">
                              {new Date(permit.startDate).toLocaleDateString(
                                "ar-SA"
                              )}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <strong className="text-gray-700">
                              تاريخ الانتهاء:
                            </strong>
                            <span className="text-gray-900">
                              {new Date(permit.endDate).toLocaleDateString(
                                "ar-SA"
                              )}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <strong className="text-gray-700">
                              رقم الاتصال:
                            </strong>
                            <span className="text-gray-900">
                              {permit.contactNumber}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <strong className="text-gray-700">
                              البريد الإلكتروني:
                            </strong>
                            <span className="text-gray-900">
                              {permit.email}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <strong className="text-gray-700">الغرض:</strong>
                            <span className="text-gray-900 max-w-md text-right">
                              {permit.purpose}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <strong className="text-gray-700">
                              تفاصيل الموقع:
                            </strong>
                            <span className="text-gray-900 max-w-md text-right">
                              {permit.locationDetails}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Reject Dialog */}
                  {showRejectDialog[permit.id] && (
                    <div className="mt-4 p-6 bg-gradient-to-r from-red-50 to-pink-50 rounded-xl border border-red-200">
                      <h3 className="text-lg font-semibold mb-4 text-red-800 flex items-center gap-2">
                        <XCircle className="h-5 w-5 text-red-600" />
                        رفض الطلب
                      </h3>
                      <div className="space-y-4">
                        <Textarea
                          placeholder="اكتب سبب الرفض..."
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          rows={3}
                          className="border-red-200 focus:border-red-500 focus:ring-red-500"
                        />
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            onClick={() => {
                              setComment("");
                              setShowRejectDialog({
                                ...showRejectDialog,
                                [permit.id]: false,
                              });
                            }}
                            className="border-gray-300 text-gray-700 hover:bg-gray-50"
                          >
                            إلغاء
                          </Button>
                          <Button
                            onClick={() =>
                              handleAction(permit.id, "reject", comment)
                            }
                            disabled={actionLoading || !comment.trim()}
                            className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white border-0 shadow-lg"
                          >
                            رفض الطلب
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Edit Dialog */}
                  {showEditDialog[permit.id] && (
                    <div className="mt-4 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                      <h3 className="text-lg font-semibold mb-4 text-blue-800 flex items-center gap-2">
                        <Edit className="h-5 w-5 text-blue-600" />
                        طلب تعديل
                      </h3>
                      <div className="space-y-4">
                        <Textarea
                          placeholder="اكتب التعليق على التعديل المطلوب..."
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          rows={3}
                          className="border-blue-200 focus:border-blue-500 focus:ring-blue-500"
                        />
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            onClick={() => {
                              setComment("");
                              setShowEditDialog({
                                ...showEditDialog,
                                [permit.id]: false,
                              });
                            }}
                            className="border-gray-300 text-gray-700 hover:bg-gray-50"
                          >
                            إلغاء
                          </Button>
                          <Button
                            onClick={() =>
                              handleAction(permit.id, "request-edit", comment)
                            }
                            disabled={actionLoading || !comment.trim()}
                            className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white border-0 shadow-lg"
                          >
                            طلب تعديل
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}

          {filteredPermits.length === 0 && (
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="pt-12 pb-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  لا توجد طلبات
                </h3>
                <p className="text-gray-500">
                  لا توجد طلبات تطابق المعايير المحددة
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
