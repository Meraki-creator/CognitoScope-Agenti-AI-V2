function Background() {

  const particles = Array.from(
    { length: 70 },
    (_, i) => i
  );

  return (
    <>
      <div className="nebula nebula1"></div>
      <div className="nebula nebula2"></div>
      <div className="nebula nebula3"></div>

      {particles.map((particle) => (
        <span
          key={particle}
          className="dust"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${4 + Math.random() * 6}s`
          }}
        />
      ))}
    </>
  );
}

export default Background;