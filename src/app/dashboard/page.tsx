"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Plus,
  Eye,
  Building2,
  Calendar,
  MapPin,
} from "lucide-react";
import { Permit } from "@/types";
import { apiService } from "@/services/api";
import { formatDate, getStatusColor, getPermitTypeLabel } from "@/lib/utils";

export default function DashboardPage() {
  const [permits, setPermits] = useState<Permit[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    editRequested: 0,
  });

  useEffect(() => {
    const fetchPermits = async () => {
      try {
        const data = await apiService.getMyPermits();
        setPermits(data);

        // Calculate statistics
        const stats = {
          total: data.length,
          pending: data.filter((p) => p.status === "PENDING").length,
          approved: data.filter((p) => p.status === "APPROVED").length,
          rejected: data.filter((p) => p.status === "REJECTED").length,
          editRequested: data.filter((p) => p.status === "EDIT_REQUESTED")
            .length,
        };
        setStats(stats);
      } catch (error) {
        console.error("Failed to fetch permits:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPermits();
  }, []);

  const StatCard = ({
    title,
    value,
    icon: Icon,
    color,
  }: {
    title: string;
    value: number;
    icon: React.ComponentType<{ className?: string }>;
    color: string;
  }) => (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center">
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-semibold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );

  const RecentPermitCard = ({ permit }: { permit: Permit }) => (
    <div className="bg-white rounded-lg shadow p-4 border-l-4 border-blue-500">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <Building2 className="h-4 w-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-900">
              {getPermitTypeLabel(permit.permitType)}
            </span>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                permit.status
              )}`}
            >
              {permit.status}
            </span>
          </div>
          <p className="mt-1 text-sm text-gray-600">{permit.purpose}</p>
          <div className="mt-2 flex items-center space-x-4 text-xs text-gray-500">
            <div className="flex items-center">
              <MapPin className="h-3 w-3 mr-1" />
              {permit.locationDetails}
            </div>
            <div className="flex items-center">
              <Calendar className="h-3 w-3 mr-1" />
              {formatDate(permit.startDate)} - {formatDate(permit.endDate)}
            </div>
          </div>
        </div>
        <Link
          href={`/permits/${permit.id}`}
          className="ml-4 p-2 text-gray-400 hover:text-blue-600 transition-colors"
        >
          <Eye className="h-5 w-5" />
        </Link>
      </div>
    </div>
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="mt-2 text-gray-600">
                Welcome back! Here&apos;s an overview of your land permit
                applications.
              </p>
            </div>
            <Link
              href="/permits/new"
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Permit
            </Link>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <StatCard
              title="Total Permits"
              value={stats.total}
              icon={FileText}
              color="bg-blue-500"
            />
            <StatCard
              title="Pending"
              value={stats.pending}
              icon={Clock}
              color="bg-yellow-500"
            />
            <StatCard
              title="Approved"
              value={stats.approved}
              icon={CheckCircle}
              color="bg-green-500"
            />
            <StatCard
              title="Rejected"
              value={stats.rejected}
              icon={XCircle}
              color="bg-red-500"
            />
            <StatCard
              title="Edit Requested"
              value={stats.editRequested}
              icon={AlertTriangle}
              color="bg-orange-500"
            />
          </div>

          {/* Recent Permits */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">
                Recent Permits
              </h3>
            </div>
            <div className="p-6">
              {permits.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">
                    No permits yet
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Get started by creating your first land permit application.
                  </p>
                  <div className="mt-6">
                    <Link
                      href="/permits/new"
                      className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      New Permit
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {permits.slice(0, 5).map((permit) => (
                    <RecentPermitCard key={permit.id} permit={permit} />
                  ))}
                  {permits.length > 5 && (
                    <div className="text-center pt-4">
                      <Link
                        href="/permits"
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                      >
                        View all permits →
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <Link
                  href="/permits/new"
                  className="flex items-center p-3 text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
                >
                  <Plus className="h-5 w-5 mr-3 text-blue-600" />
                  <span>Create New Permit</span>
                </Link>
                <Link
                  href="/permits"
                  className="flex items-center p-3 text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
                >
                  <FileText className="h-5 w-5 mr-3 text-green-600" />
                  <span>View All Permits</span>
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Need Help?
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                If you need assistance with your permit application or have
                questions about the process, our support team is here to help.
              </p>
              <button className="w-full bg-gray-100 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-200 transition-colors">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
