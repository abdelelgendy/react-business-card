import '../css/footer.css'; 


const Footer = () => {
    return(
        <div className='footer-section' >
            <a  href="">
                <img src="instagram.png" 
                alt="" 
                className='footer-icons' />
            </a> 
            <a  rel="noopener noreferrer" target="_blank" href="https://github.com/abdelelgendy">
                <img src="github.png" 
                    alt=""  
                    className='footer-icons'/>
            </a> 
            <a rel="noopener noreferrer" target="_blank"  href="https://www.linkedin.com/in/abdelrahman-elgendy-cs/">
                <img src="linked.png" 
                alt="" 
                className='footer-icons' />
            </a> 
        </div>
    )
};
export default Footer;