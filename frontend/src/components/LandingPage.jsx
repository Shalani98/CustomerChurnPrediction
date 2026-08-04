import { useNavigate } from "react-router-dom";
import "./LandingPage.css";


function LandingPage(){

    const navigate = useNavigate();


    return (

        <div className="landing">


            {/* Hero Section */}

            <section className="hero">


                <div className="hero-content">

                    <h1>
                        Customer Churn
                        <span> Prediction AI</span>
                    </h1>


                    <p>
                        Predict customer behavior using
                        Machine Learning and identify customers
                        who are likely to leave your service.
                    </p>


                    <button
                        onClick={() => navigate("/")}
                    >
                        Start Prediction
                    </button>


                </div>



                <div className="hero-card">


                    <h2>
                        ML Model
                    </h2>


                    <div className="model-box">

                        <h3>
                            Random Forest Classifier
                        </h3>

                        <p>
                            Accuracy
                        </p>

                        <strong>
                            84%
                        </strong>


                    </div>


                </div>


            </section>





            {/* Features */}


            <section className="features">


                <h2>
                    Why Use Our System?
                </h2>



                <div className="feature-grid">


                    <div className="feature-card">

                        <h3>
                            🤖 AI Prediction
                        </h3>

                        <p>
                            Machine learning model predicts
                            whether a customer will churn.
                        </p>

                    </div>



                    <div className="feature-card">

                        <h3>
                            📊 Analytics Dashboard
                        </h3>

                        <p>
                            Visualize customer trends,
                            contracts and churn patterns.
                        </p>

                    </div>



                    <div className="feature-card">

                        <h3>
                            ⚡ Fast Results
                        </h3>

                        <p>
                            Get prediction results instantly
                            through the web application.
                        </p>

                    </div>


                </div>


            </section>





            {/* How it works */}


            <section className="steps">


                <h2>
                    How It Works
                </h2>


                <div className="step-container">


                    <div>
                        <span>1</span>
                        Enter Customer Data
                    </div>


                    <div>
                        <span>2</span>
                        AI Model Analysis
                    </div>


                    <div>
                        <span>3</span>
                        Churn Prediction
                    </div>


                </div>


            </section>





            <footer>

                Customer Churn Prediction System © 2026

            </footer>



        </div>

    );
}


export default LandingPage;