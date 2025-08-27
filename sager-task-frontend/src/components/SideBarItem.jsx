import '../styles/sideBar.css'

function SideBarItem({ icon, title, active, disabled }) {
  return (
    <div 
      className={`sideBarItem ${active ? "active" : ""} ${disabled ? "disabled" : ""}`}
    >
      <img src={icon} alt="" />
      <h5>{title}</h5>
    </div>
  )
}

export default SideBarItem
