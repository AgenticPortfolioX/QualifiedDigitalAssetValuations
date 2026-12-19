/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * The app views (quote form, scope and services, compliance hub, confirmation)
 * each live at their own real address. The homepage is static HTML and never
 * loads this bundle. Old #hash addresses are redirected in the page's head
 * script before this module runs.
 */

import React, { Suspense, useEffect } from "react";
import { Loader2 } from "lucide-react";
import AppraisalAgent from "./components/AppraisalAgent";

const ScopeServicesPage = React.lazy(() => import("./pages/ScopeServicesPage"));
const ComplianceHub = React.lazy(() => import("./pages/ComplianceHub"));
const QuoteWorkflow = React.lazy(() => import("./pages/QuoteWorkflow"));
const ConfirmationPage = React.lazy(() => import("./pages/ConfirmationPage"));

type View = "quote" | "scope" | "compliance" | "confirmation";

const VIEW_URL: Record<string, string> = {
  home: "/",
  quote: "/quote/",
  scope: "/services/",
  compliance: "/compliance-hub/",
  confirmation: "/confirmation/",
  about: "/about-appraiser/",
  privacy: "/privacy/",
  terms: "/terms/",
};

function viewForPath(pathname: string): View | null {
  const p = pathname.replace(/\/+$/, "") || "/";
  if (p === "/quote") return "quote";
  if (p === "/services") return "scope";
  if (p === "/compliance-hub") return "compliance";
  if (p === "/confirmation") return "confirmation";
  return null;
}

function LoadingSpinner() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <Loader2 className="w-12 h-12 animate-spin text-accent-blue" />
    </div>
  );
}

export default function App() {
  const view = typeof window !== "undefined" ? viewForPath(window.location.pathname) : null;

  useEffect(() => {
    if (!view) window.location.replace("/");
  }, [view]);

  if (typeof window !== "undefined") {
    (window as any).setView = (v: string) => {
      window.location.href = VIEW_URL[v] || "/";
    };
  }

  const setView = (v: string) => {
    if (typeof window !== "undefined") window.location.href = VIEW_URL[v] || "/";
  };
  const onBack = () => setView("home");
  const onStart = () => setView("quote");

  let content: React.ReactNode = null;
  if (view === "quote") {
    content = <QuoteWorkflow onBack={onBack} setView={setView} />;
  } else if (view === "scope") {
    content = <ScopeServicesPage onBack={onBack} onStart={onStart} setView={setView} />;
  } else if (view === "compliance") {
    content = <ComplianceHub onBack={onBack} onStart={onStart} setView={setView} />;
  } else if (view === "confirmation") {
    content = <ConfirmationPage onBack={onBack} setView={setView} />;
  }

  return (
    <Suspense fallback={<LoadingSpinner />}>
      {content}
      {view ? <AppraisalAgent setView={setView} /> : null}
    </Suspense>
  );
}
