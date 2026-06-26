function SkillsInput({ value, onChange }) {
  return (
    <label style={{ width: "100%" }}>
      Słowa do wyszukania (oddziel przecinkami):
      <br />
      <input
        className="input"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="np. python, fastapi, docker"
      />
    </label>
  );
}

export default SkillsInput;
