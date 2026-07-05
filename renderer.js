// renderer.js

document.addEventListener("DOMContentLoaded", () => {
  if (typeof portfolioData === "undefined") {
    console.error("portfolioData is not defined. Make sure portfolio-data.js is loaded before renderer.js");
    return;
  }

  renderHero(portfolioData.personalInfo, portfolioData.socialLinks);
  renderAbout(portfolioData.aboutMe, portfolioData.personalInfo);
  renderSkills(portfolioData.skills);
  renderProjects(portfolioData.projects);
  renderExperience(portfolioData.experience);
  renderEducationAndCertifications(portfolioData.education, portfolioData.certifications);
  renderTags(portfolioData.technologies, portfolioData.interests, portfolioData.languages);
  renderContactAndSocials(portfolioData.personalInfo, portfolioData.socialLinks);
  updateDynamicHeadings(portfolioData.personalInfo);
});

// Helper function to escape HTML characters to prevent rendering bugs with "<placeholder>" strings
function escapeHTML(str) {
  if (str === null || str === undefined) return "";
  const s = String(str);
  return s.replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#039;");
}

// Update page title and header logo dynamically
function updateDynamicHeadings(info) {
  if (!info) return;
  document.title = `${escapeHTML(info.name) || 'Cracked'} | Portfolio`;
  const logoTextNode = document.querySelector(".logo-text");
  if (logoTextNode) {
    logoTextNode.textContent = info.alias || info.name || "Portfolio";
  }
  
  // Set resume href if element exists
  const resumeBtn = document.querySelector(".btn-resume");
  if (resumeBtn && info.resumeUrl) {
    resumeBtn.setAttribute("href", info.resumeUrl);
  }
}

// 1. Render Hero Section
function renderHero(info, socials) {
  if (!info) return;
  
  const heroSection = document.getElementById("hero-container");
  if (!heroSection) return;

  const email = info.email || "";
  const location = info.location || "";
  const phone = info.phone || "";
  
  let metaHtml = "";
  if (location) {
    metaHtml += `
      <div class="meta-item">
        <i class="fas fa-map-marker-alt"></i>
        <span>${escapeHTML(location)}</span>
      </div>
    `;
  }
  if (email) {
    metaHtml += `
      <div class="meta-item">
        <i class="fas fa-envelope"></i>
        <span>${escapeHTML(email)}</span>
      </div>
    `;
  }
  if (phone) {
    metaHtml += `
      <div class="meta-item">
        <i class="fas fa-phone-alt"></i>
        <span>${escapeHTML(phone)}</span>
      </div>
    `;
  }

  heroSection.innerHTML = `
    <div class="hero-content">
      ${info.alias ? `<div class="badge-alias">${escapeHTML(info.alias)}</div>` : ""}
      <h1 class="hero-title">Hi, I'm <span>${escapeHTML(info.name) || 'Developer'}</span></h1>
      <p class="hero-subtitle">${escapeHTML(info.title) || ''}</p>
      <div class="hero-meta">
        ${metaHtml}
      </div>
    </div>
    <div class="hero-visual">
      <div class="avatar-wrapper" style="background: ${info.avatarColor || 'var(--accent-gradient)'}">
        <div class="avatar-inner">
          <i class="fas fa-terminal"></i>
          <span class="avatar-tag">${escapeHTML(info.alias) || 'DEV'}</span>
        </div>
      </div>
    </div>
  `;
}

// 2. Render About Section
function renderAbout(about, info) {
  if (!about) return;
  
  const aboutContainer = document.getElementById("about-container");
  if (!aboutContainer) return;

  aboutContainer.innerHTML = `
    <div class="about-grid">
      <div class="about-text">
        <p>${escapeHTML(about.description) || ""}</p>
      </div>
      <div class="about-sidebar">
        <div class="card stat-box">
          <div class="stat-icon">
            <i class="fas fa-map-marked-alt"></i>
          </div>
          <div class="stat-info">
            <h4>Location</h4>
            <p>${escapeHTML(info.location) || "N/A"}</p>
          </div>
        </div>
        <div class="card stat-box">
          <div class="stat-icon">
            <i class="fas fa-paper-plane"></i>
          </div>
          <div class="stat-info">
            <h4>Email</h4>
            <p>${escapeHTML(info.email) || "N/A"}</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

// 3. Render Skills Section
function renderSkills(skills) {
  if (!skills) return;

  const skillsContainer = document.getElementById("skills-container");
  if (!skillsContainer) return;

  let skillsHtml = "";
  
  // Custom fontawesome map in case icons aren't fully configured
  const categoryIconMap = {
    "Languages": "fas fa-code",
    "Backend": "fas fa-server",
    "Cloud": "fas fa-cloud",
    "Cloud & AWS": "fab fa-aws",
    "Database": "fas fa-database",
    "Game Development": "fas fa-gamepad",
    "Tools": "fas fa-tools"
  };

  for (const [category, skillList] of Object.entries(skills)) {
    const iconClass = categoryIconMap[category] || "fas fa-check-circle";
    
    let badgesHtml = skillList.map(skill => {
      const skillName = typeof skill === "object" ? skill.name : skill;
      const skillIcon = typeof skill === "object" && skill.icon ? skill.icon : "fas fa-circle-notch";
      return `
        <div class="skill-badge">
          <i class="${skillIcon}"></i>
          <span>${escapeHTML(skillName)}</span>
        </div>
      `;
    }).join("");

    skillsHtml += `
      <div class="skill-category">
        <h3><i class="${iconClass}"></i> ${escapeHTML(category)}</h3>
        <div class="skill-tags">
          ${badgesHtml}
        </div>
      </div>
    `;
  }

  skillsContainer.innerHTML = skillsHtml;
}

// 4. Render Projects Section
function renderProjects(projects) {
  if (!projects || !Array.isArray(projects)) return;

  const projectsContainer = document.getElementById("projects-container");
  if (!projectsContainer) return;

  let projectsHtml = "";

  projects.forEach(project => {
    let techTagsHtml = (project.techStack || []).map(tech => `
      <span class="tech-tag">${escapeHTML(tech)}</span>
    `).join("");

    projectsHtml += `
      <div class="card project-card">
        <div>
          <div class="project-header">
            <div class="project-icon">
              <i class="fas fa-folder-open"></i>
            </div>
            <div class="project-links">
              <a href="#" class="project-github"><i class="fab fa-github"></i></a>
            </div>
          </div>
          <h3 class="project-title">${escapeHTML(project.title) || "Untitled Project"}</h3>
          <p class="project-description">${escapeHTML(project.description) || ""}</p>
        </div>
        <div class="project-tech">
          ${techTagsHtml}
        </div>
      </div>
    `;
  });

  projectsContainer.innerHTML = projectsHtml;
}

// 5. Render Experience Section
function renderExperience(experience) {
  if (!experience || !Array.isArray(experience)) return;

  const experienceContainer = document.getElementById("experience-container");
  if (!experienceContainer) return;

  let experienceHtml = "";

  experience.forEach(exp => {
    let respHtml = (exp.responsibilities || []).map(resp => `
      <li>${escapeHTML(resp)}</li>
    `).join("");

    experienceHtml += `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <div class="timeline-header">
            <div>
              <h3 class="timeline-role">${escapeHTML(exp.role) || ""}</h3>
              <div class="timeline-company">${escapeHTML(exp.company) || ""}</div>
            </div>
            <div class="timeline-duration">${escapeHTML(exp.duration) || ""}</div>
          </div>
          <ul class="timeline-responsibilities">
            ${respHtml}
          </ul>
        </div>
      </div>
    `;
  });

  experienceContainer.innerHTML = `
    <div class="timeline">
      ${experienceHtml}
    </div>
  `;
}

// 6. Render Education & Certifications
function renderEducationAndCertifications(education, certifications) {
  const eduContainer = document.getElementById("education-container");
  const certsContainer = document.getElementById("certs-container");

  if (eduContainer && education && Array.isArray(education)) {
    let eduHtml = education.map(edu => `
      <div class="edu-item">
        <h3 class="edu-degree">${escapeHTML(edu.degree) || ""}</h3>
        <div class="edu-institution">${escapeHTML(edu.institution) || ""}</div>
        <div class="edu-duration">${escapeHTML(edu.duration) || ""}</div>
      </div>
    `).join("");
    eduContainer.innerHTML = eduHtml;
  }

  if (certsContainer && certifications && Array.isArray(certifications)) {
    let certsHtml = certifications.map(cert => `
      <div class="cert-item">
        <i class="fas fa-award"></i>
        <div class="cert-name">${escapeHTML(cert)}</div>
      </div>
    `).join("");
    certsContainer.innerHTML = certsHtml;
  }
}

// 7. Render Inline Tags (Technologies, Interests, Languages)
function renderTags(technologies, interests, languages) {
  const techContainer = document.getElementById("tech-tags-container");
  const interestContainer = document.getElementById("interest-tags-container");
  const langContainer = document.getElementById("lang-tags-container");

  if (techContainer && technologies && Array.isArray(technologies)) {
    techContainer.innerHTML = technologies.map(tech => `
      <span class="tag-bubble">${escapeHTML(tech)}</span>
    `).join("");
  }

  if (interestContainer && interests && Array.isArray(interests)) {
    interestContainer.innerHTML = interests.map(interest => `
      <span class="tag-bubble">${escapeHTML(interest)}</span>
    `).join("");
  }

  if (langContainer && languages && Array.isArray(languages)) {
    langContainer.innerHTML = languages.map(lang => `
      <span class="tag-bubble">${escapeHTML(lang)}</span>
    `).join("");
  }
}

// 8. Render Contact Info and Social Icons in the Footer
function renderContactAndSocials(info, socials) {
  const contactContainer = document.getElementById("contact-section-inner");
  if (!contactContainer || !info) return;

  let contactHtml = "";
  if (info.email) {
    contactHtml += `
      <a href="mailto:${escapeHTML(info.email)}" class="contact-link-card">
        <i class="fas fa-envelope-open-text"></i>
        <span>${escapeHTML(info.email)}</span>
      </a>
    `;
  }
  if (info.phone) {
    contactHtml += `
      <a href="tel:${escapeHTML(info.phone)}" class="contact-link-card">
        <i class="fas fa-phone-alt"></i>
        <span>${escapeHTML(info.phone)}</span>
      </a>
    `;
  }

  // Create Social circles
  let socialsHtml = "";
  if (socials) {
    if (socials.github) {
      socialsHtml += `<a href="${escapeHTML(socials.github)}" target="_blank" class="social-circle-btn"><i class="fab fa-github"></i></a>`;
    }
    if (socials.linkedin) {
      socialsHtml += `<a href="${escapeHTML(socials.linkedin)}" target="_blank" class="social-circle-btn"><i class="fab fa-linkedin-in"></i></a>`;
    }
    if (socials.youtube) {
      socialsHtml += `<a href="${escapeHTML(socials.youtube)}" target="_blank" class="social-circle-btn"><i class="fab fa-youtube"></i></a>`;
    }
    if (socials.twitter || socials.x) {
      socialsHtml += `<a href="${escapeHTML(socials.twitter || socials.x)}" target="_blank" class="social-circle-btn"><i class="fab fa-twitter"></i></a>`;
    }
    if (socials.instagram) {
      socialsHtml += `<a href="${escapeHTML(socials.instagram)}" target="_blank" class="social-circle-btn"><i class="fab fa-instagram"></i></a>`;
    }
    if (socials.discord) {
      socialsHtml += `<a href="https://discord.com" title="Discord: ${escapeHTML(socials.discord)}" target="_blank" class="social-circle-btn"><i class="fab fa-discord"></i></a>`;
    }
  }

  contactContainer.innerHTML = `
    <h2 class="contact-title">Let's build something <span>incredible</span>.</h2>
    <p class="contact-text">Get in touch for collaborations, questions, or just to say hello.</p>
    
    <div class="contact-methods">
      ${contactHtml}
    </div>
    
    <div class="socials-wrapper">
      ${socialsHtml}
    </div>
  `;
}
