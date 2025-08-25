// src/pages/About.jsx
import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <h2 className="about-title">À Propos</h2>

            <p className="about-paragraph">
                <strong>Laurent Gardinard</strong> est un passionné d’informatique avec une formation solide en
                <strong> génie informatique</strong>, combinée à une expérience concrète en tant que
                <strong> développeur mobile multiplateforme (iOS & Android)</strong>, <strong>développeur web</strong>
                et <strong> technicien informatique</strong>. Il a obtenu en 2015 un
                <em> baccalauréat en Génie Informatique et de la Construction des Ordinateurs</em> à <a href="https://suptech.tn/" target="_blank" rel="noopener noreferrer" className="external-link"> SUPTECH Université </a>
                (Tunis, Tunisie). Ses acquis académiques ont été officiellement reconnus au Québec en 2023 par le
                <em> Ministère de l’Immigration, de la Francisation et de l’Intégration <a href="https://www.immigration-quebec.gouv.qc.ca" target="_blank" rel="noopener noreferrer"> (MIFI)</a></em> à travers une
                <strong> évaluation comparative des études effectuées hors Québec</strong>.
            </p>

            <p className="about-paragraph">
                Laurent a notamment mis ses compétences en pratique au sein de
                <strong> <a href="https://www.novitekee.ca/" target="_blank" rel="noopener noreferrer">Novitek International</a></strong> à Montréal, où il a exercé en tant que
                <strong> technicien informatique</strong>. Il y a assuré le support aux utilisateurs, la gestion des
                systèmes d’exploitation (Windows, Linux), la virtualisation (Hyper-V, ESXi), l’administration de serveurs,
                la configuration de réseaux sécurisés et le déploiement d’environnements via SCCM, WDS, MDT et GPO.
                Son approche rigoureuse et orientée solution, ainsi que sa capacité d’adaptation, en font un professionnel
                fiable et efficace.
            </p>

            <p className="about-paragraph">
                Actuellement inscrit en <strong>formation accélérée en AEC – Développement d’applications mobiles
                    multiplateformes (iOS & Android)</strong>, Laurent est à la <strong>recherche d’un stage professionnel
                        ou d’une opportunité d’emploi</strong> dans le domaine du développement mobile. Il souhaite ainsi poser
                les bases solides d’une carrière dans ce secteur porteur, tout en continuant de perfectionner ses compétences
                pour devenir, à terme, un expert reconnu. Il s’intéresse également au
                <strong> développement web</strong>, un domaine complémentaire où il peut laisser s’exprimer sa créativité
                et son sens de l’ergonomie utilisateur.
            </p>

            <p className="about-paragraph">
                Au-delà de ses compétences techniques, Laurent se démarque par son
                <strong> engagement communautaire</strong>, notamment à travers son bénévolat au
                <em> <a href="https://www.ciusssnordmtl.ca/" target="_blank" rel="noopener noreferrer" className="external-link">CIUSSS de Montréal-Nord</a></em>, et par sa curiosité naturelle. Amoureux des nouvelles technologies,
                il nourrit aussi des passions variées comme la robotique, l’intelligence artificielle, le cosplay,
                la photographie, les jeux de société ou encore les voyages. Ce mélange de
                <strong> polyvalence, passion et engagement</strong> fait de lui un profil complet, prêt à s’investir dans
                des projets innovants et concrets. Il est diplômé de
                <a href="https://suptech.tn/" target="_blank" rel="noopener noreferrer" className="external-link"> SUPTECH Université</a>.
            </p>

        </section>
    );
};

export default About;
