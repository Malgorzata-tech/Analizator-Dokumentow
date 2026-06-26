function Sidebar({ visible = true }) {
  return (
    <aside className={`sidebar ${visible ? "sidebar--open" : "sidebar--closed"}`}>
      <div className="sidebar__inner">
        <div className="sidebar__heading">Nawigacja</div>
        <nav className="sidebar__nav">
          <a className="sidebar__link" href="#">Analiza dokumentu</a>
          <a className="sidebar__link" href="#">Wyniki</a>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;
