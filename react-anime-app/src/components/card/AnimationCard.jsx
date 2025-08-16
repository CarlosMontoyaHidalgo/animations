import './AnimationCard.css'

const AnimationCard = ({ title, description, icon, onClick, isActive }) => {
  return (
    <div 
      className={`animation-card ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      <div className="card-icon">{icon}</div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
      </div>
      <div className="card-indicator">
        {isActive && <span className="active-dot"></span>}
      </div>
    </div>
  )
}

export default AnimationCard
