import { useState } from "react";

function UpdateBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return null;
  }

  return (
    <div id="updateBanner" className="border-b border-[#d8e6ff] bg-[#eef6ff]">
      <div className="container-cf flex flex-col items-start gap-2 py-3 text-[13px] text-[#2f5fa8] sm:flex-row sm:items-center sm:justify-between">
        <p className="m-0">
          <strong className="font-bold">New:</strong> project filtering now remembers your last choice for the
          session.
        </p>
        <button
          type="button"
          onClick={() => setIsVisible(false)}
          className="rounded-md px-2 py-1 text-xs font-bold text-[#2f5fa8] transition-colors hover:bg-[#dfeaff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}

export default UpdateBanner;
