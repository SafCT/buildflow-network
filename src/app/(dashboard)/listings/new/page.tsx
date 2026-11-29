import type { Metadata } from "next";
import NewListingForm from "@/components/listings/NewListingForm";

export const metadata: Metadata = { title: "Post Listing" };

export default function NewListingPage() {
  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <a href="/listings" className="text-sm text-gray-400 hover:text-navy font-medium">← Back to Exchange</a>
        <h1 className="text-2xl font-bold text-navy tracking-tight mt-3">Post a Listing</h1>
        <p className="text-gray-500 text-sm mt-1">
          Supply, demand, or transport — your AI agent will immediately start matching
        </p>
      </div>
      <NewListingForm />
    </div>
  );
}
