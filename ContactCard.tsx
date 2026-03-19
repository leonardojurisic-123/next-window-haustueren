import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const contactInfo = [
  { icon: Mail, label: "E-Mail", value: "office@next-window.at", href: "mailto:office@next-window.at" },
  { icon: Phone, label: "Telefon", value: "+43 664 1329846", href: "tel:+436641329846" },
  { icon: MapPin, label: "Standort", value: "Wels, Oberösterreich" },
];

const ContactCard = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-5xl mx-auto px-6 pb-16"
    >
      <div className="rounded-2xl border border-border bg-card shadow-[0_8px_40px_-12px_hsl(var(--foreground)/0.08)] overflow-hidden">
        <div className="grid md:grid-cols-5">
          {/* Left — Info column */}
          <div className="md:col-span-2 bg-primary text-primary-foreground p-8 md:p-10 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl md:text-2xl font-medium mb-4 leading-tight">
                Beratung anfragen
              </h3>
              <p className="font-body text-sm text-primary-foreground/70 leading-relaxed mb-10">
                Sie möchten Ihre neue Haustür gemeinsam mit uns planen? Senden Sie uns Ihre Anfrage –
                wir melden uns persönlich bei Ihnen.
              </p>
            </div>

            <div className="space-y-5">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="mt-0.5 w-8 h-8 rounded-lg bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-primary-foreground/80" />
                  </div>
                  <div>
                    <p className="font-body text-[10px] tracking-[0.2em] uppercase text-primary-foreground/50 mb-0.5">
                      {label}
                    </p>
                    {href ? (
                      <a href={href} className="font-body text-sm text-primary-foreground/90 hover:text-primary-foreground transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="font-body text-sm text-primary-foreground/90">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Form column */}
          <div className="md:col-span-3 p-8 md:p-10">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center h-full text-center py-12"
                >
                  <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mb-5">
                    <Send className="w-6 h-6 text-accent" />
                  </div>
                  <h4 className="font-display text-lg md:text-xl font-medium text-foreground mb-2">
                    Anfrage gesendet
                  </h4>
                  <p className="font-body text-sm text-muted-foreground max-w-xs">
                    Vielen Dank! Wir melden uns in Kürze persönlich bei Ihnen.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-1.5 block">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        className="w-full font-body text-sm bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/50 transition-all"
                        placeholder="Ihr vollständiger Name"
                      />
                    </div>
                    <div>
                      <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-1.5 block">
                        E-Mail
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        className="w-full font-body text-sm bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/50 transition-all"
                        placeholder="ihre@email.at"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-1.5 block">
                      Telefonnummer
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full font-body text-sm bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/50 transition-all"
                      placeholder="+43 ..."
                    />
                  </div>

                  <div>
                    <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-1.5 block">
                      Nachricht
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={handleChange}
                      className="w-full font-body text-sm bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/50 transition-all resize-none"
                      placeholder="Beschreiben Sie Ihr Projekt oder Ihre Wünsche..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full font-body text-sm tracking-wide bg-accent text-accent-foreground hover:bg-accent/90 rounded-lg px-6 py-3.5 transition-colors flex items-center justify-center gap-2"
                  >
                    Anfrage senden
                    <Send className="w-4 h-4" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactCard;
