function NeuralField() {
  return (
    <svg
      className="neural-field"
      viewBox="0 0 1920 1080"
      preserveAspectRatio="none"
    >
      <path
        className="signal-line"
        d="M100 450
           C300 250 500 650 700 450
           S1100 250 1400 450
           S1700 650 1900 450"
      />

      <path
        className="signal-line"
        d="M150 650
           C450 450 700 850 1000 650
           S1500 450 1850 650"
      />

      <path
        className="signal-line"
        d="M50 300
           C350 100 650 500 950 300
           S1450 100 1850 300"
      />
    </svg>
  );
}

export default NeuralField;