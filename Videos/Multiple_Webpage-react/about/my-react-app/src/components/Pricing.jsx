import React from "react";
import "./Pricing.css";

const Pricing = () => {
  const plans = [
    {
      title:"Basic Plan",
      price:"110",
      featured:false,
    },
    {
      title:"Popular",
      price:"210",
      featured:true,
    },
    {
      title:"Custom",
      price:"310",
      featured:false,
    },
  ];

  const features = [
    "Key Words Optimized",
    "Top 10 Ranking Guarantee",
    "Weekly Reporting",
    "Key Words Optimized",
    "Top 10 Ranking Guarantee",
    "Unlimited users",
  ];

  return (
    <section className="pricing-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <p className="pricing-subtitle">Our Pricing</p>
          <h1 className="pricing-title">Find the Right Plan</h1>
        </div>

        <div className="row g-4 justify-content-center">
          {plans.map((plan, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <div
                className={`pricing-card ${
                  plan.featured ? "featured-card" : ""
                }`}
              >
                <div className="pricing-top">
                  <h3 className="plan-title">{plan.title}</h3>

                  <div className="price-wrapper">
                    <span className="currency">$</span>
                    <span className="price">{plan.price}</span>
                    <span className="month">/Per Month</span>
                  </div>

                  <button
                    className={`btn discover-btn ${
                      plan.featured
                        ? "btn-discover-featured"
                        : "btn-discover"
                    }`}
                  >
                    Discover More
                  </button>
                </div>

                <div className="pricing-bottom">
                  <ul className="feature-list">
                    {features.map((feature, i) => (
                      <li key={i}>
                        <span className="feature-icon"><i class="bi bi-check2"></i></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;