import "./CardComponent.css";

const CardComponent = ({ icon, title, description, onClick }) => {
  return (
    <div className="card-component" onClick={onClick}>
      <div className="card-icon">{icon}</div>
      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>
    </div>
  );
};

export default CardComponent;
