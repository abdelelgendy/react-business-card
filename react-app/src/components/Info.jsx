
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
                <span className="btn-logo"><img className="btn-img" src="email.png" alt="" width="10px" />Email</span>
            </button>
            <button className="btns" >
                <span className="btn-logo"><img className="btn-img" src="LinkedIn.png" alt="" width="10px"/>LinkedIn</span>
            </button>
        </div>

        </main>

    )
};
export default Info;