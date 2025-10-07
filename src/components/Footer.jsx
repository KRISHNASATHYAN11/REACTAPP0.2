import React from 'react'

const Footer = () => {
  return (
    <div>
        <div className="container">
            <hr /><br />
            <div className="row">
                <div className="col-lg-3 col-md-4 col-sm-6">
                    <ul>
                        <li>QUICK START</li>
                        <li>INSTALLATION</li>
                        <li>DESCRIBING THE UI</li>
                        </ul>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6">
                    <ul>
                        <li>REACT API</li>
                        <li>REACT DOM API</li>
                    </ul>

                </div>
                <div className="col-lg-3 col-md-4 col-sm-6">
                    <ul>
                        <li>CODE OF CONDUCT</li>
                        <li>MEET THE TEAM</li>
                        <li>DOCS CONTRIBUTORS</li>
                    </ul>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6">
                    <ul>
                        <li>BLOGS</li>
                        <li>REACT NATIVES</li>
                        <li>PRIVACY</li>
                        <li>TERMS</li>
                    </ul>
                </div>
            </div>
            <hr />
            <p style={{textAlign:'center'}}>Copyright &copy; Meta Platform, Inc <br />uwu ?</p>
            <div >
          <a  href="#">
            <i class="fa fa-arrow-up"></i>
            <span style={{fontSize:'30px',float:'right'}} >↑</span>
          </a>
        </div>
        </div>
    </div>
  )
}

export default Footer