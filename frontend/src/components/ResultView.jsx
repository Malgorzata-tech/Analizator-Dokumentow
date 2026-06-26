import SkillList from "./SkillList";

function ResultView({ result }) {
  return (
    <div className="card">
      <h2>Wynik</h2>

      <p>
        Plik: {result.filename}
      </p>

      <p>
        Długość tekstu: {result.text_length}
      </p>

      <h3>Wykryte słowa</h3>

      <div className="skill-list">
        <SkillList skills={result.skills} />
      </div>

    </div>
  );
}

export default ResultView;
