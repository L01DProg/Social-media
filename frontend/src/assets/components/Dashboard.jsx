import logo from "/facebook.webp";
const Dashboard = () => {
  return (
    <div
      className="d-flex flex-column"
      style={{ backgroundColor: "#B6CEB4", height: "100vh" }}
    >
      <div
        className="d-flex justify-content-between p-3"
        style={{ backgroundColor: "#F0F0F0" }}
      >
        <div className="d-flex flex-row align-items-center">
          <div className="d-flex me-3">
            <img
              src={logo}
              alt="logo"
              className=""
              style={{ width: "50px", height: "50px", borderRadius: "50px" }}
            />
          </div>
          <div>
            <input type="search"
            className="rounded-5"
            placeholder="Search"/>
          </div>
        </div>
        <div className="d-flex flex-row gap-3 align-items-center">
          <div>
            <i className="fa fa-home"></i>
          </div>
          <div>
            <i className="fa fa-computer"></i>
          </div>
          <div>
            <i className="fa-solid fa-gamepad"></i>
          </div>
        </div>
        <div className="d-flex flex-row align-items-center">
          <div>
            <img src="" alt="" />
          </div>
        </div>
      </div>
      <div className="">posts</div>
      <div className="">friends</div>
    </div>
  );
};
export default Dashboard;