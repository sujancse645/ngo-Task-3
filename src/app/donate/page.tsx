"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Heart, CreditCard, Wallet, IndianRupee, CheckCircle, ArrowLeft, QrCode } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { images } from "@/lib/images";

export default function DonatePage() {
  const [amount, setAmount] = useState(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [step, setStep] = useState<"amount" | "payment" | "success">("amount");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "upi">("card");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleProceedToPayment = () => {
    setStep("payment");
  };

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate API call for payment
    setTimeout(() => {
      setIsProcessing(false);
      setStep("success");
    }, 2000);
  };

  const finalAmount = customAmount ? customAmount : amount;

  return (
    <div className="min-h-screen bg-primary pt-32 pb-20 relative overflow-hidden">
      <ParticleBackground />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-6 text-accent">Make a Difference</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Your contribution directly supports our diverse projects, from feeding the hungry to planting trees.</p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-10 flex flex-col justify-between relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {step === "amount" && (
                <motion.div
                  key="amount"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="w-full"
                >
                  <h2 className="text-3xl font-bold font-poppins mb-6">Select Amount</h2>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {[500, 1000, 2500, 5000].map(val => (
                      <button 
                        key={val}
                        onClick={() => { setAmount(val); setCustomAmount(""); }}
                        className={`py-3 rounded-xl font-bold text-lg border transition-all ${
                          amount === val && !customAmount ? "bg-accent border-accent text-primary" : "bg-white/5 border-white/10 text-white hover:border-accent"
                        }`}
                      >
                        ₹{val}
                      </button>
                    ))}
                  </div>
                  <div className="relative mb-8">
                    <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="number" 
                      placeholder="Custom Amount" 
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        if (e.target.value) setAmount(0);
                      }}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-accent transition-colors text-lg"
                    />
                  </div>
                  
                  <button onClick={handleProceedToPayment} className="w-full py-5 bg-accent text-primary font-bold rounded-xl text-xl hover:scale-[1.02] transition-transform shadow-[0_0_30px_rgba(0,217,255,0.3)] flex justify-center items-center gap-3">
                    <Heart className="fill-primary" /> Donate ₹{finalAmount}
                  </button>
                </motion.div>
              )}

              {step === "payment" && (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="w-full"
                >
                  <button onClick={() => setStep("amount")} className="text-gray-400 hover:text-white flex items-center gap-2 mb-6 transition-colors">
                    <ArrowLeft size={18} /> Back to Amount
                  </button>
                  <h2 className="text-3xl font-bold font-poppins mb-2">Payment Details</h2>
                  <p className="text-gray-400 mb-8">Amount to pay: <span className="text-accent font-bold text-xl">₹{finalAmount}</span></p>
                  
                  {paymentMethod === "card" ? (
                    <form onSubmit={handleProcessPayment} className="space-y-4">
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Card Number</label>
                        <div className="relative">
                          <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                          <input required type="text" placeholder="0000 0000 0000 0000" className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-accent" maxLength={19} />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm text-gray-400 mb-2">Expiry Date</label>
                          <input required type="text" placeholder="MM/YY" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent" maxLength={5} />
                        </div>
                        <div>
                          <label className="block text-sm text-gray-400 mb-2">CVC</label>
                          <input required type="password" placeholder="123" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent" maxLength={4} />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Cardholder Name</label>
                        <input required type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent" />
                      </div>
                      
                      <button type="submit" disabled={isProcessing} className="w-full mt-4 py-4 bg-accent text-primary font-bold rounded-xl text-lg hover:scale-[1.02] transition-transform disabled:opacity-70 disabled:hover:scale-100 flex justify-center items-center">
                        {isProcessing ? "Processing Payment..." : `Pay ₹${finalAmount}`}
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleProcessPayment} className="space-y-6">
                      <div className="flex flex-col items-center justify-center p-8 bg-white/5 border border-white/10 rounded-xl">
                        <QrCode className="w-32 h-32 text-gray-400 mb-4 opacity-50" />
                        <p className="text-gray-400 text-sm text-center">Scan with any UPI app to pay <br/><span className="text-white font-bold">₹{finalAmount}</span></p>
                      </div>
                      
                      <div className="relative flex py-2 items-center">
                        <div className="flex-grow border-t border-white/10"></div>
                        <span className="flex-shrink-0 mx-4 text-gray-500 text-sm">OR ENTER UPI ID</span>
                        <div className="flex-grow border-t border-white/10"></div>
                      </div>
                      
                      <div>
                        <div className="relative">
                          <Wallet className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                          <input required type="text" placeholder="username@upi" className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-emerald-400" />
                        </div>
                      </div>

                      <button type="submit" disabled={isProcessing} className="w-full mt-4 py-4 bg-emerald-400 text-primary font-bold rounded-xl text-lg hover:scale-[1.02] transition-transform disabled:opacity-70 disabled:hover:scale-100 flex justify-center items-center shadow-[0_0_30px_rgba(52,211,153,0.3)]">
                        {isProcessing ? "Verifying UPI..." : `Pay ₹${finalAmount}`}
                      </button>
                    </form>
                  )}
                </motion.div>
              )}

              {step === "success" && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full flex flex-col items-center justify-center text-center py-8 h-full"
                >
                  <CheckCircle className="w-24 h-24 text-emerald-400 mb-6" />
                  <h2 className="text-3xl font-bold font-poppins text-white mb-2">Payment Successful!</h2>
                  <p className="text-gray-400 mb-8 text-lg">Thank you for your generous donation of <span className="text-emerald-400 font-bold">₹{finalAmount}</span>. Your receipt has been sent to your email.</p>
                  <button onClick={() => { setStep("amount"); setAmount(1000); setCustomAmount(""); }} className="py-3 px-8 bg-white/10 border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-colors">
                    Make another donation
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6 flex flex-col"
          >
            <div 
              onClick={() => { setPaymentMethod("card"); if(step==="amount") setStep("payment"); }}
              className={`glass-card p-8 flex items-center gap-6 group hover:border-blue-400/50 transition-colors cursor-pointer ${paymentMethod === 'card' && step !== 'amount' ? 'border-blue-400/50 bg-white/10' : ''}`}
            >
              <div className="p-4 bg-white/5 rounded-2xl text-blue-400 group-hover:bg-blue-400/20 transition-colors"><CreditCard size={32} /></div>
              <div>
                <h3 className="text-xl font-bold font-poppins mb-1">Credit / Debit Card</h3>
                <p className="text-gray-400 text-sm">Visa, Mastercard, RuPay accepted securely via Stripe</p>
              </div>
            </div>
            
            <div 
              onClick={() => { setPaymentMethod("upi"); if(step==="amount") setStep("payment"); }}
              className={`glass-card p-8 flex items-center gap-6 group hover:border-emerald-400/50 transition-colors cursor-pointer ${paymentMethod === 'upi' && step !== 'amount' ? 'border-emerald-400/50 bg-white/10' : ''}`}
            >
              <div className="p-4 bg-white/5 rounded-2xl text-emerald-400 group-hover:bg-emerald-400/20 transition-colors"><Wallet size={32} /></div>
              <div>
                <h3 className="text-xl font-bold font-poppins mb-1">UPI & Wallets</h3>
                <p className="text-gray-400 text-sm">GPay, PhonePe, Paytm, Amazon Pay directly</p>
              </div>
            </div>
            
            <div className="glass-card p-8 border-l-4 border-accent flex-1">
              <h3 className="text-xl font-bold font-poppins mb-2 text-accent">Tax Exemption</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">All donations to INAMIGOS Foundation are 50% tax-exempt under section 80G of the Income Tax Act.</p>
              <p className="text-gray-500 text-xs">An 80G certificate will be automatically generated and emailed to you within 24 hours of successful payment confirmation.</p>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
