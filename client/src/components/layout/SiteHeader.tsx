import Menu from "./Menu";

function SiteHeader() {
  return (
    <header className="">
      <nav className="flex absolute z-10 w-full h-dvh overflow-hidden">
        <Menu />

{/* 
          <Link to="/user/">
            <img src={spanishFlag} alt="" className="h-6" />
          </Link>
*/}
      </nav>
    </header>
  );
}

export default SiteHeader;
