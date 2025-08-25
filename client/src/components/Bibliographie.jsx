import React from 'react';
import './Bibliographie.css';


const Bibliographie = () => {
    return (
        <section className="bibliographie-section">
            <h2 className="bibliographie-title">Bibliographie</h2>

            {/* Projet 1 */}
            <div className="project-card">
                <h3 className="project-title">Agenda Numérique Personnel</h3>
                <p className="project-description">
                    Application mobile multiplateforme conçue pour aider les utilisateurs à organiser leurs journées,
                    programmer des rappels, synchroniser leurs calendriers (Google, Apple, Outlook), et gérer des tâches
                    de manière intuitive. Fonctionnalités clés : ajout vocal, notifications push, système de tags et dark mode.
                </p>
                <p className="project-tech">Technologies : Ionic Vue / React – Node.js – Firebase (Firestore)</p>
                <a
                    href="https://github.com/votre-utilisateur/agenda-numerique"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                >
                    Voir sur GitHub
                </a>
            </div>

            {/* Projet 2 */}
            <div className="project-card">
                <h3 className="project-title">Gestionnaire de Planning d’Équipe</h3>
                <p className="project-description">
                    Application web/mobile permettant aux équipes de mieux s’organiser grâce à un tableau Kanban intégré,
                    la gestion des horaires, des présences et l’attribution de tâches avec rôles. Intégration du temps réel
                    avec Socket.io et authentification sécurisée.
                </p>
                <p className="project-tech">Technologies : React – Node.js – MongoDB – Socket.io</p>
                <a
                    href="https://github.com/votre-utilisateur/planning-equipe"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                >
                    Voir sur GitHub
                </a>
            </div>

            {/* Projet 3 */}
            <div className="project-card">
                <h3 className="project-title">Carnet de Santé Numérique</h3>
                <p className="project-description">
                    Application mobile permettant de centraliser les données médicales personnelles : ordonnances,
                    vaccins, suivis, alertes médicaments. Avec synchronisation multi-appareils et options de partage sécurisé
                    avec un professionnel de santé.
                </p>
                <p className="project-tech">Technologies : Kotlin (Android) – SwiftUI (iOS) – Firebase</p>
                <a
                    href="https://github.com/votre-utilisateur/carnet-sante"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                >
                    Voir sur GitHub
                </a>
            </div>

            {/* Projet 4 */}
            <div className="project-card">
                <h3 className="project-title">Plateforme de Gestion de Budget Familial</h3>
                <p className="project-description">
                    Une application intuitive pour suivre les dépenses, définir des objectifs d’épargne,
                    répartir les budgets par membre du foyer, et recevoir des alertes en cas de dépassement.
                    Elle inclut aussi des graphiques dynamiques.
                </p>
                <p className="project-tech">Technologies : Ionic Vue – Node.js – MongoDB ou Firebase</p>
                <a
                    href="https://github.com/votre-utilisateur/budget-familial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                >
                    Voir sur GitHub
                </a>
            </div>

            {/* Projet 5 */}
            <div className="project-card">
                <h3 className="project-title">Application de Découverte de Randonnées</h3>
                <p className="project-description">
                    Application mobile qui propose des parcours de randonnée géolocalisés avec notes, photos,
                    difficulté et durée. Possibilité de créer ses propres itinéraires, consulter des cartes
                    interactives et filtrer les activités selon ses préférences.
                </p>
                <p className="project-tech">Technologies : SwiftUI – Kotlin – Firebase – API de cartographie</p>
                <a
                    href="https://github.com/votre-utilisateur/randonnees-decouverte"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                >
                    Voir sur GitHub
                </a>
            </div>

        </section>
    );
};

export default Bibliographie;
