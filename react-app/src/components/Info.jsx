
const Info = ()=>{
    return(
        <main className="info-section">
        <img className="info-photo" src="./public/abdel-photo.png" width="300px" alt="photo of me" />
        <div className="about-info">        
            <h1>Abdelrahman Elgendy</h1>
            <h2>Frontend Developer</h2>
        </div>

        <div className="info-btns" >
            <button className="btns" >
                <a target="_blank"rel="noopener noreferrer" href="mailto:abdelelgendy9@gmail.com">
                    <span className="btn-logo">
                        <img className="btn-img" 
                        src="email.png" alt="" 
                        width="10px" />Email
                </span>
                </a>
            </button>
            <button id="linkedin-btn" className="btns" >
                <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/abdelrahman-elgendy-cs/">
                    <span  className="btn-logo">
                        <img className="btn-img" 
                        src="LinkedIn.png" 
                        />LinkedIn
                    </span>
                </a>
            </button>
        </div>
        </main>

    )
};
export default Info;