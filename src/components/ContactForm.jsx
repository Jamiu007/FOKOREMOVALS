import { useState } from "react";

const fields = [
  { id: "name", label: "Name", placeholder: "Enter your name", type: "text" },
  { id: "email", label: "Email", placeholder: "Enter your email", type: "email" },
  {
    id: "phone",
    label: "Phone Number",
    placeholder: "Enter your phone number",
    type: "tel",
  },
  { id: "address", label: "Address", placeholder: "Enter your address", type: "text" },
];

export default function ContactForm({ variant = "light", onSubmit }) {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");

  const isDark = variant === "dark";

  const handleChange = (id) => (event) => {
    setValues((prev) => ({ ...prev, [id]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus("sent");
    onSubmit?.(values);
  };

  const labelClass = isDark ? "text-white" : "text-brand-ink";
  const inputClass = isDark
    ? "border-white/30 bg-transparent text-white placeholder:text-white/60 focus:border-white"
    : "border-brand-ink/15 bg-transparent text-brand-ink placeholder:text-brand-slate focus:border-brand-blue";

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <h3
        className={`mb-6 text-center font-display text-2xl font-semibold ${
          isDark ? "text-white" : "text-brand-ink"
        }`}
      >
        Client Contact Form
      </h3>

      <div className="flex flex-col gap-5">
        {fields.map((field) => (
          <div key={field.id}>
            <label htmlFor={field.id} className={`mb-1.5 block text-sm font-semibold ${labelClass}`}>
              {field.label}
            </label>
            <input
              id={field.id}
              type={field.type}
              required
              placeholder={field.placeholder}
              value={values[field.id]}
              onChange={handleChange(field.id)}
              className={`w-full border-b py-2 text-[15px] outline-none transition-colors ${inputClass}`}
            />
          </div>
        ))}

        <div>
          <label htmlFor="message" className={`mb-1.5 block text-sm font-semibold ${labelClass}`}>
            Message
          </label>
          <textarea
            id="message"
            rows={3}
            placeholder="Type your message..."
            value={values.message}
            onChange={handleChange("message")}
            className={`w-full resize-none border-b py-2 text-[15px] outline-none transition-colors ${inputClass}`}
          />
        </div>

        <button
          type="submit"
          className="mt-2 w-full rounded-xl bg-gradient-to-r from-brand-blue to-brand-blue-dark py-3.5 font-semibold text-white shadow-lg shadow-brand-blue/30 transition-transform hover:scale-[1.01] active:scale-[0.99]"
        >
          {status === "sent" ? "Message sent — thank you!" : "Submit"}
        </button>
      </div>
    </form>
  );
}
