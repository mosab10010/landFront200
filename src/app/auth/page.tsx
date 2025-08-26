"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, User, ArrowRight } from "lucide-react";

export default function AuthPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            مرحباً بك في نظام التصاريح
          </h1>
          <p className="text-xl text-gray-600">
            اختر نوع المستخدم للدخول إلى النظام
          </p>
        </div>

        {/* User Type Selection */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Regular User */}
          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <CardHeader className="text-center pb-6">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-600 rounded-full mb-4">
                <User className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-2xl text-gray-800">
                مستخدم عادي
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6 leading-relaxed">
                للمستخدمين الذين يرغبون في تقديم طلبات التصاريح ومتابعة حالة
                طلباتهم
              </p>
              <ul className="text-left text-gray-600 mb-8 space-y-2">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  تقديم طلبات التصاريح الجديدة
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  متابعة حالة الطلبات
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  عرض تفاصيل الطلبات
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  تحديث البيانات عند الحاجة
                </li>
              </ul>
              <Link
                href="/login"
                className="inline-flex items-center px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-medium text-lg rounded-lg transition-colors w-full justify-center"
              >
                دخول المستخدم
                <ArrowRight className="mr-2 h-5 w-5" />
              </Link>
            </CardContent>
          </Card>

          {/* Admin User */}
          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <CardHeader className="text-center pb-6">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-full mb-4">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-2xl text-gray-800">
                مشرف النظام
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6 leading-relaxed">
                للمشرفين المسؤولين عن مراجعة وموافقة أو رفض طلبات التصاريح
              </p>
              <ul className="text-left text-gray-600 mb-8 space-y-2">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  عرض جميع طلبات التصاريح
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  الموافقة على الطلبات
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  رفض الطلبات مع تعليق
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  طلب تعديل البيانات
                </li>
              </ul>
              <Link
                href="/admin/login"
                className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium text-lg rounded-lg transition-colors w-full justify-center"
              >
                دخول المشرف
                <ArrowRight className="mr-2 h-5 w-5" />
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Demo Info */}
        {/* <div className="mt-12 text-center">
          <div className="inline-block p-6 bg-yellow-50 rounded-lg border border-yellow-200">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">
              بيانات تجريبية
            </h3>
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-yellow-700 font-medium">مستخدم عادي:</p>
                <p className="text-yellow-600">
                  اسم المستخدم: <code>user</code> | كلمة المرور:{" "}
                  <code>user123</code>
                </p>
              </div>
              <div>
                <p className="text-yellow-700 font-medium">مشرف:</p>
                <p className="text-yellow-600">
                  اسم المستخدم: <code>admin</code> | كلمة المرور:{" "}
                  <code>admin123</code>
                </p>
              </div>
            </div>
          </div>
        </div> */}

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-sm text-gray-500">
            نظام إدارة التصاريح © 2024 - مصمم للعرض التجريبي
          </p>
        </div>
      </div>
    </div>
  );
}
