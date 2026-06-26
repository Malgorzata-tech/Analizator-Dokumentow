// Aplikacja z wykorzystaniem Reacta, która umożliwia użytkownikowi przesłanie pliku PDF z CV, a następnie wyświetla analizę tego CV, w tym wykryte umiejętności i długość tekstu. 
        //Aplikacja będzie komunikować się z backendem (FastAPI), który będzie przetwarzał plik PDF i zwracał wyniki analizy.

import { useState } from "react";

import ResultView from "./components/ResultView";
import UploadForm from "./components/UploadForm";
import SkillsInput from "./components/SkillsInput";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

function App() {

  const [result, setResult] = useState(null);
  const [skillsInput, setSkillsInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showSidebar, setShowSidebar] = useState(true);

  const handleUpload = async (file) => {
    if (!file) return;
    setError(null);
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      if (skillsInput && skillsInput.trim() !== "") {
        formData.append("skills", skillsInput);
      }

      const response = await fetch("http://localhost:8000/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Błąd serwera: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Header onToggle={() => setShowSidebar((s) => !s)} />

      <div className="layout">
        <Sidebar visible={showSidebar} />

        <main className="main">

          <br /> 

          <SkillsInput value={skillsInput} onChange={setSkillsInput} />

          <br />

          <UploadForm onUpload={handleUpload} disabled={loading} />

      {loading && <p>Przetwarzanie...</p>}
      {error && <p className="card" style={{ color: "#ffb4b4" }}>Błąd: {error}</p>}

          {result && <ResultView result={result} />}
        </main>
      </div>
    </div>
  );
}

export default App;

