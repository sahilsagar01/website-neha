"use client";
import { useToast } from "@/app/components/Toast";

export default function ShareButton({ productName }: { productName: string }) {
  const { showToast } = useToast();

  function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: productName, url }).catch(() =>
        showToast("Could not open share dialog.", "error")
      );
    } else {
      navigator.clipboard.writeText(url)
        .then(() => showToast("Product link copied to clipboard!", "success"))
        .catch(() => showToast("Could not copy link.", "error"));
    }
  }

  return (
    <button
      onClick={handleShare}
      className="flex items-center gap-2 border-2 border-[gray-900] text-[gray-900] font-bold px-6 py-3 rounded-full hover:bg-[gray-900] hover:text-white transition-colors"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
      </svg>
      Share
    </button>
  );
}
