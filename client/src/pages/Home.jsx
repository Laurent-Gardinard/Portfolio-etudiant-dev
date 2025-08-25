// src/pages/Home.jsx
import profileImage from '../assets/profile.png';
import cvFile from '../assets/cv.pdf';
import '../styles/Home.css';
import { FaUniversity, FaGlobeAfrica, FaTools, FaFileDownload, FaLaptopCode } from 'react-icons/fa';
import lettrePresentation from '../assets/Lettre-de-presentation.pdf';

const Home = () => {
    return (
        <div className="home-container">
            <h1>Bienvenue sur mon portfolio</h1>
            <img src={profileImage} alt="Photo de profil" className="profile-image" />



            <div className="biographie">
                <p><FaUniversity /> À la recherche d'un stage en informatique et étudiant à temps plein en formation : AEC en Développement d'applications mobiles multiplateforme (iOS et Android) au <a href="https://www.collegeahuntsic.qc.ca/" target="_blank" rel="noopener noreferrer">Collège Ahuntsic</a></p>

                <p><FaGlobeAfrica /> Avant cette aventure québécoise, j’ai acquis une solide expérience en développement web en Tunisie, où j’ai également effectué mes études. Ceci m'a valu une évaluation comparative du <br /><a href="https://www.immigration-quebec.gouv.qc.ca" target="_blank" rel="noopener noreferrer">MIFI</a>.</p>

                <p><FaTools /> J’ai travaillé comme technicien informatique chez <a href="https://www.novitekee.ca/" target="_blank" rel="noopener noreferrer">Novitek Inc.</a>, assurant le soutien à plus de 70 utilisateurs et à l'infrastructure matérielle (serveurs, clients).</p>

                <p><FaFileDownload /> <a href={lettrePresentation} download>Lettre de présentation</a></p>

                <h3><FaLaptopCode /> Pourquoi l’informatique ?</h3>
                <p>
                    Depuis mon tout premier contact avec un ordinateur — un IBM PS/1 (1990) équipé de MS-DOS 4.0 (ou parfois PC-DOS), et d’un processeur Intel 80286 ou 80386 — j’ai été captivé par le fonctionnement interne de la machine : la logique derrière le traitement des données, les mécanismes de compilation, ainsi que la manière dont le matériel et le logiciel interagissent de façon fluide pour exécuter des tâches complexes. Très vite, j’ai compris que derrière chaque action à l’écran se cachait une architecture précise, un raisonnement algorithmique que je voulais absolument maîtriser. Cette curiosité naturelle s’est transformée en une véritable passion pour la conception de solutions utiles, concrètes, et accessibles. Créer des outils qui répondent à un besoin réel, qui simplifient le quotidien des utilisateurs, m’a toujours animé.
                    C’est cette démarche — à la fois logique, créative et humaine — qui m’a conduit tout naturellement vers le développement mobile, un domaine où l’impact des applications est direct, tangible, et profondément connecté à la vie quotidienne.
                </p>
            </div>

            <a href={cvFile} download className="cv-button">📄 Télécharger mon CV</a>
        </div>
    );
};

export default Home;