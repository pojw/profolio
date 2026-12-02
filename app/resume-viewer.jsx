"use client";

import { useId, useRef, useState } from "react";

const resumeUrl = "/jaylin-hernandez-resume.pdf";

export default function ResumeViewer() {
  const dialogRef = useRef(null);
  const titleId = useId();
  const [isOpen, setIsOpen] = useState(false);

  function openResume() {
    dialogRef.current.showModal();
    setIsOpen(true);
  }

  return (
    <>
      <button className="resume-trigger" type="button" aria-haspopup="dialog" onClick={openResume}>
        Resume
      </button>
      <dialog
        ref={dialogRef}
        className="resume-dialog"
        aria-labelledby={titleId}
        onClose={() => setIsOpen(false)}
      >
        <header className="resume-dialog-header">
          <h2 id={titleId}>Resume</h2>
          <div className="resume-actions">
            <a href={resumeUrl} download>Download PDF</a>
            <form method="dialog">
              <button type="submit">Close</button>
            </form>
          </div>
        </header>
        {isOpen && <iframe src={resumeUrl} title="Jaylin Hernandez resume PDF" />}
      </dialog>
    </>
  );
}
