import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import '../styles/ContactForm.css';

const ContactForm = () => {
    const form = useRef();
    const [success, setSuccess] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm(
            'service_vwjjk1j',            // 👉 Ton Service ID
            'template_5iizz6s',      // 👉 Ton Template ID
            form.current,
            'OQ7r3dhnRakjepE-J'      // 👉 Ta Public Key
        )
            .then(() => {
                setSuccess(true);
                form.current.reset();
            })
            .catch((error) => {
                alert('❌ Une erreur est survenue : ' + error.text);
            });
    };

    return (
        <section id="contact" className="contact-section">
            <h2>Contactez-moi</h2>
            <form ref={form} onSubmit={sendEmail}>
                <input type="text" name="name" placeholder="Votre nom" required />
                <input type="email" name="email" placeholder="Votre email" required />
                <textarea name="message" placeholder="Votre message" required></textarea>
                <button type="submit">Envoyer</button>
            </form>

            {success && (
                <div className="confirmation-box">
                    <p>✅ Votre message a été envoyé avec succès !</p>
                    <button onClick={() => setSuccess(false)}>Fermer</button>
                </div>
            )}
        </section>
    );
};

export default ContactForm;