
import React, { useState } from 'react';
import { Mail, Send, X, MapPin, Globe, Loader2, CheckCircle } from 'lucide-react';

interface ContactPortalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactPortal: React.FC<ContactPortalProps> = ({ isOpen, onClose }) => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Explicit recipient address
    const recipient = "minister.edu@manipur.gov.in";
    const subject = encodeURIComponent(`Inquiry: ${formState.subject}`);
    const body = encodeURIComponent(
      `Sovereign Portal Liaison Form Submission\n\n` +
      `From: ${formState.name}\n` +
      `Official Reply Email: ${formState.email}\n\n` +
      `Details:\n${formState.message}`
    );
    
    // Construct Gmail Compose URL to open in a new tab
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank');

    // Simulate process for UI feedback
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
      setFormState({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleDirectEmail = () => {
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=minister.edu@manipur.gov.in&su=Official%20Liaison%20Inquiry`;
    window.open(gmailUrl, '_blank');
  };

  return (
    <>
      {/* Premium Floating Contact Us Button */}
      <div
        className={`fixed bottom-8 right-8 z-40 group transition-all duration-500 transform ${isOpen ? 'scale-0' : 'scale-100'}`}
      >
        <div className="relative">
          <div className="absolute inset-0 bg-brand-gold rounded-full blur-2xl opacity-20 group-hover:opacity-40 animate-pulse"></div>
          <div className="relative animated-border-wrapper rounded-full p-[1px] shadow-[0_20px_50px_rgba(197,160,89,0.3)] cursor-pointer">
            <button 
              onClick={handleDirectEmail}
              className="animated-border-content px-8 py-4 rounded-full flex items-center bg-[#050505] dark:bg-brand-gold hover:bg-brand-gold dark:hover:bg-zinc-950 transition-colors duration-500 group"
            >
              <Mail className="w-5 h-5 text-white dark:text-zinc-950 group-hover:text-zinc-950 dark:group-hover:text-brand-gold transition-colors" />
              <span className="ml-4 font-black text-[10px] uppercase tracking-[0.4em] text-white dark:text-zinc-950 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
                Contact Us
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Luxury Contact Sub-Page Overlay */}
      <div className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-700 ${isOpen ? 'visible' : 'invisible'}`}>
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-brand-black/95 backdrop-blur-2xl transition-opacity duration-700 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={onClose}
        ></div>

        {/* Content Container */}
        <div className={`relative w-full max-w-5xl h-full md:h-[85vh] bg-zinc-950/50 md:rounded-[4rem] border border-white/5 shadow-[0_50px_100px_rgba(0,0,0,1)] flex flex-col md:flex-row overflow-hidden transition-all duration-1000 transform ${isOpen ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-95'}`}>
          
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-8 right-8 z-20 p-4 rounded-full bg-white/5 hover:bg-brand-gold hover:text-brand-black text-slate-400 transition-all"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Left Panel: Info */}
          <div className="hidden md:flex md:w-[40%] bg-zinc-900/30 p-16 flex-col justify-between border-r border-white/5 relative">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-[-20%] left-[-10%] w-[100%] h-[100%] bg-brand-gold/5 rounded-full blur-[100px]"></div>
            </div>
            
            <div className="relative z-10">
              <div className="text-brand-gold font-black uppercase tracking-[0.5em] text-[10px] mb-6">Direct Secretariat</div>
              <h2 className="text-5xl font-bold text-white tracking-tighter leading-none mb-10">
                Liaison <br /><span className="italic serif text-brand-gold font-light">Portal.</span>
              </h2>
              <p className="text-slate-400 font-light leading-relaxed mb-12">
                Your direct channel for administrative inquiries. All messages are dispatched via Gmail in a new tab to: <span className="text-brand-gold">minister.edu@manipur.gov.in</span>.
              </p>
              
              <div className="space-y-8">
                <a 
                  href="https://maps.app.goo.gl/n7wgkuGYM4t2PCcb7" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-6 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-brand-gold/50 transition-all">
                    <MapPin className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-[8px] font-black text-brand-gold uppercase tracking-[0.2em] mb-1">HQ Location</p>
                    <p className="text-white text-sm font-medium">Secretariat Complex, Imphal</p>
                  </div>
                </a>
                <a 
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=minister.edu@manipur.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-6 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-brand-gold/50 transition-all">
                    <Mail className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-[8px] font-black text-brand-gold uppercase tracking-[0.2em] mb-1">Official Email</p>
                    <p className="text-white text-sm font-medium">minister.edu@manipur.gov.in</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="relative z-10 text-[8px] font-black text-slate-600 uppercase tracking-[0.4em]">
              Ministry of Education, Law & Legislative Affairs
            </div>
          </div>

          {/* Right Panel: The Form */}
          <div className="flex-1 p-8 md:p-20 overflow-y-auto">
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-8 animate-in zoom-in-95 duration-700">
                <div className="w-24 h-24 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center">
                  <CheckCircle className="w-12 h-12 text-brand-gold" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-white mb-4">Opening Gmail...</h3>
                  <p className="text-slate-400 font-medium">Your inquiry has been prepared. Please finalize it in the Gmail tab that just opened.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="md:hidden mb-12">
                   <h2 className="text-4xl font-bold text-white tracking-tighter mb-4">Contact <span className="text-brand-gold italic">Us</span></h2>
                   <div className="h-px w-12 bg-brand-gold"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-brand-gold uppercase tracking-[0.3em]">Full Name</label>
                    <input 
                      required
                      type="text" 
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      className="w-full bg-white/5 border-b border-white/10 py-4 text-white focus:outline-none focus:border-brand-gold transition-colors font-medium"
                      placeholder="e.g. Robert L. Singh"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-brand-gold uppercase tracking-[0.3em]">Email Address</label>
                    <input 
                      required
                      type="email" 
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      className="w-full bg-white/5 border-b border-white/10 py-4 text-white focus:outline-none focus:border-brand-gold transition-colors font-medium"
                      placeholder="robert@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black text-brand-gold uppercase tracking-[0.3em]">Subject of Inquiry</label>
                  <input 
                    required
                    type="text" 
                    value={formState.subject}
                    onChange={(e) => setFormState({...formState, subject: e.target.value})}
                    className="w-full bg-white/5 border-b border-white/10 py-4 text-white focus:outline-none focus:border-brand-gold transition-colors font-medium"
                    placeholder="Policy Feedback, Infrastructure Request, etc."
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black text-brand-gold uppercase tracking-[0.3em]">Your Detailed Message</label>
                  <textarea 
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    className="w-full bg-white/5 border-b border-white/10 py-4 text-white focus:outline-none focus:border-brand-gold transition-colors font-medium resize-none"
                    placeholder="Provide details for our review team..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full group relative overflow-hidden flex items-center justify-center space-x-4 py-5 md:py-6 bg-brand-gold text-brand-black font-bold text-[8px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.4em] transition-all hover:bg-white active:scale-95 disabled:opacity-50 rounded-2xl"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Opening Gmail Tab...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Dispatch Official Enquiry</span>
                    </>
                  )}
                </button>
                
                <p className="text-[8px] text-center text-slate-600 font-bold uppercase tracking-[0.2em]">
                  Recipient: <span className="text-white">minister.edu@manipur.gov.in</span>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactPortal;
