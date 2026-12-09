
function Features() {
  const features = [
    {
      icon: "📚",
      title: "Thousands of Books",
      text: "Engineering, Medical, School and Competitive exam books."
    },
    {
      icon: "💰",
      title: "Affordable Prices",
      text: "Save up to 70% by buying second-hand books."
    },
    {
      icon: "🌱",
      title: "Eco Friendly",
      text: "Reduce paper waste and promote sustainable education."
    },
    {
      icon: "🤝",
      title: "Student Community",
      text: "Buy and sell directly with verified students."
    }
  ];

  return (
    <div className="container py-5">

      <h2 className="text-center fw-bold mb-5">
        Why Choose EcoReads?
      </h2>

      <div className="row">

        {features.map((feature, index) => (

          <div className="col-md-3 mb-4" key={index}>

            <div
              className="card h-100 shadow-sm border-0 text-center p-4"
              style={{
                borderRadius: "15px"
              }}
            >

              <div
                style={{
                  fontSize: "50px"
                }}
              >
                {feature.icon}
              </div>

              <h5 className="mt-3">
                {feature.title}
              </h5>

              <p className="text-muted">
                {feature.text}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Features;