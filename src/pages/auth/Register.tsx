import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Mail, Phone, MapPin, Copy, Check } from 'lucide-react';

type Step = 'personal' | 'contact' | 'address' | 'work' | 'verify';

interface FormData {
  personal: { name: string; dob: string; nationality: string };
  contact: { email: string; phone: string };
  address: { street: string; city: string; state: string; pincode: string };
  work: { company: string; position: string };
}

export default function Register() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>();
  const [step, setStep] = useState<Step>('personal');
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [copiedOtp, setCopiedOtp] = useState(false);
  const navigate = useNavigate();

  const steps = [
    { name: 'personal' as Step, title: 'Personal Info', icon: UserPlus },
    { name: 'contact' as Step, title: 'Contact Details', icon: Mail },
    { name: 'address' as Step, title: 'Address', icon: MapPin },
    { name: 'work' as Step, title: 'Work Info', icon: Phone },
    { name: 'verify' as Step, title: 'Verification', icon: Phone }
  ];

  const currentStepIndex = steps.findIndex(s => s.name === step);

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setTimeout(() => {
      alert('✅ Registration submitted! Waiting for admin approval (24h)');
      navigate('/login');
      setLoading(false);
    }, 1500);
  };

  const sendOtp = () => {
    setOtpSent(true);
  };

  const verifyOtp = () => {
    if (otp === '123456') {
      alert('✅ Verified! Registration complete.');
      navigate('/login');
    } else {
      alert('❌ Invalid OTP. Demo: 123456');
    }
  };

  const nextStep = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setStep(steps[nextIndex].name);
    }
  };

  const prevStep = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setStep(steps[prevIndex].name);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-emerald-500 to-blue-600">
      <div className="w-full max-w-2xl bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-10 border border-white/50">
        
        {/* Step Progress */}
        <div className="flex justify-center mb-10 space-x-3">
          {steps.map((s, i) => (
            <div key={s.name} className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center font-bold transition-all shadow-lg ${
              step === s.name ? 'bg-emerald-500 text-white scale-110' :
              i <= currentStepIndex ? 'bg-emerald-200 text-emerald-700' :
              'bg-gray-200 text-gray-500'
            }`}>
              <span className="text-lg font-black">{i + 1}</span>
              <span className="text-xs -mt-1 opacity-80">{s.name}</span>
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-4">
            Step {currentStepIndex + 1} of 5
          </h1>
          <p className="text-xl text-gray-700 font-semibold">{steps[currentStepIndex].title}</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* STEP 1: Personal */}
          {step === 'personal' && (
            <div className="space-y-6">
              <div>
                <label className="block text-lg font-bold text-gray-800 mb-3">Full Name *</label>
                <input 
                  {...register('personal.name', { required: 'Name is required' })} 
                  className="w-full p-5 border-2 border-gray-200 rounded-3xl focus:ring-4 focus:ring-emerald-200 focus:border-emerald-500 text-xl shadow-sm"
                  placeholder="John Doe"
                />
                {errors.personal?.name && <p className="text-red-500 mt-2">{errors.personal.name.message}</p>}
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-lg font-bold text-gray-800 mb-3">Date of Birth</label>
                  <input type="date" {...register('personal.dob')} className="w-full p-5 border-2 border-gray-200 rounded-3xl text-xl" />
                </div>
                <div>
                  <label className="block text-lg font-bold text-gray-800 mb-3">Nationality</label>
                  <input {...register('personal.nationality')} className="w-full p-5 border-2 border-gray-200 rounded-3xl text-xl" placeholder="Indian" />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Contact */}
          {step === 'contact' && (
            <div className="space-y-6">
              <div>
                <label className="block text-lg font-bold text-gray-800 mb-3 flex items-center">
                  <Mail className="w-6 h-6 mr-2" /> Email *
                </label>
                <input 
                  type="email"
                  {...register('contact.email', { required: 'Email is required' })} 
                  className="w-full p-5 border-2 border-gray-200 rounded-3xl focus:ring-4 focus:ring-emerald-200 text-xl pl-12"
                  placeholder="petowner@example.com"
                />
              </div>
              <div>
                <label className="block text-lg font-bold text-gray-800 mb-3 flex items-center">
                  <Phone className="w-6 h-6 mr-2" /> Phone *
                </label>
                <input 
                  type="tel"
                  {...register('contact.phone', { required: 'Phone is required' })} 
                  className="w-full p-5 border-2 border-gray-200 rounded-3xl focus:ring-4 focus:ring-emerald-200 text-xl pl-12"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>
          )}

          {/* STEP 3: Address */}
          {step === 'address' && (
            <div className="space-y-6">
              <div>
                <label className="block text-lg font-bold text-gray-800 mb-3 flex items-center">
                  <MapPin className="w-6 h-6 mr-2" /> Street Address *
                </label>
                <input {...register('address.street', { required: 'Street required' })} className="w-full p-5 border-2 border-gray-200 rounded-3xl text-xl" />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-lg font-bold text-gray-800 mb-3">City *</label>
                  <input {...register('address.city', { required: 'City required' })} className="w-full p-5 border-2 border-gray-200 rounded-3xl text-xl" />
                </div>
                <div>
                  <label className="block text-lg font-bold text-gray-800 mb-3">Pincode</label>
                  <input {...register('address.pincode')} className="w-full p-5 border-2 border-gray-200 rounded-3xl text-xl" />
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Work */}
          {step === 'work' && (
            <div className="space-y-6">
              <div>
                <label className="block text-lg font-bold text-gray-800 mb-3">Company</label>
                <input {...register('work.company')} className="w-full p-5 border-2 border-gray-200 rounded-3xl text-xl" placeholder="ABC Corp" />
              </div>
              <div>
                <label className="block text-lg font-bold text-gray-800 mb-3">Position</label>
                <input {...register('work.position')} className="w-full p-5 border-2 border-gray-200 rounded-3xl text-xl" placeholder="Manager" />
              </div>
            </div>
          )}

          {/* STEP 5: Verification */}
          {step === 'verify' && (
            <div className="text-center space-y-8">
              <div className="w-24 h-24 bg-emerald-100 rounded-3xl mx-auto flex items-center justify-center shadow-lg">
                <Check className="w-12 h-12 text-emerald-600" />
              </div>
              <div>
                <h2 className="text-3xl font-black text-gray-800 mb-4">Verify Your Account</h2>
                {otpSent ? (
                  <>
                    <p className="text-xl text-gray-600 mb-8">Enter 6-digit code sent to your email/phone</p>
                    <div className="max-w-md mx-auto">
                      <input
                        type="text"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        maxLength={6}
                        className="w-full p-8 text-3xl font-mono text-center border-4 border-gray-200 rounded-3xl focus:border-emerald-400 focus:ring-4 focus:ring-emerald-200 shadow-xl tracking-widest uppercase"
                        placeholder="000000"
                      />
                      <div className="flex items-center justify-center mt-4 space-x-2 p-3 bg-gray-100 rounded-2xl cursor-pointer hover:bg-gray-200 transition-all"
                           onClick={() => {
                             setOtp('123456');
                             setCopiedOtp(true);
                             setTimeout(() => setCopiedOtp(false), 2000);
                           }}>
                        <Copy className="w-5 h-5" />
                        <span className="text-sm font-bold text-gray-700">{copiedOtp ? 'Copied!' : 'Demo OTP: 123456'}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-xl text-gray-600 mb-8">Click "Send OTP" to receive verification code</p>
                )}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex space-x-4 pt-8">
            {step !== 'personal' && (
              <button
                type="button"
                onClick={prevStep}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-5 px-8 rounded-3xl transition-all shadow-sm text-lg"
              >
                Previous
              </button>
            )}
            <button
              type="button"
              disabled={loading}
              onClick={step === 'verify' ? 
                (otpSent ? verifyOtp : sendOtp) : 
                (currentStepIndex === 4 ? handleSubmit(onSubmit) : nextStep)}
              className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold py-5 px-8 rounded-3xl hover:shadow-2xl hover:scale-[1.02] transition-all shadow-lg text-lg disabled:opacity-50"
            >
              {loading ? 'Processing...' : 
               step === 'verify' && otpSent ? 'Verify OTP' :
               step === 'verify' ? 'Send OTP' :
               currentStepIndex === 4 ? 'Submit Registration' : 'Next Step'}
            </button>
          </div>
        </form>

        <div className="mt-10 text-center">
          <Link to="/login" className="text-emerald-600 hover:text-emerald-700 font-bold text-xl">
            Already have account? Login
          </Link>
        </div>
      </div>
    </div>
  );
}
