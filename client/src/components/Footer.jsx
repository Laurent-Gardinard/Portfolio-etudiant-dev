// src/components/Footer.jsx
import { FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';
import '../styles/Footer.css';

const Footer = () => (
    <footer>
        <nav>
            <ul>
                <li><a href="/">Accueil</a></li>
                <li><a href="/about">À propos</a></li>
                <li><a href="/bibliographie">Bibliographie</a></li>
                <li><a href="/contact">Contact</a></li>
            </ul>
            <div className="socials">
                <a href="https://github.com/Laurent-Gardinard" target="_blank" rel="noopener noreferrer">
                    <FaGithub /> GitHub
                </a>
                <a href="https://www.linkedin.com/in/laurent-mickael-emma-gardinard" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin /> LinkedIn
                </a>
                <a href="https://facebook.com/tonprofil" target="_blank" rel="noopener noreferrer">
                    <FaFacebook /> Facebook
                </a>
            </div>
        </nav>
        <p>© 2025 Laurent Gardinard | Développeur mobile iOS & Android</p>
    </footer>
);

export default Footer;