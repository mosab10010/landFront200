"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Upload, X, FileText, AlertCircle, CheckCircle } from "lucide-react";
import { PermitDTO, PermitType } from "@/types";
import { cn } from "@/lib/utils";

const permitSchema = z
  .object({
    applicantName: z.string().min(1, "Applicant name is required"),
    nationalIdOrCr: z.string().min(1, "National ID or CR is required"),
    permitType: z.nativeEnum(PermitType),
    purpose: z.string().min(10, "Purpose must be at least 10 characters"),
    area: z.number().min(0.01, "Area must be greater than 0"),
    locationDetails: z
      .string()
      .min(10, "Location details must be at least 10 characters"),
    startDate: z.string().min(1, "Start date is required"),
    endDate: z.string().min(1, "End date is required"),
    contactNumber: z.string().min(1, "Contact number is required"),
    email: z.string().email("Please enter a valid email address"),
  })
  .refine(
    (data) => {
      const startDate = new Date(data.startDate);
      const endDate = new Date(data.endDate);
      return endDate > startDate;
    },
    {
      message: "End date must be after start date",
      path: ["endDate"],
    }
  );

type PermitFormData = z.infer<typeof permitSchema>;

interface PermitFormProps {
  initialData?: PermitDTO;
  onSubmit: (data: PermitFormData) => Promise<void>;
  isSubmitting?: boolean;
  mode?: "create" | "edit";
}

export default function PermitForm({
  initialData,
  onSubmit,
  isSubmitting = false,
  mode = "create",
}: PermitFormProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [dragActive, setDragActive] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm<PermitFormData>({
    resolver: zodResolver(permitSchema),
    defaultValues: initialData,
    mode: "onChange",
  });

  const watchedStartDate = watch("startDate");

  const handleFileSelect = (files: FileList | null) => {
    if (files) {
      const newFiles = Array.from(files);
      setSelectedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files);
    }
  };

  const onFormSubmit = async (data: PermitFormData) => {
    await onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-8">
      {/* Basic Information */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-6">
          Basic Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="applicantName"
              className="block text-sm font-medium text-gray-700"
            >
              Applicant Name *
            </label>
            <input
              {...register("applicantName")}
              type="text"
              id="applicantName"
              className={cn(
                "mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900",
                errors.applicantName ? "border-red-300" : "border-gray-300"
              )}
              placeholder="Enter applicant's full name"
            />
            {errors.applicantName && (
              <p className="mt-1 text-sm text-red-600 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.applicantName.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="nationalIdOrCr"
              className="block text-sm font-medium text-gray-700"
            >
              National ID or CR *
            </label>
            <input
              {...register("nationalIdOrCr")}
              type="text"
              id="nationalIdOrCr"
              className={cn(
                "mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900",
                errors.nationalIdOrCr ? "border-red-300" : "border-gray-300"
              )}
              placeholder="Enter National ID or CR number"
            />
            {errors.nationalIdOrCr && (
              <p className="mt-1 text-sm text-red-600 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.nationalIdOrCr.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="permitType"
              className="block text-sm font-medium text-gray-700"
            >
              Permit Type *
            </label>
            <select
              {...register("permitType")}
              id="permitType"
              className={cn(
                "mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900",
                errors.permitType ? "border-red-300" : "border-gray-300"
              )}
            >
              <option value="">Select permit type</option>
              <option value={PermitType.BUILDING}>Building Permit</option>
              <option value={PermitType.AGRICULTURAL}>
                Agricultural Permit
              </option>
              <option value={PermitType.COMMERCIAL_EVENT}>
                Commercial Event Permit
              </option>
              <option value={PermitType.OTHER}>Other Permit</option>
            </select>
            {errors.permitType && (
              <p className="mt-1 text-sm text-red-600 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.permitType.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="area"
              className="block text-sm font-medium text-gray-700"
            >
              Area (sqm) *
            </label>
            <input
              {...register("area", { valueAsNumber: true })}
              type="number"
              step="0.01"
              id="area"
              className={cn(
                "mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900",
                errors.area ? "border-red-300" : "border-gray-300"
              )}
              placeholder="Enter area in square meters"
            />
            {errors.area && (
              <p className="mt-1 text-sm text-red-600 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.area.message}
              </p>
            )}
          </div>
        </div>

        <div className="mt-6">
          <label
            htmlFor="purpose"
            className="block text-sm font-medium text-gray-700"
          >
            Purpose *
          </label>
          <textarea
            {...register("purpose")}
            id="purpose"
            rows={4}
            className={cn(
              "mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900",
              errors.purpose ? "border-red-300" : "border-gray-300"
            )}
            placeholder="Describe the purpose of your permit application"
          />
          {errors.purpose && (
            <p className="mt-1 text-sm text-red-600 flex items-center">
              <AlertCircle className="h-4 w-4 mr-1" />
              {errors.purpose.message}
            </p>
          )}
        </div>
      </div>

      {/* Location and Dates */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-6">
          Location & Dates
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="locationDetails"
              className="block text-sm font-medium text-gray-700"
            >
              Location Details *
            </label>
            <textarea
              {...register("locationDetails")}
              id="locationDetails"
              rows={3}
              className={cn(
                "mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900",
                errors.locationDetails ? "border-red-300" : "border-gray-300"
              )}
              placeholder="Provide detailed location information"
            />
            {errors.locationDetails && (
              <p className="mt-1 text-sm text-red-600 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.locationDetails.message}
              </p>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="startDate"
                className="block text-sm font-medium text-gray-700"
              >
                Start Date *
              </label>
              <input
                {...register("startDate")}
                type="date"
                id="startDate"
                className={cn(
                  "mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900",
                  errors.startDate ? "border-red-300" : "border-gray-300"
                )}
              />
              {errors.startDate && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.startDate.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="endDate"
                className="block text-sm font-medium text-gray-700"
              >
                End Date *
              </label>
              <input
                {...register("endDate")}
                type="date"
                id="endDate"
                min={watchedStartDate}
                className={cn(
                  "mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900",
                  errors.endDate ? "border-red-300" : "border-gray-300"
                )}
              />
              {errors.endDate && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.endDate.message}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-6">
          Contact Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="contactNumber"
              className="block text-sm font-medium text-gray-700"
            >
              Contact Number *
            </label>
            <input
              {...register("contactNumber")}
              type="tel"
              id="contactNumber"
              className={cn(
                "mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900",
                errors.contactNumber ? "border-red-300" : "border-gray-300"
              )}
              placeholder="Enter contact phone number"
            />
            {errors.contactNumber && (
              <p className="mt-1 text-sm text-red-600 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.contactNumber.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email Address *
            </label>
            <input
              {...register("email")}
              type="email"
              id="email"
              className={cn(
                "mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900",
                errors.email ? "border-red-300" : "border-gray-300"
              )}
              placeholder="Enter email address"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.email.message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* File Upload */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-6">
          Supporting Documents
        </h3>

        <div
          className={cn(
            "border-2 border-dashed rounded-lg p-6 text-center transition-colors",
            dragActive
              ? "border-blue-400 bg-blue-50"
              : "border-gray-300 hover:border-gray-400"
          )}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <Upload className="mx-auto h-12 w-12 text-gray-400" />
          <div className="mt-4">
            <label htmlFor="file-upload" className="cursor-pointer">
              <span className="text-blue-600 hover:text-blue-500 font-medium">
                Click to upload
              </span>
              <span className="text-gray-500"> or drag and drop</span>
            </label>
            <input
              id="file-upload"
              type="file"
              multiple
              className="hidden"
              onChange={(e) => handleFileSelect(e.target.files)}
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            PDF, DOC, DOCX, JPG, JPEG, PNG up to 10MB each
          </p>
        </div>

        {selectedFiles.length > 0 && (
          <div className="mt-6">
            <h4 className="text-sm font-medium text-gray-900 mb-3">
              Selected Files:
            </h4>
            <div className="space-y-2">
              {selectedFiles.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-md"
                >
                  <div className="flex items-center">
                    <FileText className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-sm text-gray-700">{file.name}</span>
                    <span className="text-xs text-gray-500 ml-2">
                      ({(file.size / 1024 / 1024).toFixed(2)} MB)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Submit Button */}
      <div className="flex justify-end space-x-4">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="px-6 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!isValid || isSubmitting}
          className={cn(
            "px-6 py-2 border border-transparent rounded-md text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors",
            isValid && !isSubmitting
              ? "bg-blue-600 hover:bg-blue-700"
              : "bg-gray-400 cursor-not-allowed"
          )}
        >
          {isSubmitting ? (
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              {mode === "create" ? "Creating..." : "Updating..."}
            </div>
          ) : (
            <div className="flex items-center">
              <CheckCircle className="h-4 w-4 mr-2" />
              {mode === "create" ? "Create Permit" : "Update Permit"}
            </div>
          )}
        </button>
      </div>
    </form>
  );
}
