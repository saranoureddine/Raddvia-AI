function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="logo">
          <svg width="32" height="24" viewBox="0 0 32 24" aria-hidden="true">
            <rect width="32" height="24" rx="4" fill="#0b2461" />
            <path d="M3 5l13 9 13-9" fill="none" stroke="#fff" strokeWidth="2.5" />
          </svg>
          Raddvia AI
        </a>

        <nav>
          <a href="#home" className="active">Home</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#get-started" className="btn btn-primary">Get Started →</a>
      </div>
    </header>
  );
}

export default Navbar;
