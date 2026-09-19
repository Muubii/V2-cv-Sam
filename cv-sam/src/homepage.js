import Navbar from './parts/navbar.js';
import Img from './img/Muubii.png';
import Img1 from './img/Doorzettingsvermogen.jpeg';
import Img2 from './img/vasthoudent (2).jpeg';
import Img3 from './img/efficient.png';
import Img4 from './img/creatief.jpeg';
import Img5 from './img/Coding meme.jpeg';

const calculateEmploymentDuration = (startDate) => {
  const now = new Date();
  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth() + 1;
  if (months < 0) {
    years--;
    months += 12;
  }
  let result = `${years} year${years !== 1 ? 's' : ''}`;
  if (months > 0) {
    result += ` ${months} month${months !== 1 ? 's' : ''}`;
  }
  return result;
};

const beginJob = new Date("01/03/2024");
const currently  = calculateEmploymentDuration(beginJob);

const Home = () => {
  return (
    <div>
      <Navbar />
      <section className="intro-section" id='Home'>
        <div className="intro-text">
          <h2>Sam Siu</h2>
          <h4>Software Developer</h4>
          <p>
            MBO Software Development graduate (19 years old) currently pursuing HBO ICT. Seeking an internship to apply my skills in real-world projects and gain professional experience. 
          </p>
          {/* eslint-disable-next-line react/jsx-no-target-blank */}
          <button><a href="mailto:siu7279@outlook.com" target="_blank">Contact me</a></button>
        </div>
        <div className="intro-image">
          <img src={Img} alt="Sam" />
        </div>
      </section>

      <section className="work-section" id='Work'>
        <h3>A selection of my work.</h3>
        <div className="work-grid">

          <a href="http://newwhite.nl/" target="_blank" rel="noopener noreferrer" className="work-link">
            <div className="work-item">
              NewWhite
            </div>
          </a>

          <a href="https://muubii.github.io/portifolio-kaj/" target="_blank" rel="noopener noreferrer" className="work-link">
            <div className="work-item">
              Portifolio Kaj
            </div>
          </a>
          
          <a href="https://beeldhouwerwerkeilandlelystad.nl/" target="_blank" rel="noopener noreferrer" className="work-link">
            <div className="work-item">
              Beeldhouwer Werkeiland Lelystad
            </div>
          </a>
          <a href="https://orgelconcertenflevoland.nl/" target="_blank" rel="noopener noreferrer" className="work-link">
            <div className="work-item">
              Orgelconcerten Flevoland
            </div>
          </a>

          {/* <div className="work-item"></div>
          <div className="work-item"></div> */}
        </div>

        
        {/* <a href="/" className="load-more">Load more projects +</a> */} 
      </section>

    <div class="second" id='Characteristics'>
        <h1 class="random">My features are</h1>
        <div class="images-second">
            <div class="image-subtext">
                <img src={Img1} alt="Doorzettingsvermogen"/>
                <p>Perseverance</p>
            </div>
            <div class="image-subtext">
                <img src={Img2} alt="Vasthoudend"/>
                <p>Persistent</p>
            </div>
            <div class="image-subtext">
                <img src={Img3} alt="Efficiënt"/>
                <p>Efficient</p>  
            </div>
            <div class="image-subtext">
                <img src={Img4} alt="Creatief"/>
                <p>Creative</p>
            </div>
            <div class="image-subtext">
                <img src={Img5} alt="Humor"/>
                <p>Humor</p>
            </div>
        </div>
    </div>

    <section className="resume-section" id="Résumé">
      <h3>My résumé</h3>
      <div className="resume-grid">
        <div className="resume-item">
          <p><strong>Languages I can speak:</strong><br/>Dutch<br/>English<br/>Cantonese/Mandarin</p>
        </div>
        <div className="resume-item">
          <p><strong>Education:</strong></p>
          <div>HBO ICT, Windesheim Almere - 2025 - present</div>
          <hr />
          <div>Software Development (vocational level 4), MBO College Almere - 2023-2025</div>
          <hr />
          <div>VMBO Porteum, Lelystad - 2019-2023</div>
        </div>
        <div className="resume-item">
          <p><strong>Work experience:</strong></p>
          <div>- Hospitality employee at Fashion Café - {currently}  - present</div> 
          <hr />
          <div>- Internship Software Engineer intern Domits - 6 months</div>
          <hr />
          <div>- Stock replenishment team member at Plus - 1 year and 3 months</div>
          <hr />
          <div>- Hospitality employee at Patat Lin - 3 months</div>
        </div>
      </div>
    </section>


      <footer>
        <p>© 2025 Sam Siu. All rights reserved.</p>
        <ul className="footer-links">
          <li><a href="https://www.linkedin.com/in/sam-siu-77b44b256/">Linkedin</a></li>
          {/* eslint-disable-next-line react/jsx-no-target-blank */}
          <li><a href="mailto:siu7279@outlook.com" target="_blank">Contact</a></li>
          
          <li><a href="https://github.com/Muubii">Github</a></li>
        </ul>
      </footer>
    </div>

  );
};

export default Home;
