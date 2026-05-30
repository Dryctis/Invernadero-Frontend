const Card = ({ children, className = "", style = {}, ...props }) => {
  const baseStyles = {
    background: "rgba(255, 255, 255, 0.55)",
    backdropFilter: "blur(28px)",
    WebkitBackdropFilter: "blur(28px)",
    border: "1px solid rgba(255, 255, 255, 0.80)",
    boxShadow: "0 4px 24px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.90)",
    borderRadius: "20px",
    transition: "box-shadow 0.25s ease, transform 0.25s ease, background 0.25s ease",
    position: "relative",
    isolation: "isolate",
  }

  return (
    <div
      className={className}
      style={{ ...baseStyles, ...style }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.95)"
        e.currentTarget.style.transform = "translateY(-3px)"
        e.currentTarget.style.background = "rgba(255, 255, 255, 0.72)"
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.90)"
        e.currentTarget.style.transform = "translateY(0)"
        e.currentTarget.style.background = "rgba(255, 255, 255, 0.55)"
      }}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card