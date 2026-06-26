function Header({ onToggle }) {
  return (
    <header className="header header--pad">
      <div>
        <button className="button header__menu" onClick={onToggle}>Menu</button>
      </div>
      <div className="title">Analizator zawartości dokumentów</div>
      <div />
    </header>
  );
}

export default Header;
