 import "../styles/sideBar.css";
import dashbord from '../logo/dashboard-svgrepo-com-2.svg'
import map from '../logo/location-svgrepo-com-2.svg'

import SideBarItem from "./SideBarItem";

function SideBar() {
  return (
    <div className="sideBar">
      <SideBarItem icon={dashbord} title="DASHBOARD" disabled />
      <SideBarItem icon={map} title="MAP" active />
    </div>
  );
}

export default SideBar;
