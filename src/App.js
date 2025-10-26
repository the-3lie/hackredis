import logo from './assets/redis_logo_2025.jpg';
import landing from './assets/landing_page.jpg';
import landing2 from './assets/landing_page2.jpg';
import landing3 from './assets/landing_page3.jpg';
import landing4 from './assets/landing_page4.jpg';
// import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import './assets/css/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';

function App() {
  document.title = "Landing Page Hacka Redis"; 
  return (
    <div className="App container-fluid">
      <nav class="container-fluid navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div class="container">
            <button class="navbar-brand fw-bold">
                <i class="bi bi-code-slash me-2"></i>HackaRedis 2025
            </button>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item">
                        <a class="nav-link" href="#about">À propos</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#themes">Thèmes</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#schedule">Programme</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#prizes">Prix</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#faq">FAQ</a>
                    </li>
                    <li class="nav-item">
                        <a class="btn btn-primary ms-2" href="#register">S'inscrire</a>
                    </li>
                </ul>
            </div>
        </div>
      </nav>

    <section class="bg-dark text-light p-0 m-0">
        <div class="container py-5">
            <div class="row align-items-center">
                <div class="col-lg-6">
                    <h1 class="display-4 fw-bold mb-4">HackaRedis 2025<br/><span class="text-primary">Hackaton Créatif</span></h1>
                    <p class="lead mb-4">Rejoignez-nous pour 48h de programmation intensive, d'innovation et de collaboration. Créez l'avenir avec nous !</p>
                    <div class="d-flex flex-wrap gap-3 mb-4">
                        <span class="badge bg-primary fs-6 p-2"><i class="bi bi-calendar-event me-1"></i>15-17 Décembre 2023</span>
                        <span class="badge bg-success fs-6 p-2"><i class="bi bi-geo-alt me-1"></i>Paris, France</span>
                        <span class="badge bg-info fs-6 p-2"><i class="bi bi-people me-1"></i>Équipes de 2-4</span>
                    </div>
                    <div class="d-flex flex-wrap gap-3">
                        <a href="#register" class="btn btn-primary btn-lg px-4 py-2">S'inscrire maintenant</a>
                        <a href="#about" class="btn btn-outline-light btn-lg px-4 py-2">En savoir plus</a>
                    </div>
                </div>
                <div class="col-lg-6 text-center mt-5 mt-lg-0">
                    <div class="bg-primary rounded p-4 d-inline-block">
                        <h3 class="text-white mb-3">Compte à rebours</h3>
                        <div class="d-flex justify-content-center gap-3">
                            <div class="text-center">
                                <div class="bg-white text-dark rounded p-2 fs-2 fw-bold">15</div>
                                <small class="text-white">Jours</small>
                            </div>
                            <div class="text-center">
                                <div class="bg-white text-dark rounded p-2 fs-2 fw-bold">08</div>
                                <small class="text-white">Heures</small>
                            </div>
                            <div class="text-center">
                                <div class="bg-white text-dark rounded p-2 fs-2 fw-bold">42</div>
                                <small class="text-white">Minutes</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <section id="about" class="py-5 bg-light">
        <div class="container py-5">
            <div class="row">
                <div class="col-lg-6 mb-5 mb-lg-0">
                    <h2 class="display-5 fw-bold mb-4">Qu'est-ce que <span class="text-primary">CodeFest</span> ?</h2>
                    <p class="fs-5 mb-4">CodeFest est un hackathon de 48 heures où développeurs, designers et innovateurs se réunissent pour créer des solutions innovantes aux défis contemporains.</p>
                    <p class="mb-4">Notre mission est de favoriser la créativité, la collaboration et l'apprentissage par la pratique. Que vous soyez débutant ou expert, CodeFest est l'occasion parfaite pour développer vos compétences et réseauter.</p>
                    <div class="row text-center mt-4">
                        <div class="col-md-4 mb-3">
                            <div class="border rounded p-3 bg-white">
                                <i class="bi bi-people-fill display-6 text-primary"></i>
                                <h5 class="mt-2">300+ Participants</h5>
                            </div>
                        </div>
                        <div class="col-md-4 mb-3">
                            <div class="border rounded p-3 bg-white">
                                <i class="bi bi-trophy display-6 text-primary"></i>
                                <h5 class="mt-2">15 000€ de Prix</h5>
                            </div>
                        </div>
                        <div class="col-md-4 mb-3">
                            <div class="border rounded p-3 bg-white">
                                <i class="bi bi-clock-history display-6 text-primary"></i>
                                <h5 class="mt-2">48h Non-Stop</h5>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-lg-6">
                    <div class="bg-white border rounded p-4">
                        <h3 class="mb-4">Pourquoi participer ?</h3>
                        <div class="d-flex mb-3">
                            <div class="flex-shrink-0">
                                <i class="bi bi-lightbulb text-primary fs-4"></i>
                            </div>
                            <div class="flex-grow-1 ms-3">
                                <h5>Innovation et Créativité</h5>
                                <p>Libérez votre créativité et développez des solutions innovantes à des problèmes réels.</p>
                            </div>
                        </div>
                        <div class="d-flex mb-3">
                            <div class="flex-shrink-0">
                                <i class="bi bi-network text-primary fs-4"></i>
                            </div>
                            <div class="flex-grow-1 ms-3">
                                <h5>Réseautage</h5>
                                <p>Rencontrez des professionnels, des recruteurs et d'autres passionnés de technologie.</p>
                            </div>
                        </div>
                        <div class="d-flex mb-3">
                            <div class="flex-shrink-0">
                                <i class="bi bi-graph-up text-primary fs-4"></i>
                            </div>
                            <div class="flex-grow-1 ms-3">
                                <h5>Développement de Compétences</h5>
                                <p>Améliorez vos compétences techniques et soft skills dans un environnement stimulant.</p>
                            </div>
                        </div>
                        <div class="d-flex">
                            <div class="flex-shrink-0">
                                <i class="bi bi-award text-primary fs-4"></i>
                            </div>
                            <div class="flex-grow-1 ms-3">
                                <h5>Reconnaissance</h5>
                                <p>Gagnez des prix, obtenez une visibilité et peut-être même un financement pour votre projet.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="themes" class="py-5">
        <div class="container py-5">
            <h2 class="display-5 fw-bold text-center mb-5">Thèmes du Hackaton</h2>
            <div class="row g-4">
                <div class="col-md-6 col-lg-4">
                    <div class="card h-100 border-0 shadow-sm">
                        <div class="card-body text-center p-4">
                            <div class="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3">
                                <i class="bi bi-globe text-primary fs-2"></i>
                            </div>
                            <h4 class="card-title">Développement Durable</h4>
                            <p class="card-text">Créez des solutions technologiques pour relever les défis environnementaux et promouvoir un avenir durable.</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-6 col-lg-4">
                    <div class="card h-100 border-0 shadow-sm">
                        <div class="card-body text-center p-4">
                            <div class="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3">
                                <i class="bi bi-heart-pulse text-success fs-2"></i>
                            </div>
                            <h4 class="card-title">Santé & Bien-être</h4>
                            <p class="card-text">Innovations dans les soins de santé, le bien-être mental et l'accessibilité médicale pour tous.</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-6 col-lg-4">
                    <div class="card h-100 border-0 shadow-sm">
                        <div class="card-body text-center p-4">
                            <div class="bg-info bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3">
                                <i class="bi bi-shield-check text-info fs-2"></i>
                            </div>
                            <h4 class="card-title">Sécurité & Vie Privée</h4>
                            <p class="card-text">Développez des solutions pour protéger les données et la vie privée dans un monde numérique.</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-6 col-lg-4">
                    <div class="card h-100 border-0 shadow-sm">
                        <div class="card-body text-center p-4">
                            <div class="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3">
                                <i class="bi bi-robot text-warning fs-2"></i>
                            </div>
                            <h4 class="card-title">IA & Machine Learning</h4>
                            <p class="card-text">Exploitez l'intelligence artificielle pour résoudre des problèmes complexes et automatiser des processus.</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-6 col-lg-4">
                    <div class="card h-100 border-0 shadow-sm">
                        <div class="card-body text-center p-4">
                            <div class="bg-danger bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3">
                                <i class="bi bi-cash-coin text-danger fs-2"></i>
                            </div>
                            <h4 class="card-title">FinTech & Inclusion</h4>
                            <p class="card-text">Solutions financières innovantes pour améliorer l'accès aux services bancaires et financiers.</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-6 col-lg-4">
                    <div class="card h-100 border-0 shadow-sm">
                        <div class="card-body text-center p-4">
                            <div class="bg-secondary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3">
                                <i class="bi bi-house text-secondary fs-2"></i>
                            </div>
                            <h4 class="card-title">Villes Intelligentes</h4>
                            <p class="card-text">Technologies pour des villes plus efficaces, durables et agréables à vivre.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="schedule" class="py-5 bg-light">
        <div class="container py-5">
            <h2 class="display-5 fw-bold text-center mb-5">Programme de l'Événement</h2>
            <div class="row justify-content-center">
                <div class="col-lg-10">
                    <ul class="list-group">
                        <li class="list-group-item d-flex justify-content-between align-items-center p-4">
                            <div>
                                <h5 class="mb-1">Jour 1 - Vendredi 15 Décembre</h5>
                                <p class="mb-1">Cérémonie d'ouverture, formation des équipes et début du hackathon</p>
                            </div>
                            <span class="badge bg-primary rounded-pill">09:00 - 18:00</span>
                        </li>
                        <li class="list-group-item d-flex justify-content-between align-items-center p-4">
                            <div>
                                <h5 class="mb-1">Soirée Networking</h5>
                                <p class="mb-1">Rencontres informelles avec mentors et participants</p>
                            </div>
                            <span class="badge bg-primary rounded-pill">18:00 - 20:00</span>
                        </li>
                        <li class="list-group-item d-flex justify-content-between align-items-center p-4">
                            <div>
                                <h5 class="mb-1">Jour 2 - Samedi 16 Décembre</h5>
                                <p class="mb-1">Développement intensif, sessions de mentorat et ateliers techniques</p>
                            </div>
                            <span class="badge bg-primary rounded-pill">08:00 - 22:00</span>
                        </li>
                        <li class="list-group-item d-flex justify-content-between align-items-center p-4">
                            <div>
                                <h5 class="mb-1">Nuit de Codage</h5>
                                <p class="mb-1">Session de codage nocturne avec snacks et boissons énergisantes</p>
                            </div>
                            <span class="badge bg-primary rounded-pill">22:00 - 08:00</span>
                        </li>
                        <li class="list-group-item d-flex justify-content-between align-items-center p-4">
                            <div>
                                <h5 class="mb-1">Jour 3 - Dimanche 17 Décembre</h5>
                                <p class="mb-1">Finalisation des projets, préparations des présentations</p>
                            </div>
                            <span class="badge bg-primary rounded-pill">08:00 - 14:00</span>
                        </li>
                        <li class="list-group-item d-flex justify-content-between align-items-center p-4">
                            <div>
                                <h5 class="mb-1">Présentations & Délibérations</h5>
                                <p class="mb-1">Présentation des projets devant le jury et délibérations</p>
                            </div>
                            <span class="badge bg-primary rounded-pill">14:00 - 17:00</span>
                        </li>
                        <li class="list-group-item d-flex justify-content-between align-items-center p-4">
                            <div>
                                <h5 class="mb-1">Cérémonie de Clôture</h5>
                                <p class="mb-1">Annonce des gagnants et remise des prix</p>
                            </div>
                            <span class="badge bg-primary rounded-pill">17:00 - 18:00</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>

    <section id="prizes" class="py-5">
        <div class="container py-5">
            <h2 class="display-5 fw-bold text-center mb-5">Prix à Gagner</h2>
            <div class="row g-4">
                <div class="col-md-4">
                    <div class="card border-0 shadow text-center h-100">
                        <div class="card-header bg-warning text-dark py-4">
                            <h3 class="my-0">2ème Prix</h3>
                        </div>
                        <div class="card-body p-4">
                            <div class="display-6 fw-bold text-warning mb-3">3 000€</div>
                            <ul class="list-unstyled mb-4">
                                <li class="mb-2"><i class="bi bi-check-lg text-success me-2"></i>Mentorat personnalisé</li>
                                <li class="mb-2"><i class="bi bi-check-lg text-success me-2"></i>Abonnements logiciels</li>
                                <li class="mb-2"><i class="bi bi-check-lg text-success me-2"></i>Goodies exclusifs</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card border-0 shadow-lg text-center h-100">
                        <div class="card-header bg-primary text-white py-4 position-relative">
                            <span class="position-absolute top-0 start-50 translate-middle badge rounded-pill bg-danger">Grand Prix</span>
                            <h3 class="my-0">1er Prix</h3>
                        </div>
                        <div class="card-body p-4">
                            <div class="display-5 fw-bold text-primary mb-3">7 000€</div>
                            <ul class="list-unstyled mb-4">
                                <li class="mb-2"><i class="bi bi-check-lg text-success me-2"></i>Incubation de projet</li>
                                <li class="mb-2"><i class="bi bi-check-lg text-success me-2"></i>Rencontre avec investisseurs</li>
                                <li class="mb-2"><i class="bi bi-check-lg text-success me-2"></i>Équipement high-tech</li>
                                <li class="mb-2"><i class="bi bi-check-lg text-success me-2"></i>Abonnements premium</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card border-0 shadow text-center h-100">
                        <div class="card-header bg-info text-dark py-4">
                            <h3 class="my-0">3ème Prix</h3>
                        </div>
                        <div class="card-body p-4">
                            <div class="display-6 fw-bold text-info mb-3">1 500€</div>
                            <ul class="list-unstyled mb-4">
                                <li class="mb-2"><i class="bi bi-check-lg text-success me-2"></i>Formations en ligne</li>
                                <li class="mb-2"><i class="bi bi-check-lg text-success me-2"></i>Licences logicielles</li>
                                <li class="mb-2"><i class="bi bi-check-lg text-success me-2"></i>Goodies CodeFest</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div class="text-center mt-5">
                <p class="fs-5">Plusieurs <strong>prix spéciaux</strong> seront également décernés :</p>
                <div class="d-flex flex-wrap justify-content-center gap-3 mt-3">
                    <span class="badge bg-secondary fs-6 p-3">Meilleure Innovation Technologique</span>
                    <span class="badge bg-secondary fs-6 p-3">Meilleur Design UX/UI</span>
                    <span class="badge bg-secondary fs-6 p-3">Impact Social le plus Fort</span>
                    <span class="badge bg-secondary fs-6 p-3">Meilleure Première Participation</span>
                </div>
            </div>
        </div>
    </section>

    <section id="faq" class="py-5 bg-light">
        <div class="container py-5">
            <h2 class="display-5 fw-bold text-center mb-5">Questions Fréquentes</h2>
            <div class="row justify-content-center">
                <div class="col-lg-9">
                    <div class="accordion" id="faqAccordion">
                        <div class="accordion-item">
                            <h2 class="accordion-header">
                                <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
                                    Qui peut participer à CodeFest ?
                                </button>
                            </h2>
                            <div id="faq1" class="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
                                <div class="accordion-body">
                                    CodeFest est ouvert à tous les passionnés de technologie : développeurs, designers, entrepreneurs, étudiants et professionnels. Les équipes doivent être composées de 2 à 4 membres. Aucune limite d'âge ni de niveau d'expérience n'est imposée.
                                </div>
                            </div>
                        </div>
                        <div class="accordion-item">
                            <h2 class="accordion-header">
                                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
                                    Dois-je avoir une équipe pour participer ?
                                </button>
                            </h2>
                            <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                <div class="accordion-body">
                                    Non, vous pouvez vous inscrire en tant qu'individu. Nous organiserons des sessions de formation d'équipes au début de l'événement pour aider les participants individuels à trouver des coéquipiers partageant les mêmes intérêts et compétences.
                                </div>
                            </div>
                        </div>
                        <div class="accordion-item">
                            <h2 class="accordion-header">
                                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">
                                    Quel est le coût de participation ?
                                </button>
                            </h2>
                            <div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                <div class="accordion-body">
                                    La participation à CodeFest est entièrement gratuite. Nous fournissons également les repas, les collations et les boissons pendant toute la durée de l'événement.
                                </div>
                            </div>
                        </div>
                        <div class="accordion-item">
                            <h2 class="accordion-header">
                                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq4">
                                    Que dois-je apporter ?
                                </button>
                            </h2>
                            <div id="faq4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                <div class="accordion-body">
                                    Apportez votre ordinateur portable, son chargeur, et toute autre matériel dont vous pourriez avoir besoin. Nous vous recommandons également d'apporter des écouteurs, une bouteille d'eau réutilisable et un coussin si vous prévoyez de dormir sur place.
                                </div>
                            </div>
                        </div>
                        <div class="accordion-item">
                            <h2 class="accordion-header">
                                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq5">
                                    Puis-je commencer à travailler sur mon projet avant l'événement ?
                                </button>
                            </h2>
                            <div id="faq5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                <div class="accordion-body">
                                    Non, tous les projets doivent être initiés pendant l'événement. Vous pouvez cependant réfléchir à des idées à l'avance et faire des recherches sur les technologies que vous souhaitez utiliser.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="register" class="py-5 bg-primary text-white">
        <div class="container py-5">
            <div class="row justify-content-center">
                <div class="col-lg-8 text-center">
                    <h2 class="display-5 fw-bold mb-4">Prêt à relever le défi ?</h2>
                    <p class="fs-5 mb-5">Rejoignez des centaines de passionnés de technologie pour un week-end inoubliable d'innovation et de création.</p>
                    <div class="d-flex flex-column flex-md-row justify-content-center gap-3">
                        <a  class="btn btn-light btn-lg px-4 py-2 fs-5">S'inscrire Maintenant</a>
                        <a  class="btn btn-outline-light btn-lg px-4 py-2 fs-5">Devenir Partenaire</a>
                    </div>
                    <p class="mt-4">Les inscriptions ferment le 10 Décembre 2023</p>
                </div>
            </div>
        </div>
    </section>

    <footer class="bg-dark text-white py-4">
        <div class="container">
            <div class="row align-items-center">
                <div class="col-md-6">
                    <p class="mb-0">&copy; 2025 HackaRedis. Tous droits réservés.</p>
                </div>
                <div class="col-md-6 text-md-end">
                    <a  class="text-white me-3"><i class="bi bi-twitter fs-5"></i></a>
                    <a  class="text-white me-3"><i class="bi bi-facebook fs-5"></i></a>
                    <a  class="text-white me-3"><i class="bi bi-linkedin fs-5"></i></a>
                    <a  class="text-white"><i class="bi bi-instagram fs-5"></i></a>
                </div>
            </div>
        </div>
    </footer>
    </div>
  );
}

export default App;
