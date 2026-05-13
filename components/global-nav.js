class GlobalNav extends HTMLElement {
  connectedCallback() {
    const btnText = this.getAttribute('button-text') || 'Menu';
    const btnHref = this.getAttribute('button-href') || '#';
    
    // Injecting into Light DOM so global CSS and GSAP can target the elements
    this.innerHTML = `
      <style>
        @media (max-width: 768px) {
          .nav-desc,
          .nav-email { display: none !important; }
        }
      </style>
      <nav class="hero-nav">
        <a href="index.html" class="nav-logo" data-cursor="hover" style="text-decoration: none;">Josh Grieve</a>
        <span class="nav-desc">Senior Product Designer specializing in design systems, strategy, and AI workflows</span>
        <a href="mailto:joshgrieve@gmail.com" class="nav-email" data-cursor="hover" style="text-decoration: none;">joshgrieve@gmail.com</a>
        <a href="${btnHref}" class="nav-menu" data-cursor="hover" style="text-decoration: none;">${btnText}</a>
      </nav>
    `;
  }
}

customElements.define('global-nav', GlobalNav);
