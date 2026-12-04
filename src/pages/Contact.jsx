import React, { useState } from 'react';
import Section from '../components/Section.jsx';
import styles from './Contact.module.css';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent! (Mock implementation)');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <Section id="contact" className={styles.sectionWrapper}>
      <div className={styles.contactSection}>
        <div className={styles.leftSide}>
          <span className={styles.eyebrow}>08 // GET IN TOUCH</span>
          <h2 className={styles.heading}>Let&apos;s build something meaningful.</h2>
          <p className={styles.description}>
            Although I&apos;m not currently looking for any new opportunities, my inbox is always open.
            Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              required
            ></textarea>
          </div>
          <button type="submit" className={styles.submitBtn}>Say Hello &#8599;</button>
        </form>
      </div>
    </Section>
  );
}

export default Contact;
