import ResumeViewer from "./resume-viewer";

export function ContactLinks({ showEmail = true }) {
  return (
    <div className="contact-links">
      <a href="https://github.com/pojw">GitHub</a>
      <a href="https://www.linkedin.com/in/jaylin-hernandez-852182338/">LinkedIn</a>
      <ResumeViewer />
      {showEmail && <a href="mailto:jaylinhernandez25@gmail.com">Email</a>}
    </div>
  );
}
