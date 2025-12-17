import React, { useState } from 'react';
import { Mail, Lock, Phone, User, Eye, EyeOff, CheckCircle } from 'lucide-react';

const LoginRegisterPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    phone: ''
  });

  const [registerData, setRegisterData] = useState({
    name: '',
    phone: '',
    password: '',
    email: ''
  });

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value
    });
  };

  const handleLoginSubmit = () => {
    if (loginData.email && loginData.password && loginData.phone) {
      alert('Login Successful! Welcome back!');
      setLoginData({ email: '', password: '', phone: '' });
    } else {
      alert('Please fill all fields');
    }
  };

  const handleRegisterSubmit = () => {
    if (registerData.name && registerData.phone && registerData.password && registerData.email) {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setRegisterData({ name: '', phone: '', password: '', email: '' });
        setIsLogin(true);
      }, 3000);
    } else {
      alert('Please fill all fields');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-red-50 flex items-center justify-center p-4 relative overflow-hidden">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes slideIn {
          0% { transform: translateX(-100%); opacity: 0; }
          100% { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeIn {
          0% { opacity: 0; transform: scale(0.9); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes successPop {
          0% { transform: scale(0) rotate(-180deg); opacity: 0; }
          50% { transform: scale(1.2) rotate(10deg); }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .float-circle {
          animation: float 6s ease-in-out infinite;
        }
        .slide-in {
          animation: slideIn 0.5s ease-out;
        }
        .fade-in {
          animation: fadeIn 0.5s ease-out;
        }
        .success-pop {
          animation: successPop 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        .gradient-animate {
          background-size: 200% 200%;
          animation: gradient-shift 3s ease infinite;
        }
        input:focus {
          transform: translateY(-2px);
          box-shadow: 0 8px 16px rgba(251, 191, 36, 0.3);
        }
      `}</style>

      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-yellow-300 rounded-full opacity-20 blur-3xl float-circle"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-red-300 rounded-full opacity-20 blur-3xl float-circle" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-yellow-400 rounded-full opacity-10 blur-2xl float-circle" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full success-pop shadow-2xl">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full mb-6">
                <CheckCircle className="w-16 h-16 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-3">Success!</h2>
              <p className="text-xl text-gray-600 mb-6">Your response has been recorded</p>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-yellow-400 to-red-500 rounded-full" style={{ width: '100%', animation: 'slideIn 3s ease-out' }}></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-xl">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-red-500">
          <div className="p-12">
            {/* Toggle Buttons */}
            <div className="flex gap-2 mb-8 bg-gray-100 p-2 rounded-2xl">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  isLogin
                    ? 'bg-gradient-to-r from-yellow-400 to-red-500 text-white shadow-lg transform scale-105'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  !isLogin
                    ? 'bg-gradient-to-r from-yellow-400 to-red-500 text-white shadow-lg transform scale-105'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Register
              </button>
            </div>

            {/* Login Form */}
            {isLogin ? (
              <div className="space-y-6 slide-in">
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back!</h2>
                  <p className="text-gray-600">Please login to your account</p>
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      name="email"
                      value={loginData.email}
                      onChange={handleLoginChange}
                      placeholder="Email Address"
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-yellow-400 outline-none transition-all duration-300"
                    />
                  </div>

                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="tel"
                      name="phone"
                      value={loginData.phone}
                      onChange={handleLoginChange}
                      placeholder="Phone Number"
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-yellow-400 outline-none transition-all duration-300"
                    />
                  </div>

                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={loginData.password}
                      onChange={handleLoginChange}
                      placeholder="Password"
                      className="w-full pl-12 pr-12 py-4 border-2 border-gray-200 rounded-xl focus:border-yellow-400 outline-none transition-all duration-300"
                    />
                    <button
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 accent-red-500" />
                      <span className="text-gray-600">Remember me</span>
                    </label>
                    <button className="text-red-500 hover:text-red-600 font-semibold">
                      Forgot Password?
                    </button>
                  </div>

                  <button
                    onClick={handleLoginSubmit}
                    className="w-full bg-gradient-to-r from-yellow-400 via-red-500 to-yellow-400 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 active:scale-95 transition-all duration-300 gradient-animate"
                  >
                    Login Now
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6 slide-in">
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h2>
                  <p className="text-gray-600">Join us for amazing deals!</p>
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      name="name"
                      value={registerData.name}
                      onChange={handleRegisterChange}
                      placeholder="Full Name"
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-yellow-400 outline-none transition-all duration-300"
                    />
                  </div>

                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="tel"
                      name="phone"
                      value={registerData.phone}
                      onChange={handleRegisterChange}
                      placeholder="Phone Number"
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-yellow-400 outline-none transition-all duration-300"
                    />
                  </div>

                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      name="email"
                      value={registerData.email}
                      onChange={handleRegisterChange}
                      placeholder="Email Address"
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-yellow-400 outline-none transition-all duration-300"
                    />
                  </div>

                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={registerData.password}
                      onChange={handleRegisterChange}
                      placeholder="Password"
                      className="w-full pl-12 pr-12 py-4 border-2 border-gray-200 rounded-xl focus:border-yellow-400 outline-none transition-all duration-300"
                    />
                    <button
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" className="w-5 h-5 mt-1 accent-red-500" />
                    <span className="text-sm text-gray-600">
                      I agree to the <span className="text-red-500 font-semibold">Terms & Conditions</span> and <span className="text-red-500 font-semibold">Privacy Policy</span>
                    </span>
                  </label>

                  <button
                    onClick={handleRegisterSubmit}
                    className="w-full bg-gradient-to-r from-yellow-400 via-red-500 to-yellow-400 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 active:scale-95 transition-all duration-300 gradient-animate"
                  >
                    Register Now
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginRegisterPage;
