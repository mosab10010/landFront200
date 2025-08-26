"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminPermitsPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to main admin page since it already has permits functionality
    router.push("/admin");
  }, [router]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center">
        <p>جاري التوجيه إلى لوحة التحكم...</p>
      </div>
    </div>
  );
}
