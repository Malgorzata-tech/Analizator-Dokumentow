function SkillList({ skills }) {
  if (!skills || skills.length === 0) {
    return <p>Brak wykrytych umiejętności</p>;
  }

  return (
    <>
      {skills.map((skill) => (
        <span key={skill} className="skill">{skill}</span>
      ))}
    </>
  );
}

export default SkillList;
