import React from 'react';
import { externalLinkIcon, githubIcon, figmaIcon } from '../data/icons';
import { projectsList } from '../data/portfolioData';

export default function Projects({ onOpenModal }) {
  return (
    <section id="projects" className="section-wrapper projects-section">
      <div className="container">
        <div className="section-tag">
          <span className="tag-number">03</span>
          <span className="tag-title">Work experience / Projects</span>
          <div className="tag-line"></div>
        </div>

        <div className="section-header-grid">
          <h2 className="section-main-heading">
            Practical work with real outcomes.
          </h2>
          <p className="section-intro-text">
            Full-stack and mobile projects focused on solving real problems with dependable, user-friendly technology.
          </p>
        </div>

        <div className="projects-list">
          {projectsList.map((project) => (
            <article key={project.id} className="project-card">
              <div className={`project-visual ${project.colorTheme}`}>
                <span className="project-visual-index">{project.id}</span>
                <div className={`mockup-wrapper ${project.previewVariant}`}>
                  {project.id === '01' && project.image ? (
                    /* Clean & Creative QuizBehavior Full Dashboard Browser Mockup */
                    <div className="browser-mockup quizbehavior-dashboard-mockup">
                      <div className="mockup-header">
                        <div className="mockup-header-left">
                          <span className="mockup-dot accent"></span>
                          <span className="mockup-dot subtle"></span>
                          <span className="mockup-dot subtle"></span>
                        </div>
                        <div className="mockup-url-pill">
                          <span className="url-lock">🔒</span> quizbehavior.app/teacher/my-quiz
                        </div>
                        <div className="mockup-live-indicator">
                          <span className="live-dot-pulse"></span>
                          <span>Live</span>
                        </div>
                      </div>

                      <div className="mockup-dashboard-viewport">
                        <img
                          src={project.image}
                          alt="QuizBehavior Teacher Dashboard"
                          className="quizbehavior-dashboard-img"
                        />
                        {/* Creative Floating Glassmorphic Badges */}
                        <div className="floating-metric-badge badge-top-right">
                          <span className="badge-tag">EXAM CODE</span>
                          <span className="badge-text">Y3F3RH • Web Security</span>
                        </div>
                        <div className="floating-metric-badge badge-bottom-left">
                          <span className="badge-pulse-indicator"></span>
                          <span className="badge-text">Real-Time Behavior Proctoring</span>
                        </div>
                      </div>
                    </div>
                  ) : project.id === '02' && project.image ? (
                    /* Clean & Creative PointSale Dual Mobile POS Mockup */
                    <div className="browser-mockup pointsale-mockup">
                      <div className="mockup-header pointsale-mockup-header">
                        <div className="mockup-header-left">
                          <span className="mockup-dot accent-cyan"></span>
                          <span className="mockup-dot subtle"></span>
                          <span className="mockup-dot subtle"></span>
                        </div>
                        <div className="mockup-url-pill pointsale-url-pill">
                          <span className="mobile-phone-icon">📱</span> Flutter POS App
                        </div>
                        <div className="mockup-live-indicator pointsale-live-indicator">
                          <span className="live-dot-pulse cyan-pulse"></span>
                          <span>Live Demo</span>
                        </div>
                      </div>

                      <div className="mockup-dashboard-viewport pointsale-viewport">
                        <img
                          src={project.image}
                          alt="PointSale Mobile POS Dashboard and Drawer"
                          className="pointsale-dashboard-img"
                        />
                        {/* Floating Glassmorphic Badges */}
                        <div className="floating-metric-badge badge-top-right">
                          <span className="badge-tag badge-tag-teal">TODAY'S SALES</span>
                          <span className="badge-text">$2,847.50 • 42 Orders</span>
                        </div>
                        <div className="floating-metric-badge badge-bottom-left">
                          <span className="badge-pulse-indicator cyan-glow"></span>
                          <span className="badge-text">Live Stock & Analytics</span>
                        </div>
                      </div>
                    </div>
                  ) : project.id === '03' && project.image ? (
                    /* Clean & Creative CFL Football Portal Poster Browser Mockup */
                    <div className="browser-mockup cfl-dashboard-mockup">
                      <div className="mockup-header cfl-mockup-header">
                        <div className="mockup-header-left">
                          <span className="mockup-dot accent-emerald"></span>
                          <span className="mockup-dot subtle"></span>
                          <span className="mockup-dot subtle"></span>
                        </div>
                        <div className="mockup-url-pill cfl-url-pill">
                          <span className="url-ball">⚽</span> camfootball.app/cfl-league
                        </div>
                        <div className="mockup-live-indicator cfl-live-indicator">
                          <span className="live-dot-pulse emerald-pulse"></span>
                          <span>Season 2026</span>
                        </div>
                      </div>

                      <div className="mockup-dashboard-viewport cfl-viewport">
                        <img
                          src={project.image}
                          alt="CFL Cambodia Football League Web Portal"
                          className="cfl-dashboard-img"
                        />
                      </div>
                    </div>
                  ) : project.id === '04' && project.splashImage && project.landlordImage && project.renterImage ? (
                    /* Clean & Creative StayLo Triple Mobile Showcase Mockup */
                    <div className="browser-mockup staylo-showcase-mockup">
                      <div className="mockup-header staylo-mockup-header">
                        <div className="mockup-header-left">
                          <span className="mockup-dot accent-sky"></span>
                          <span className="mockup-dot subtle"></span>
                          <span className="mockup-dot subtle"></span>
                        </div>
                        <div className="mockup-url-pill staylo-url-pill">
                          <span className="mobile-phone-icon">📱</span> staylo.app/rental-portal
                        </div>
                        <div className="mockup-live-indicator staylo-live-indicator">
                          <span className="live-dot-pulse sky-pulse"></span>
                          <span>Live</span>
                        </div>
                      </div>

                      <div className="mockup-dashboard-viewport staylo-viewport">
                        <div className="staylo-phones-grid">
                          <div className="staylo-phone-frame staylo-phone-side">
                            <img
                              src={project.splashImage}
                              alt="StayLo Splash Screen"
                              className="staylo-screen-img"
                            />
                          </div>
                          <div className="staylo-phone-frame staylo-phone-center">
                            <img
                              src={project.landlordImage}
                              alt="StayLo Landlord Overview Screen"
                              className="staylo-screen-img"
                            />
                          </div>
                          <div className="staylo-phone-frame staylo-phone-side">
                            <img
                              src={project.renterImage}
                              alt="StayLo Renter Home Screen"
                              className="staylo-screen-img"
                            />
                          </div>
                        </div>

                        <div className="floating-metric-badge badge-top-right">
                          <span className="badge-tag badge-tag-sky">STAYLO</span>
                          <span className="badge-text">Role-Based Rental Portal</span>
                        </div>
                        <div className="floating-metric-badge badge-bottom-left">
                          <span className="badge-pulse-indicator sky-glow"></span>
                          <span className="badge-text">KHQR & Receipt Verification</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Default Abstract Mockup */
                    <div className="browser-mockup">
                      <div className="mockup-header">
                        <span className="mockup-dot accent"></span>
                        <span className="mockup-dot subtle"></span>
                        <span className="mockup-dot subtle"></span>
                      </div>
                      <div className="mockup-body">
                        <div className="mockup-sidebar"></div>
                        <div className="mockup-content">
                          <div className={`mockup-bar-accent ${project.accentColor}`}></div>
                          <div className="mockup-bar-dark"></div>
                          <div className="mockup-cards-row">
                            <div className="mockup-card-placeholder"></div>
                            <div className="mockup-card-placeholder"></div>
                            <div className="mockup-card-placeholder"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="project-info">
                <div className="project-category-row">
                  <span className="project-category">{project.category}</span>
                  {project.subtitle && (
                    <span className="project-subtitle-badge">{project.subtitle}</span>
                  )}
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="tech-pills-row">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tech-pill">{tag}</span>
                  ))}
                </div>

                <div className="project-actions-row">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-github-pill"
                      title="View GitHub Repository"
                    >
                      <img src={githubIcon} alt="" width="16" height="16" />
                      <span>View GitHub</span>
                      <span className="github-arrow">↗</span>
                    </a>
                  )}

                  {project.figmaUrl && (
                    <a
                      href={project.figmaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-figma-pill"
                      title="View Figma Design"
                    >
                      <img src={figmaIcon} alt="" width="15" height="15" />
                      <span>View Figma</span>
                      <span className="github-arrow">↗</span>
                    </a>
                  )}

                  <button
                    type="button"
                    className="project-link"
                    onClick={() => onOpenModal && onOpenModal(project)}
                  >
                    <span>Discuss this project</span>
                    <img src={externalLinkIcon} alt="" width="17" height="17" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
