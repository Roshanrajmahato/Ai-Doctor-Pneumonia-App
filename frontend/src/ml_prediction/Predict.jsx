import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


const Predict = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      setLoading(true);

      const res = await axios.post(
       "/api/predict",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      navigate("/result", {
        state: {
          label: res.data.label,
          confidence: res.data.confidence,
          image_url: res.data.image_url,
        },
      });
    } catch (err) {
      console.error(err);
      alert("Prediction failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>
        {`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          .predict-container {
            min-height: 100vh;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          }

          .predict-card {
            background: linear-gradient(135deg, rgba(235, 245, 255, 0.95) 0%, rgba(248, 251, 255, 0.95) 100%);
            backdrop-filter: blur(10px);
            border-radius: 30px;
            padding: 50px;
            max-width: 600px;
            width: 100%;
            text-align: center;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            animation: fadeIn 0.5s ease-in;
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .predict-title {
            font-size: 42px;
            font-weight: 800;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            margin-bottom: 20px;
            letter-spacing: -1px;
          }

          .predict-subtitle {
            color: #4a5568;
            font-size: 17px;
            line-height: 1.6;
            margin-bottom: 40px;
            font-weight: 400;
          }

          .upload-section {
            background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
            border: 2px dashed #667eea;
            border-radius: 20px;
            padding: 40px;
            margin-bottom: 30px;
            transition: all 0.3s ease;
          }

          .upload-section:hover {
            border-color: #764ba2;
            background: linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.15) 100%);
            transform: translateY(-2px);
          }

          .upload-icon {
            font-size: 64px;
            margin-bottom: 20px;
            animation: float 3s ease-in-out infinite;
          }

          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }

          .upload-label {
            display: block;
            font-size: 18px;
            color: #667eea;
            font-weight: 600;
            margin-bottom: 15px;
          }

          .file-input-wrapper {
            position: relative;
            display: inline-block;
            width: 100%;
          }

          .file-input-wrapper input[type="file"] {
            position: absolute;
            opacity: 0;
            width: 100%;
            height: 100%;
            cursor: pointer;
          }

          .file-input-display {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            padding: 16px 40px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            font-size: 16px;
            font-weight: 600;
            border-radius: 50px;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
            width: 100%;
          }

          .file-input-display:hover {
            transform: translateY(-3px);
            box-shadow: 0 6px 25px rgba(102, 126, 234, 0.6);
          }

          .file-name {
            display: block;
            margin-top: 15px;
            color: #4a5568;
            font-size: 14px;
            font-weight: 500;
          }

          .submit-btn {
            padding: 18px 60px;
            font-size: 18px;
            font-weight: 700;
            color: white;
            border: none;
            border-radius: 50px;
            cursor: pointer;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            text-transform: uppercase;
            letter-spacing: 1px;
            position: relative;
            overflow: hidden;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
            width: 100%;
            background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          }

          .submit-btn::before {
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

          .submit-btn:hover:not(:disabled)::before {
            width: 400px;
            height: 400px;
          }

          .submit-btn:hover:not(:disabled) {
            background: linear-gradient(135deg, #059669 0%, #047857 100%);
            transform: translateY(-4px) scale(1.02);
            box-shadow: 0 10px 30px rgba(16, 185, 129, 0.5);
          }

          .submit-btn:active:not(:disabled) {
            transform: translateY(-1px) scale(1.01);
          }

          .submit-btn:disabled {
            background: linear-gradient(135deg, #9ca3af 0%, #6b7280 100%);
            cursor: not-allowed;
            transform: none;
            opacity: 0.7;
          }

          .loading-content {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
          }

          .spinner-small {
            width: 20px;
            height: 20px;
            border: 3px solid rgba(255, 255, 255, 0.3);
            border-top-color: white;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
          }

          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }

          @media (max-width: 768px) {
            .predict-card {
              padding: 30px;
            }

            .predict-title {
              font-size: 32px;
            }

            .predict-subtitle {
              font-size: 16px;
            }

            .upload-section {
              padding: 30px 20px;
            }

            .upload-icon {
              font-size: 48px;
            }
          }
        `}
      </style>

      <div className="predict-container">
        <div className="predict-card">
          <h2 className="predict-title">🔬 Upload Chest X-Ray</h2>
          <p className="predict-subtitle">
            Please upload a clear chest X-ray image (JPG or PNG format) for AI-powered pneumonia detection and analysis.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="upload-section">
              <div className="upload-icon">📤</div>
              <label className="upload-label">Select X-Ray Image</label>
              
              <div className="file-input-wrapper">
                <input
                  type="file"
                  accept="image/*"
                  required
                  onChange={(e) => setFile(e.target.files[0])}
                />
                <div className="file-input-display">
                  📁 Choose File
                </div>
              </div>
              
              {file && (
                <span className="file-name">
                  ✓ Selected: {file.name}
                </span>
              )}
            </div>

            <button type="submit" disabled={loading} className="submit-btn">
              {loading ? (
                <div className="loading-content">
                  <div className="spinner-small"></div>
                  <span>Analyzing...</span>
                </div>
              ) : (
                "Submit for Prediction"
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Predict;