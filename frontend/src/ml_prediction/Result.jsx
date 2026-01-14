import { useLocation, Link } from "react-router-dom";

const Result = () => {
  const { state } = useLocation();

  if (!state) {
    return <p className="text-center mt-10">No result available</p>;
  }

  const { label, confidence, image_url } = state;

  return (
    <>
      <style>
        {`
          .result-bg {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            position: relative;
            overflow: hidden;
          }

          .result-bg::before {
            content: '';
            position: absolute;
            width: 300px;
            height: 300px;
            background: rgba(102, 126, 234, 0.15);
            border-radius: 50%;
            top: -100px;
            right: -100px;
            animation: float 6s ease-in-out infinite;
          }

          .result-bg::after {
            content: '';
            position: absolute;
            width: 200px;
            height: 200px;
            background: rgba(118, 75, 162, 0.12);
            border-radius: 50%;
            bottom: -50px;
            left: -50px;
            animation: float 8s ease-in-out infinite reverse;
          }

          @keyframes float {
            0%, 100% { transform: translateY(0px) translateX(0px); }
            50% { transform: translateY(-20px) translateX(10px); }
          }

          .result-card {
            background: linear-gradient(135deg, rgba(235, 245, 255, 0.95) 0%, rgba(248, 251, 255, 0.95) 100%);
            backdrop-filter: blur(10px);
            max-width: 600px;
            width: 100%;
            border-radius: 24px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            padding: 40px;
            text-align: center;
            position: relative;
            z-index: 1;
            animation: slideIn 0.5s ease-out;
          }

          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .result-card h2 {
            margin-bottom: 30px;
            color: #e0e7ff;
            font-size: 2rem;
            font-weight: 700;
            letter-spacing: -0.5px;
          }

          .result-image-container {
            position: relative;
            display: inline-block;
            margin-bottom: 30px;
          }

          .result-image {
            max-width: 300px;
            width: 100%;
            border-radius: 16px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
            transition: transform 0.3s ease;
          }

          .result-image:hover {
            transform: scale(1.05);
          }

          .result-badge {
            display: inline-block;
            background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
            color: #1e293b;
            padding: 8px 20px;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 20px;
            box-shadow: 0 4px 15px rgba(251, 191, 36, 0.4);
          }

          .results-container {
            display: flex;
            gap: 15px;
            justify-content: center;
            margin-bottom: 30px;
          }

          .outcome-box {
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            padding: 15px 25px;
            border-radius: 12px;
            box-shadow: 0 6px 20px rgba(245, 87, 108, 0.3);
            flex: 1;
            max-width: 250px;
          }

          .outcome-label {
            color: white;
            font-size: 0.9rem;
            font-weight: 500;
            margin-bottom: 5px;
          }

          .outcome-value {
            color: white;
            font-size: 1.4rem;
            font-weight: 700;
            text-transform: capitalize;
          }

          .confidence-box {
            background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
            padding: 15px 25px;
            border-radius: 12px;
            box-shadow: 0 6px 20px rgba(79, 172, 254, 0.3);
            flex: 1;
            max-width: 250px;
          }

          .confidence-label {
            color: white;
            font-size: 0.9rem;
            font-weight: 500;
            margin-bottom: 5px;
          }

          .confidence-value {
            color: white;
            font-size: 1.4rem;
            font-weight: 700;
          }

          .btn-secondary-custom {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 14px 32px;
            border-radius: 12px;
            text-decoration: none;
            transition: all 0.3s ease;
            display: inline-block;
            margin-top: 15px;
            font-weight: 600;
            box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
            position: relative;
            overflow: hidden;
          }

          .btn-secondary-custom::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.2);
            transition: left 0.3s ease;
          }

          .btn-secondary-custom:hover::before {
            left: 100%;
          }

          .btn-secondary-custom:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 30px rgba(102, 126, 234, 0.6);
            color: white;
          }

          .btn-secondary-custom:active {
            transform: translateY(0);
          }

          @media (max-width: 640px) {
            .result-card {
              padding: 30px 20px;
            }

            .result-card h2 {
              font-size: 1.5rem;
            }

            .results-container {
              flex-direction: column;
            }

            .outcome-box,
            .confidence-box {
              max-width: 100%;
            }

            .outcome-value,
            .confidence-value {
              font-size: 1.3rem;
            }
          }
        `}
      </style>

      <div className="result-bg">
        <div className="result-card">
          <div className="result-badge">✨ Analysis Complete</div>
          
          <h2>Prediction Result</h2>

          <div className="result-image-container">
            <img
              src={image_url} 
              alt="Uploaded Image"
              className="result-image"
            />
          </div>

          <div className="results-container">
            <div className="outcome-box">
              <div className="outcome-label">Outcome</div>
              <div className="outcome-value">{label}</div>
            </div>

            <div className="confidence-box">
              <div className="confidence-label">Confidence</div>
              <div className="confidence-value">{confidence}%</div>
            </div>
          </div>

          <Link to="/" className="btn-secondary-custom">
            Upload Another Image
          </Link>
        </div>
      </div>
    </>
  );
};

export default Result;