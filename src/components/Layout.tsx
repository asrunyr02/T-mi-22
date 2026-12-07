import { Link, NavLink, Outlet } from "react-router";
export function Layout() {
  return (
    <div>
      <header>
        <div className="container header-inner">
          <Link to="/" className="logo">
            Uppskriftabókin
          </Link>
          <nav aria-label="Aðalvalmynd">
            <ul>
              <li>
                <NavLink to="/" end>
                  Uppskriftir
                </NavLink>
              </li>
              <li>
                <NavLink to="/um-okkur">Um okkur</NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
      <footer>Gögn frá dummy.jason - Copyrights 2026</footer>
    </div>
  );
}
