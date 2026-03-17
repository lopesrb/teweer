import Link from "next/link";
import { businessLandingConfig } from "@/templates/business-landing/config";
import type { TemplateConfig } from "@/lib/types";

const templates: TemplateConfig[] = [businessLandingConfig];

export const metadata = {
  title: "Templates — Teweer",
  description: "Browse professional website templates built with Next.js and Tailwind CSS.",
};

export default function TemplatesPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Website Templates</h1>
          <p className="text-lg text-gray-600">
            Professional, ready-to-ship templates. Pick one and launch fast.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition"
            >
              <div className="h-44 bg-indigo-50 flex items-center justify-center text-indigo-200 text-5xl font-bold select-none">
                {t.name.charAt(0)}
              </div>
              <div className="p-5">
                <span className="text-xs font-semibold uppercase tracking-wide text-indigo-500">
                  {t.category}
                </span>
                <h2 className="text-lg font-bold text-gray-900 mt-1 mb-1">{t.name}</h2>
                <p className="text-sm text-gray-600 mb-4">{t.description}</p>
                <div className="flex gap-3">
                  <Link
                    href={t.previewPath}
                    className="flex-1 text-center bg-indigo-600 text-white text-sm font-semibold py-2 rounded-lg hover:bg-indigo-700 transition"
                  >
                    Preview
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
