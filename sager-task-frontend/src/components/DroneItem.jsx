import "../styles/droneItem.css";

function DroneItem({
  name,
  serial,
  pilot,
  registration,
  organization,
  isAllowed,
}) {
  return (
    <div className="droneItem">
      <h4>{name}</h4>

      <div className="contentDrone">
        <div className="content1">
          <p className="label">Serial #</p>
          <p className="value">{serial}</p>
          <p className="label">Pilot</p>
          <p className="value">{pilot}</p>
        </div>

        <div className="content2">
          <p className="label">Registration #</p>
          <p className="value">{registration}</p>

          <p className="label">Organization</p>
          <p className="value">{organization || "-"}</p>
        </div>

        <div className="circle">
          <div className={isAllowed ? "green-circle" : "red-circle"}></div>
        </div>
      </div>
    </div>
  );
}

export default DroneItem;
