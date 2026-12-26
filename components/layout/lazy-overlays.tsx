"use client";

import dynamic from "next/dynamic";
import { useSearch } from "@/components/providers/search-provider";
import { useConnect } from "@/components/providers/connect-provider";
import { useResumeModal } from "@/components/providers/resume-provider";

const SearchModal = dynamic(() => import("@/components/search/SearchModal").then(m => m.SearchModal), { ssr: false });
const ConnectModal = dynamic(() => import("@/components/connect/ConnectModal").then(m => m.ConnectModal), { ssr: false });
const ResumeModal = dynamic(() => import("@/components/resume/resume-modal").then(m => m.ResumeModal), { ssr: false });
const PdfPreviewModal = dynamic(() => import("@/components/resume/pdf-preview-modal").then(m => m.PdfPreviewModal), { ssr: false });
const ShareModal = dynamic(() => import("@/components/resume/share-modal").then(m => m.ShareModal), { ssr: false });

export function LazyOverlays() {
  const { isOpen: isSearchOpen } = useSearch();
  const { isOpen: isConnectOpen } = useConnect();
  const { isOpen: isResumeOpen, isPreviewOpen, isShareOpen } = useResumeModal();

  return (
    <>
      {isSearchOpen && <SearchModal />}
      {isConnectOpen && <ConnectModal />}
      {isResumeOpen && <ResumeModal />}
      {isPreviewOpen && <PdfPreviewModal />}
      {isShareOpen && <ShareModal />}
    </>
  );
}
