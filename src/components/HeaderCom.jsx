import simplonLogo from '../assets/images/simplon_logo.png';
// import React from 'react';

function HeaderCom(){
    return(
        <>
            
    <nav className="navbar navbar-expand-lg">
  <div className="container">
    <a className="navbar-brand" href="#"><img src={simplonLogo} className="brand-logo" alt="" />Simplon Blog</a>
  </div>
</nav>
        </>
    )
}

export default HeaderCom
