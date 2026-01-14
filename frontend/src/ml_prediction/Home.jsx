import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .home-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .home-card {
          border-radius: 30px;
          padding: 50px;
          max-width: 700px;
          width: 100%;
          text-align: center;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(245, 243, 255, 0.95) 100%);
          backdrop-filter: blur(10px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: fadeIn 0.5s ease-in;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .home-title {
          font-size: 42px;
          font-weight: 800;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 30px;
          letter-spacing: -1px;
        }

        .home-description {
          font-size: 17px;
          line-height: 1.8;
          color: #4a5568;
          margin-bottom: 0;
          text-align: center;
          font-weight: 400;
        }

        .info-box {
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
          border-left: 4px solid #667eea;
          border-radius: 15px;
          padding: 25px;
          margin-bottom: 30px;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.1);
        }

        .home-description strong {
          color: #667eea;
          font-weight: 700;
          font-size: 18px;
        }

        .feature-highlight {
          display: flex;
          justify-content: space-around;
          gap: 20px;
          margin: 30px 0;
          flex-wrap: wrap;
        }

        .feature-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          padding: 20px;
          background: linear-gradient(135deg, rgba(230, 237, 255, 0.6) 0%, rgba(220, 210, 255, 0.6) 100%);
          border-radius: 15px;
          flex: 1;
          min-width: 150px;
          transition: all 0.3s ease;
          box-shadow: 0 2px 10px rgba(102, 126, 234, 0.1);
          border: 1px solid rgba(102, 126, 234, 0.2);
        }

        .feature-item:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(102, 126, 234, 0.2);
        }

        .feature-icon {
          font-size: 32px;
        }

        .feature-text {
          font-size: 14px;
          font-weight: 600;
          color: #4a5568;
          text-align: center;
        }

        .pneumonia-image {
          max-width: 85%;
          border-radius: 20px;
          margin: 25px auto;
          object-fit: contain;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          transition: transform 0.3s ease;
        }

        .pneumonia-image:hover {
          transform: scale(1.02);
        }

        .button-container {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-top: 40px;
          flex-wrap: wrap;
        }

        .home-btn {
          padding: 18px 45px;
          font-size: 18px;
          font-weight: 700;
          color: white;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          text-decoration: none;
          display: inline-block;
          text-transform: uppercase;
          letter-spacing: 1px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
          min-width: 220px;
        }

        .home-btn::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }

        .home-btn:hover::before {
          width: 400px;
          height: 400px;
        }

        .btn-prediction {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        }

        .btn-prediction:hover {
          background: linear-gradient(135deg, #059669 0%, #047857 100%);
          transform: translateY(-4px) scale(1.05);
          box-shadow: 0 10px 30px rgba(16, 185, 129, 0.5);
        }

        .btn-doctor {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .btn-doctor:hover {
          background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
          transform: translateY(-4px) scale(1.05);
          box-shadow: 0 10px 30px rgba(102, 126, 234, 0.5);
        }

        .home-btn:active {
          transform: translateY(-1px) scale(1.02);
        }

        @media (max-width: 768px) {
          .home-card {
            padding: 30px;
          }

          .home-title {
            font-size: 32px;
          }

          .home-description {
            font-size: 16px;
          }

          .feature-highlight {
            flex-direction: column;
          }

          .button-container {
            flex-direction: column;
            align-items: center;
          }

          .home-btn {
            width: 100%;
            max-width: 300px;
          }
        }
      `}</style>

      <div className="home-container">
        <div className="home-card">
          <h2 className="home-title">🫁 AI-Powered Pneumonia Detection</h2>

          <div className="info-box">
            <p className="home-description">
              <strong>Early detection saves lives.</strong> Pneumonia affects millions globally, causing severe respiratory complications if left untreated. Our AI-powered platform analyzes chest X-rays instantly, providing accurate preliminary assessments that help identify pneumonia in its early stages.
            </p>
          </div>

          <div className="feature-highlight">
            <div className="feature-item">
              <span className="feature-icon">🔬</span>
              <span className="feature-text">Advanced AI Analysis</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">⚡</span>
              <span className="feature-text">Instant Results</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🩺</span>
              <span className="feature-text">Expert Guidance</span>
            </div>
          </div>

          <img
            src="/images/pneumonia_diagram.jpg"
            alt="Pneumonia Diagram"
            className="pneumonia-image"
          />

          <div className="button-container">
            <Link to="/predict" className="home-btn btn-prediction">
              Start Prediction
            </Link>

            <a href="/ai-doctor" className="home-btn btn-doctor">
              🩺 Try AI Doctor
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;