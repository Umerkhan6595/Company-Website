import React from "react";
import { motion } from "framer-motion";

function Form() {
  const services = [
    { key: 'website', label: 'Website Development', price: '$1,500+' },
    { key: 'design', label: 'Graphic & Web Design', price: '$800+' },
    { key: 'video', label: 'Video Editing & Animation', price: '$600+' },
    { key: 'marketing', label: 'Digital Marketing', price: '$700+' },
    { key: 'uiux', label: 'UI/UX Design', price: '$1,000+' },
  ];

  const [form, setForm] = React.useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    service: "",
    price: "",
    budget: "",
  });
  const [errors, setErrors] = React.useState({});
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);

  const handleChange = (e) =>
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.name || form.name.trim().length < 2)
      errs.name = "Please enter your name.";
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email))
      errs.email = "Please enter a valid email.";
    if (!form.service) errs.service = "Please select a service.";
    if (!form.message || form.message.trim().length < 10)
      errs.message = "Message should be at least 10 characters.";
    if (form.budget && !/^\$?\d+(,\d{3})*(\.\d{1,2})?$/.test(form.budget))
      errs.budget = "Enter a valid budget (numbers only).";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    setSuccess(false);
    try {
      // Simulate a POST request — replace with real API endpoint if available
      await new Promise((r) => setTimeout(r, 900));
      setSuccess(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full bg-black/10 border border-gray-700 rounded-lg p-6"
    >
      <div className="mb-3">
        <label className="block text-sm text-gray-300 mb-1">Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className={`w-full p-2 rounded bg-black/20 border ${errors.name ? "border-red-500" : "border-gray-700"} text-white`}
          placeholder="Your name"
        />
        {errors.name && (
          <div className="text-xs text-red-400 mt-1">{errors.name}</div>
        )}
      </div>

      <div className="mb-3">
        <label className="block text-sm text-gray-300 mb-1">Email</label>
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          className={`w-full p-2 rounded bg-black/20 border ${errors.email ? "border-red-500" : "border-gray-700"} text-white`}
          placeholder="Email address"
        />
        {errors.email && (
          <div className="text-xs text-red-400 mt-1">{errors.email}</div>
        )}
      </div>

      <div className="mb-3">
        <label className="block text-sm text-gray-300 mb-1">Service</label>
        <select name="service" value={form.service} onChange={(e) => { handleChange(e); const sel = services.find(s => s.key === e.target.value); if(sel) setForm(s => ({ ...s, price: sel.price })); }} className={`w-full p-2 rounded bg-black/20 border ${errors.service ? "border-red-500" : "border-gray-700"} text-white`}>
          <option value="">Select a service</option>
          {services.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
        </select>
        {errors.service && <div className="text-xs bg-black text-red-400 mt-1">{errors.service}</div>}
      </div>

      <div className="mb-3">
        <label className="block text-sm text-gray-300 mb-1">Estimated Price</label>
        <input name="price" value={form.price} readOnly className="w-full p-2 rounded bg-black/20 border border-gray-700 text-white" />
      </div>
      <div className="mb-3">
        <label className="block text-sm text-gray-300 mb-1">Your Budget </label>
        <input name="budget" value={form.budget} onChange={handleChange} placeholder="e.g., 1500" className={`w-full p-2 rounded bg-black/20 border ${errors.budget ? "border-red-500" : "border-gray-700"} text-white`} />
        {errors.budget && <div className="text-xs text-red-400 mt-1">{errors.budget}</div>}
      </div>

      <div className="mb-3">
        <label className="block text-sm text-gray-300 mb-1">Subject</label>
        <input
          name="subject"
          value={form.subject}
          onChange={handleChange}
          className="w-full p-2 rounded bg-black/20 border border-gray-700 text-white"
          placeholder="Subject (optional)"
        />
      </div>

      <div className="mb-3">
        <label className="block text-sm text-gray-300 mb-1">Message</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows="5"
          className={`w-full p-2 rounded bg-black/20 border ${errors.message ? "border-red-500" : "border-gray-700"} text-white`}
          placeholder="Write your message..."
        ></textarea>
        {errors.message && (
          <div className="text-xs text-red-400 mt-1">{errors.message}</div>
        )}
      </div>

      <div className="flex items-center justify-between mt-4">
        <button
          type="submit"
          disabled={loading}
          className="bg-white text-black px-4 py-2 rounded hover:opacity-90 disabled:opacity-60"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
        <div aria-live="polite" className="text-sm text-green-400">
          {success && "Thanks! Your message has been sent."}
        </div>
      </div>
    </form>
  );
}

function Contact() {
  return (
    <>
    <div className="min-h-screen flex p-8 items-center justify-center w-full bg-gradient-to-b from-black/10 to-black/30">
      <div className="container border border-gray-700 rounded-xl mx-auto px-8 py-8 md:px-12 lg:px-16 flex flex-col  min-h-[80vh] w-full max-w-8xl text-white bg-black/5 backdrop-blur-sm shadow-lg">
        <motion.div
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={{
            hidden: { opacity: 0, y: -8 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.45, ease: "easeOut" },
            },
            exit: { opacity: 0, y: -6, transition: { duration: 0.3 } },
          }}
        >
          <h1 className="text-4xl font-semibold text-white mb-4">Contact Us</h1>
          <p>
            We'd love to hear from you! Whether you have a question about our
            services, want to discuss a project, or just want to say hello, feel
            free to reach out.
          </p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="mb-2">
                Email:{" "}
                <a
                  href="mailto:contact@example.com"
                  className="text-gray-400 hover:text-white"
                >
                  samsantech611@gmail.com
                </a>
              </p>
              <p className="mb-2">
                Phone:{" "}
                <a
                  href="tel:+923390054019"
                  className="text-gray-400 hover:text-white"
                >
                  <span className="sm:hidden">+92 339 0054019</span>
                  <span className="hidden sm:inline">+92 (339) 0054019</span>
                </a>
              </p>
              <p className="mt-4 text-gray-300">
                Or send us a message using the form — we usually reply within instently on the same day!
              </p>
            </div>

            <Form />
          </div>
        </motion.div>
      </div>
    </div>
    </>
  );
}

export default Contact;
