"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  Eye,
  Edit,
  FileText,
  Building2,
  Calendar,
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
} from "lucide-react";
import { Permit, PermitStatus } from "@/types";
import { apiService } from "@/services/api";
import { formatDate, getStatusColor, getPermitTypeLabel } from "@/lib/utils";

export default function PermitsPage() {
  const [permits, setPermits] = useState<Permit[]>([]);
  const [filteredPermits, setFilteredPermits] = useState<Permit[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<PermitStatus | "ALL">("ALL");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");

  useEffect(() => {
    const fetchPermits = async () => {
      try {
        const data = await apiService.getMyPermits();
        setPermits(data);
        setFilteredPermits(data);
      } catch (error) {
        console.error("Failed to fetch permits:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPermits();
  }, []);

  useEffect(() => {
    let filtered = permits;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (permit) =>
          permit.applicantName
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          permit.purpose.toLowerCase().includes(searchTerm.toLowerCase()) ||
          permit.locationDetails
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter !== "ALL") {
      filtered = filtered.filter((permit) => permit.status === statusFilter);
    }

    // Apply type filter
    if (typeFilter !== "ALL") {
      filtered = filtered.filter((permit) => permit.permitType === typeFilter);
    }

    setFilteredPermits(filtered);
  }, [permits, searchTerm, statusFilter, typeFilter]);

  const getStatusIcon = (status: PermitStatus) => {
    switch (status) {
      case "PENDING":
        return <Clock className="h-4 w-4" />;
      case "APPROVED":
        return <CheckCircle className="h-4 w-4" />;
      case "REJECTED":
        return <XCircle className="h-4 w-4" />;
      case "EDIT_REQUESTED":
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const PermitCard = ({ permit }: { permit: Permit }) => (
    <div className="bg-white rounded-lg shadow border border-gray-200 hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <Building2 className="h-5 w-5 text-gray-400" />
              <span className="text-sm font-medium text-gray-900">
                {getPermitTypeLabel(permit.permitType)}
              </span>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                  permit.status
                )}`}
              >
                {getStatusIcon(permit.status)}
                <span className="ml-1">{permit.status}</span>
              </span>
            </div>

            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {permit.applicantName}
            </h3>

            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
              {permit.purpose}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-500">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                <span className="truncate">{permit.locationDetails}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                <span>
                  {formatDate(permit.startDate)} - {formatDate(permit.endDate)}
                </span>
              </div>
            </div>

            {permit.adminComment && (
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                <p className="text-sm text-yellow-800">
                  <strong>Admin Comment:</strong> {permit.adminComment}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Created: {formatDate(permit.createdAt)}
          </div>

          <div className="flex space-x-2">
            <Link
              href={`/permits/${permit.id}`}
              className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              <Eye className="h-4 w-4 mr-1" />
              View
            </Link>

            {permit.status === "EDIT_REQUESTED" && (
              <Link
                href={`/permits/${permit.id}/edit`}
                className="inline-flex items-center px-3 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                <Edit className="h-4 w-4 mr-1" />
                Edit
              </Link>
            )}
          </div>
        </div>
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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Permits</h1>
          <p className="mt-2 text-gray-600">
            Manage and track your land use permit applications.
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

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search permits..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as PermitStatus | "ALL")
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="ALL">All Statuses</option>
              <option value="PENDING">Pending</option>
              <option value="APPROVED">Approved</option>
              <option value="REJECTED">Rejected</option>
              <option value="EDIT_REQUESTED">Edit Requested</option>
            </select>
          </div>

          {/* Type Filter */}
          <div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="ALL">All Types</option>
              <option value="BUILDING">Building</option>
              <option value="AGRICULTURAL">Agricultural</option>
              <option value="COMMERCIAL_EVENT">Commercial Event</option>
              <option value="OTHER">Other</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        {filteredPermits.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              {permits.length === 0
                ? "No permits yet"
                : "No permits match your filters"}
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {permits.length === 0
                ? "Get started by creating your first land permit application."
                : "Try adjusting your search criteria or filters."}
            </p>
            {permits.length === 0 && (
              <div className="mt-6">
                <Link
                  href="/permits/new"
                  className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  New Permit
                </Link>
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-700">
                Showing {filteredPermits.length} of {permits.length} permits
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredPermits.map((permit) => (
                <PermitCard key={permit.id} permit={permit} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
