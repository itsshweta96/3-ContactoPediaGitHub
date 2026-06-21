import logo from "../../Images/react.png";

function Header() {
  return (
    <div className="py-2 pl-2" style={{ borderBottom: "1px solid #777" }}>
      <img
        src={logo}
        style={{ height: "35px", verticalAlign: "top" }}
        className="h-10"
      />
      <span className="h2 pt-4 m-2 text-white-50">ContactOPedia</span>
    </div>
  );
}

export default Header;
