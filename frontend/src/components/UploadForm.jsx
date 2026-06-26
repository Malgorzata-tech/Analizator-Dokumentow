import { useRef } from "react";

function UploadForm({ onUpload, disabled }) {
  const fileRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const file = fileRef.current.files && fileRef.current.files[0];
    if (!file) return;

    // Prosta walidacja typu pliku — akceptujemy PDF i DOCX
    const allowed = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if (!allowed.includes(file.type)) {
      alert("Proszę wybrać plik PDF lub DOCX (.docx)");
      return;
    }

    onUpload(file).catch((err) => {
      // allow App to set error; swallow here to avoid unhandled
      console.error(err);
    });
  };

  return (
    <form onSubmit={handleSubmit} className="controls">
      <input
        ref={fileRef}
        className="file-input"
        type="file"
        accept=".pdf,.docx"
        disabled={disabled}
      />
      <button type="submit" className="button" disabled={disabled}>
        {disabled ? "Proszę czekać..." : "Analizuj dokument"}
      </button>
    </form>
  );
}

export default UploadForm;
