import Head from 'next/head';
import './vars.css';
import './style.css';

export default function ServiceDetails() {
  return (
    <div className="service-details" style={{width:'100%'}}>
      <Head>
        <title>Legal Consultation Services</title>
        <meta name="description" content="Law Firm - Professional legal consultation services" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style>{`
          a,
          button,
          input,
          select,
          h1,
          h2,
          h3,
          h4,
          h5,
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            border: none;
            text-decoration: none;
            background: none;
            -webkit-font-smoothing: antialiased;
          }
          
          menu, ol, ul {
            list-style-type: none;
            margin: 0;
            padding: 0;
          }
        `}</style>
      </Head>

      <img className="bitmap" src="/bitmap0.png" alt="Background" />
      <img className="image" src="/image0.png" alt="Service" />
      
      <div className="group-43">
        <div className="rectangle-8"></div>
        <div className="screen-shot-2024-08-11-at-4-02-05-pm-1"></div>
      </div>
      
      <div className="group-44">
        <div className="menu">
          <div className="_2017-designmodo-a">© 2024 . All rights reserved.</div>
          <div className="contacts">Contacts</div>
          <div className="brands">Our Services</div>
          <div className="our-works">Social Responsibility</div>
          <div className="pricing-plans">Our Advantages</div>
          <div className="features">Our Strategy</div>
          <div className="tour">About</div>
        </div>
        <img className="divider" src="/divider0.svg" alt="Divider" />
        <div className="socials">
          <div className="fa-twitter"></div>
          <div className="fa-facebook-square"></div>
          <div className="fa-google-plus"></div>
        </div>
      </div>
      
      <div className="frame-2">
        <div className="email">Email</div>
        <div className="middle-fill">
          <div className="rectangle"></div>
          <div className="sign-up">Subscribe</div>
        </div>
      </div>
      
      <div className="we-have-created-this">
        Law Firm is one of the leading legal offices that offer exceptional advisory
        services for both individuals and companies. Our mission is to provide
        comprehensive and specialized legal support to meet our clients&apos; needs
        and offer the best legal solutions in various cases and legal fields, we
        provide our legal consultations services as a follow:
      </div>
      
      <div className="we-have-created-this2">
        At Law Firm, we aim to provide the best legal services to ensure your rights
        and offer effective legal solutions. Contact us today to receive
        professional and comprehensive legal consultation.
      </div>
      
      <div className="a-high-quality-solut">Legal Consultation Services</div>
      <div className="we-have-created-this3">General Legal Consultations</div>
      <div className="we-have-created-this4">Corporate Legal Consultations</div>
      <div className="we-have-created-this5">Individual Legal Consultations</div>
      
      <div className="we-have-created-this6">
        At Law Firm, we provide comprehensive legal consultations covering all legal
        aspects that our clients may encounter in their daily lives or business
        activities. Our goal is to offer accurate legal advice based on a deep
        understanding of local and international laws.
      </div>
      
      <div className="rectangle-6206"></div>
      
      <div className="we-have-created-this7">
        We at the Law Firm understand the importance of legal consultations for
        companies in building and enhancing their businesses.
        <br />
        Our advisory services about:
      </div>
      
      <div className="we-have-created-this8">
        - Establishing and registering companies.
        <br />
        - All kinds of contracts and agreements.
        <br />
        - Commercial disputes.
        <br />
        - Compliance with local and international laws and regulations.
      </div>
      
      <div className="rectangle-62062"></div>
      
      <div className="we-have-created-this9">
        Law Firm offers customized advisory services for individuals, including:
      </div>
      
      <div className="we-have-created-this10">
        - Family issues such as divorce, alimony, and custody.
        <br />
        - Real estate matters like buying, selling, and renting properties.
        <br />
        - Employment issues such as hiring and wrongful termination.
        <br />
        - Criminal cases and defending personal rights.
      </div>
      
      <div className="rectangle-62063"></div>
      <div className="rectangle-6215"></div>
      <div className="rectangle-6216"></div>
      <div className="rectangle-6217"></div>
      <div className="fa-angle-right"></div>
      <div className="we-have-created-this11">Back</div>
      
      <div className="component-7">
        <div className="group-10000033512">
          <div className="middle-fill2">
            <div className="rectangle2"></div>
            <div className="sign-up2">Book Appointment</div>
          </div>
          <div className="group-1000003321"></div>
        </div>
        <img className="group-1000003368" src="/group-10000033680.svg" alt="Logo" />
        <div className="rectangle-6242"></div>
        
        <div className="component-2">
          <div className="features2">About us</div>
          <img className="line-30" src="/line-300.svg" alt="Line" />
        </div>
        
        <div className="component-3">
          <div className="features3">Services</div>
          <img className="line-302" src="/line-301.svg" alt="Line" />
        </div>
        
        <div className="component-4">
          <div className="features3">Our Team</div>
          <img className="line-303" src="/line-302.svg" alt="Line" />
        </div>
        
        <div className="component-5">
          <div className="features3">Blog</div>
          <img className="line-304" src="/line-303.svg" alt="Line" />
        </div>
        
        <div className="component-6">
          <div className="features3">Contacts us</div>
          <img className="line-305" src="/line-304.svg" alt="Line" />
        </div>
        
        <div className="component-1">
          <div className="features3">Home</div>
          <img className="line-306" src="/line-305.svg" alt="Line" />
        </div>
      </div>
    </div>
  );
}