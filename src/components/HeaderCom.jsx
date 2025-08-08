import simplonLogo from '../assets/images/simplon_logo.png';
// import React from 'react';

function HeaderCom(){
    return(
        <>
            
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container">
    <a className="navbar-brand" href="#"><img src={simplonLogo} className="brand-logo" alt="" /></a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link" aria-current="page" href="#service-section">accueil</a>
        </li>

        <li className="nav-item">
          <a className="nav-link" aria-current="page" href="#pricing-section">blog</a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="#form-section">contact us</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
<section className="hero-section">
    <div className="container">
        <div className="page-title">POSTES</div>
    </div>
</section>
        </>
    )
}

export default HeaderCom
