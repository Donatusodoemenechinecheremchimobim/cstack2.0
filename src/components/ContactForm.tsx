import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle2, Copy, Sparkles, MessageSquare, Phone, Mail, FileText } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    projectType: "webapp",
    budget: "under-1m",
    description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copiedQuote, setCopiedQuote] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.description) return;

    setIsSubmitting(true);
    // Simulate API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const copyQuoteSummary = () => {
    const summary = `
Cstack Project Quote Summary:
Client Name: ${formData.name}
Company: ${formData.company || "Not provided"}
Email: ${formData.email}
Phone: ${formData.phone || "Not provided"}
Project Target: ${formData.projectType.toUpperCase()}
Project Budget Tier: ${formData.budget.toUpperCase()}
Project Spec: ${formData.description}
    `;
    navigator.clipboard.writeText(summary);
    setCopiedQuote(true);
    setTimeout(() => setCopiedQuote(false), 2000);
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 bg-black text-white relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35vw] h-[35vw] rounded-full bg-[#DEDBC8]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Context, FAQs & Quick info */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-950 rounded-full border border-neutral-900">
                <MessageSquare className="w-3.5 h-3.5 text-[#DEDBC8]" />
                <span className="text-[10px] font-mono text-gray-400 tracking-wider uppercase">Direct Consultation</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-sans font-bold text-[#E1E0CC]">
                Let's Build Your <span className="font-serif italic font-normal text-[#DEDBC8]">Next Stack</span>
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                Fill out the project scope builder. Our lead development architect will review your technical request and reply within 4 working hours with a concrete, itemized budget schedule.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-neutral-900/80">
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 bg-neutral-950 border border-neutral-900 rounded-xl text-[#DEDBC8]">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-mono uppercase block">Email Inquiries</span>
                  <a href="mailto:cstackng@gmail.com" className="text-xs sm:text-sm font-semibold text-[#E1E0CC] hover:text-[#DEDBC8]">
                    cstackng@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="p-2.5 bg-neutral-950 border border-neutral-900 rounded-xl text-[#DEDBC8]">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-mono uppercase block">Phone Support (NG)</span>
                  <a href="tel:+234814462467" className="text-xs sm:text-sm font-semibold text-[#E1E0CC] hover:text-[#DEDBC8]">
                    +234 814 462 467
                  </a>
                </div>
              </div>
            </div>

            {/* Guarantees card with #101010 */}
            <div className="bg-[#101010] rounded-2xl p-6 border border-neutral-900 space-y-4">
              <h4 className="text-xs font-mono text-[#DEDBC8] uppercase tracking-wider">Our Non-Bureaucratic Pledge</h4>
              <ul className="space-y-3 text-xs text-gray-400">
                <li className="flex gap-2 items-start">
                  <CheckCircle2 className="w-4 h-4 text-[#DEDBC8] shrink-0" />
                  <span><strong>Zero consultation fees</strong> or pre-scope retainers.</span>
                </li>
                <li className="flex gap-2 items-start">
                  <CheckCircle2 className="w-4 h-4 text-[#DEDBC8] shrink-0" />
                  <span><strong>Full IP & Repository ownership</strong> transferred immediately on final deliverable handover.</span>
                </li>
                <li className="flex gap-2 items-start">
                  <CheckCircle2 className="w-4 h-4 text-[#DEDBC8] shrink-0" />
                  <span><strong>100% locally optimized code</strong> built to handle intermittent network structures.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Custom Interactive Form */}
          <div className="lg:col-span-7 bg-[#101010] rounded-3xl border border-neutral-900 p-6 md:p-10 shadow-2xl relative overflow-hidden">
            <div className="bg-noise absolute inset-0 opacity-[0.03] pointer-events-none" />

            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form 
                  onSubmit={handleSubmit}
                  className="space-y-6 relative z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-[11px] font-mono text-[#DEDBC8] uppercase tracking-wider block">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        placeholder="e.g. Sadiq Chibundu"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-black border border-neutral-900 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#DEDBC8] transition-colors"
                      />
                    </div>

                    {/* Company */}
                    <div className="space-y-2">
                      <label htmlFor="company" className="text-[11px] font-mono text-[#DEDBC8] uppercase tracking-wider block">
                        Company Name
                      </label>
                      <input
                        type="text"
                        id="company"
                        placeholder="e.g. Sabi Logistics Ltd"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full bg-black border border-neutral-900 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#DEDBC8] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-[11px] font-mono text-[#DEDBC8] uppercase tracking-wider block">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        placeholder="sadiq@sabilogistics.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-black border border-neutral-900 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#DEDBC8] transition-colors"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-[11px] font-mono text-[#DEDBC8] uppercase tracking-wider block">
                        Phone Number (WhatsApp preferred)
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        placeholder="e.g. +234 80 1234 5678"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-black border border-neutral-900 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#DEDBC8] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Target platform */}
                    <div className="space-y-2">
                      <label htmlFor="projectType" className="text-[11px] font-mono text-[#DEDBC8] uppercase tracking-wider block">
                        Project Scope Target
                      </label>
                      <select
                        id="projectType"
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full bg-black border border-neutral-900 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#DEDBC8] transition-colors appearance-none"
                      >
                        <option value="webapp">Custom Web Application</option>
                        <option value="fintech">Fintech Wallet/Ledger</option>
                        <option value="website">Mobile-first Brand Website</option>
                        <option value="automation">WhatsApp bot / System Automation</option>
                        <option value="other">Other Software Consultation</option>
                      </select>
                    </div>

                    {/* Estimated Budget */}
                    <div className="space-y-2">
                      <label htmlFor="budget" className="text-[11px] font-mono text-[#DEDBC8] uppercase tracking-wider block">
                        Target Budget Scale
                      </label>
                      <select
                        id="budget"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full bg-black border border-neutral-900 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#DEDBC8] transition-colors appearance-none"
                      >
                        <option value="under-1m">Under ₦1,000,000</option>
                        <option value="1m-3m">₦1,000,000 – ₦3,000,000</option>
                        <option value="3m-8m">₦3,000,000 – ₦8,000,000</option>
                        <option value="above-8m">Above ₦8,000,000</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Specifications */}
                  <div className="space-y-2">
                    <label htmlFor="description" className="text-[11px] font-mono text-[#DEDBC8] uppercase tracking-wider block">
                      Project specifications & target goals *
                    </label>
                    <textarea
                      id="description"
                      required
                      rows={5}
                      placeholder="Please outline the target web app or fintech utility you want us to build, or your current automation bottlenecks..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full bg-black border border-neutral-900 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#DEDBC8] transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#DEDBC8] hover:bg-[#E1E0CC] disabled:bg-neutral-800 disabled:text-neutral-500 text-black text-xs sm:text-sm font-bold py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4 text-black" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Validating Scope Matrix...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Deploy Consultation Request
                        <Send className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  className="space-y-6 text-center py-10 relative z-10"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="inline-flex p-4 bg-[#DEDBC8]/10 text-[#DEDBC8] rounded-full border border-[#DEDBC8]/20 mb-2">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-2xl font-sans font-bold text-[#E1E0CC]">
                      Scope Submitted Successfully!
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-400 max-w-md mx-auto">
                      Thank you, <strong className="text-white">{formData.name}</strong>. Your target specs are compiled. Our core architect will contact you at <strong className="text-white">{formData.email}</strong> within 4 hours.
                    </p>
                  </div>

                  {/* Copyable receipt box for user confidence */}
                  <div className="max-w-md mx-auto bg-black border border-neutral-900 rounded-xl p-4 text-left space-y-3 font-mono text-[11px] text-gray-400">
                    <div className="flex justify-between items-center border-b border-neutral-900 pb-2">
                      <span className="text-[#DEDBC8] font-bold flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5" />
                        CSTACK_METRIC_RECEIPT
                      </span>
                      <span className="text-xs text-gray-600">ID: {(Math.random() * 10000).toFixed(0)}</span>
                    </div>

                    <div className="space-y-1">
                      <div><span className="text-gray-600">CLIENT:</span> {formData.name}</div>
                      {formData.company && <div><span className="text-gray-600">COMPANY:</span> {formData.company}</div>}
                      <div><span className="text-gray-600">TARGET:</span> {formData.projectType.toUpperCase()}</div>
                      <div><span className="text-gray-600">BUDGET:</span> {formData.budget.toUpperCase()}</div>
                      <div className="truncate"><span className="text-gray-600">SPEC:</span> "{formData.description}"</div>
                    </div>

                    <button
                      onClick={copyQuoteSummary}
                      className="w-full flex items-center justify-center gap-1.5 py-2 bg-neutral-950 hover:bg-neutral-900 border border-neutral-900 rounded-lg text-[10px] text-[#DEDBC8] transition-colors"
                    >
                      {copiedQuote ? "Copied to Clipboard!" : "Copy Project Config"}
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setFormData({
                        name: "",
                        company: "",
                        email: "",
                        phone: "",
                        projectType: "webapp",
                        budget: "under-1m",
                        description: "",
                      });
                    }}
                    className="text-xs font-mono text-gray-500 hover:text-white underline cursor-pointer"
                  >
                    Submit Another Consultation Request
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
