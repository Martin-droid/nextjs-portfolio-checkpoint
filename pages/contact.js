import { useState } from "react";
import Head from "next/head";
import styles from "@/styles/Contact.module.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!form.email.trim()) nextErrors.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Enter a valid email.";
    if (!form.message.trim()) nextErrors.message = "Message is required.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    // No backend is wired up here — this is a front-end-only demo that
    // just confirms the form was filled in correctly. Wire this up to an
    // API route (pages/api/contact.js) or a form service to actually send it.
    setSubmitted(true);
  };

  return (
    <>
      <Head>
        <title>Contact — Martin Ndegwa</title>
      </Head>

      <main className="container">
        <section className={styles.section}>
          <div className={styles.info}>
            <h1 className={styles.heading}>Get In Touch</h1>
            <p className={styles.lead}>
              Have a project in mind or just want to say hi? Reach out directly or
              use the form.
            </p>
            <ul className={styles.infoList}>
              <li>
                <a href="mailto:ndegwamartin48@gmail.com">ndegwamartin48@gmail.com</a>
              </li>
              <li>
                <a href="https://github.com/Martin-droid" target="_blank" rel="noopener noreferrer">
                  github.com/Martin-droid
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.formWrap}>
            {submitted ? (
              <p className={styles.successMessage}>
                Thanks, {form.name}! Your message has been noted (this is a front-end-only
                demo — see the code comments for how to wire up real delivery).
              </p>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.field}>
                  <label htmlFor="name">Name</label>
                  <input id="name" value={form.name} onChange={handleChange("name")} />
                  {errors.name && <span className={styles.error}>{errors.name}</span>}
                </div>

                <div className={styles.field}>
                  <label htmlFor="email">Email</label>
                  <input id="email" type="email" value={form.email} onChange={handleChange("email")} />
                  {errors.email && <span className={styles.error}>{errors.email}</span>}
                </div>

                <div className={styles.field}>
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange("message")}
                  />
                  {errors.message && <span className={styles.error}>{errors.message}</span>}
                </div>

                <button type="submit" className={styles.submitBtn}>
                  Send Message
                </button>
                <p className={styles.disclaimer}>
                  Demo form — validated client-side but not wired to a real backend yet.
                </p>
              </form>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
