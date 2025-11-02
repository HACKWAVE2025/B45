import React from "react";
import {
  FaUser,
  FaMicroscope,
  FaHospital,
  FaFileMedical,
  FaHeartbeat,
  FaArrowRight,
  FaCheckCircle,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const MainPage = () => {
  const navigate = useNavigate();

  const handleReceptionistLogin = () => {
    navigate("/receptionistsignin");
  };

  const handleAssistantLogin = () => {
    navigate("/assistantsignin");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-100 overflow-hidden relative">
      {/* Enhanced Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-emerald-300/20 to-teal-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-cyan-300/20 to-blue-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-teal-200/15 to-emerald-200/15 rounded-full blur-3xl animate-spin-slow"></div>
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-r from-green-300/15 to-teal-300/15 rounded-full blur-2xl animate-bounce-slow"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-r from-cyan-300/15 to-blue-300/15 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      {/* Header */}
      <header className="relative backdrop-blur-sm bg-white/80 border-b border-emerald-200/50 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo and Brand */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                <FaMicroscope className="text-white text-lg" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-700 to-teal-700 bg-clip-text text-transparent">
                  BioLens
                </h1>
                <p className="text-xs text-gray-600 font-medium">
                  AI-Powered WBC Detection & Health Insights
                </p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a
                href="#features"
                className="text-gray-700 hover:text-emerald-600 font-medium transition-colors"
              >
                Features
              </a>
              <a
                href="#about"
                className="text-gray-700 hover:text-emerald-600 font-medium transition-colors"
              >
                About
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-emerald-600 font-medium transition-colors"
              >
                Contact
              </a>
            </nav>

            {/* Contact Info */}
            <div className="flex items-center space-x-4">
              <div className="hidden lg:flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <FaPhone className="w-3 h-3" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-1">
                  <FaEnvelope className="w-3 h-3" />
                  <span>info@biolens.com</span>
                </div>
              </div>
              <div className="w-10 h-10 bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl flex items-center justify-center hover:from-emerald-100 hover:to-teal-100 transition-all duration-300 cursor-pointer shadow-md">
                <FaUser className="w-4 h-4 text-gray-600" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Enhanced Hero Section */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-32">
          <div className="text-center">
            {/* Enhanced Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-emerald-100 to-teal-100 border border-emerald-300 rounded-full text-emerald-700 text-sm font-semibold mb-8 shadow-lg">
              <span className="w-2 h-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mr-2 animate-pulse shadow-sm"></span>
              ✨ New: AI-based WBC Counting Model (DenseNet)
            </div>

            {/* Enhanced Main Heading */}
            <h1 className="text-4xl md:text-6xl font-black text-gray-800 mb-6 leading-tight">
              BioLens:
              <br />
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                Transforming Blood Analysis with AI
              </span>
            </h1>

            {/* Enhanced Subtitle */}
            <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
              Detect White Blood Cells automatically from blood smear images,
              predict potential diseases, and connect hospital receptionists
              with lab assistants — all on one platform.
            </p>

            {/* Enhanced CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
              <button
                onClick={handleAssistantLogin}
                className="group relative bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 text-white px-8 py-4 rounded-2xl shadow-xl hover:shadow-emerald-500/25 transition-all duration-300 transform hover:scale-105 font-bold text-lg"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Login as Assistant</span>
                  <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
                </span>
              </button>

              <button
                onClick={handleReceptionistLogin}
                className="group relative bg-white text-gray-700 px-8 py-4 rounded-2xl shadow-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 font-bold text-lg border-2 border-emerald-200 hover:border-emerald-300 hover:bg-emerald-50"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Login as Receptionist</span>
                  <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-300 text-emerald-600" />
                </span>
              </button>
            </div>

            {/* Enhanced Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-gray-600 text-sm">
              <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-emerald-200 shadow-md">
                <FaCheckCircle className="text-emerald-500 text-base" />
                <span className="font-medium">Accurate WBC Detection</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-emerald-200 shadow-md">
                <FaCheckCircle className="text-emerald-500 text-base" />
                <span className="font-medium">AI Disease Prediction</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-emerald-200 shadow-md">
                <FaCheckCircle className="text-emerald-500 text-base" />
                <span className="font-medium">Secure Patient Data</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Features Section */}
      <div
        id="features"
        className="relative bg-white/70 backdrop-blur-sm py-20 border-y border-emerald-100"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-gray-800 mb-4">
              Why Choose BioLens?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto font-medium">
              Discover how BioLens simplifies diagnostics and connects your
              hospital workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Enhanced Feature 1 */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-emerald-100 hover:border-emerald-200">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-emerald-500/25 transition-all duration-300">
                  <FaMicroscope className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-emerald-700 transition-colors">
                  AI-Powered WBC Detection
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Upload blood smear images to detect and count WBCs instantly
                  using our DenseNet-based deep learning model.
                </p>
              </div>
            </div>

            {/* Enhanced Feature 2 */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-emerald-100 hover:border-emerald-200">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-teal-500/25 transition-all duration-300">
                  <FaHeartbeat className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-teal-700 transition-colors">
                  Disease Prediction
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Get instant insights into possible conditions like
                  leukocytosis or leukopenia based on detected WBC count.
                </p>
              </div>
            </div>

            {/* Enhanced Feature 3 */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-emerald-100 hover:border-emerald-200">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-cyan-500/25 transition-all duration-300">
                  <FaHospital className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-cyan-700 transition-colors">
                  Hospital Data Integration
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Connect assistants and receptionists securely to manage
                  hospital-wise patient data and reports.
                </p>
              </div>
            </div>

            {/* Enhanced Feature 4 */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-emerald-100 hover:border-emerald-200">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-blue-500/25 transition-all duration-300">
                  <FaFileMedical className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-700 transition-colors">
                  Automated Report Generation
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Receptionists can view and download detailed WBC reports for
                  each patient securely.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Stats Section */}
      <div className="relative py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="group transform hover:scale-105 transition-all duration-300">
              <div className="text-5xl font-black bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-3">
                1000+
              </div>
              <div className="text-gray-600 font-bold text-base group-hover:text-emerald-600 transition-colors">
                Blood Samples Analyzed
              </div>
            </div>
            <div className="group transform hover:scale-105 transition-all duration-300">
              <div className="text-5xl font-black bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-3">
                95%
              </div>
              <div className="text-gray-600 font-bold text-base group-hover:text-teal-600 transition-colors">
                Detection Accuracy
              </div>
            </div>
            <div className="group transform hover:scale-105 transition-all duration-300">
              <div className="text-5xl font-black bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-3">
                24/7
              </div>
              <div className="text-gray-600 font-bold text-base group-hover:text-cyan-600 transition-colors">
                Real-time Hospital Access
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Footer */}
      <footer id="contact" className="relative bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
              <FaMicroscope className="text-white text-base" />
            </div>
            <span className="text-2xl font-black bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              BioLens
            </span>
          </div>
          <p className="text-gray-300 mb-6 text-base font-medium">
            Empowering hospitals with AI-driven blood analysis and diagnostic
            insights.
          </p>
          <div className="text-gray-400 text-sm">
            © 2025 BioLens. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainPage;
