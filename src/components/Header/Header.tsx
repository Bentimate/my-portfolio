import { useState } from 'react';
import './Header.css'
import { useNavigate } from 'react-router-dom';

const Header = () => {
    const [aboutClicked, setAboutClicked] = useState(false);
    const [worksClicked, setWorksClicked] = useState(false);
    const [contactClicked, setContactClicked] = useState(false);

    const navigate = useNavigate();

    function handleAbout() {
        setAboutClicked(true);
        setWorksClicked(false);
        setContactClicked(false);
        navigate('/about');
    }

    function handleWorks() {
        setAboutClicked(false);
        setWorksClicked(true);
        setContactClicked(false);
        navigate('/works');
    }

    function handleContact() {
        setAboutClicked(false);
        setWorksClicked(false);
        setContactClicked(true);
        navigate('/contact');
    }

    function handleTitle() {
        setAboutClicked(false);
        setWorksClicked(false);
        setContactClicked(false);
        navigate('/');
    }

    return (
        <div className='header'>
            <div className="title" onClick={handleTitle}>BENNY ONG</div>
            <div className='nav-menu'>
                <div className={`nav-button ${aboutClicked ? 'clicked' : ''}`}
                     onClick={handleAbout}>
                    <div className='nav-text'>About</div>
                </div>
                <div className={`nav-button ${worksClicked ? 'clicked' : ''}`}
                     onClick={handleWorks}>
                    <div className='nav-text'>Projects</div>
                </div>
                <div className={`nav-button ${contactClicked ? 'clicked' : ''}`}
                     onClick={handleContact}>
                    <div className='nav-text last'>Contact</div>
                </div>
            </div>
        </div>
    );
}
 
export default Header