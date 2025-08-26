"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PermitDTO } from "@/types";
import { apiService } from "@/services/api";
import PermitForm from "@/components/forms/PermitForm";
import { ArrowLeft, FileText, Plus } from "lucide-react";
import Link from "next/link";

export default function NewPermitPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleSubmit = async (data: PermitDTO) => {
    setIsSubmitting(true);
    try {
      await apiService.createPermit(data);
      router.push("/permits?success=true");
    } catch (error) {
      console.error("Failed to create permit:", error);
      // You could add a toast notification here
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-6">
            <Link
              href="/dashboard"
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-green-700 bg-green-100 rounded-lg hover:bg-green-200 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              العودة للوحة التحكم
            </Link>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full mb-4">
              <FileText className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              طلب تصريح جديد
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              قم بملء النموذج أدناه لتقديم طلب تصريح استخدام الأراضي. تأكد من
              إدخال جميع المعلومات المطلوبة بدقة.
            </p>
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-green-100 overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
            <div className="flex items-center gap-3">
              <Plus className="h-6 w-6 text-white" />
              <h2 className="text-xl font-semibold text-white">
                معلومات التصريح
              </h2>
            </div>
          </div>

          <div className="p-8">
            <PermitForm
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
              mode="create"
            />
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-8 bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-green-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <FileText className="h-5 w-5 text-green-600" />
            نصائح لطلب ناجح
          </h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <p className="font-medium text-green-700 mb-2">
                ✓ تأكد من صحة البيانات
              </p>
              <p>أدخل جميع المعلومات بدقة، خاصة أرقام الهوية وبيانات الاتصال</p>
            </div>
            <div>
              <p className="font-medium text-green-700 mb-2">
                ✓ ارفق المستندات المطلوبة
              </p>
              <p>أضف جميع المستندات والخرائط المطلوبة لطلبك</p>
            </div>
            <div>
              <p className="font-medium text-green-700 mb-2">
                ✓ حدد الغرض بوضوح
              </p>
              <p>اشرح الغرض من التصريح بالتفصيل لتسريع عملية المراجعة</p>
            </div>
            <div>
              <p className="font-medium text-green-700 mb-2">
                ✓ تحقق من التواريخ
              </p>
              <p>تأكد من أن تاريخ الانتهاء بعد تاريخ البداية</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
