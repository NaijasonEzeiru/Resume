import Header from "./components/Header";
import Contact from "./components/Contact";
import Portfolio from "./components/Portfolio";
import Education from "./components/Education";
import Languages from "./components/Languages";
import Summary from "./components/Summary";
import Skills from "./components/Skills";
import WorkHistory from "./components/WorkHistory";
import ProfilePic from "./components/ProfilePic";

function App() {
  return (
    <div className="App ">
      <div className="border ">
        <div className="sep">
          <div className="left">
            <ProfilePic />
            <Contact />
            <Portfolio />
            <Skills />
            <Languages />
          </div>
          <div className="right">
            <Header />
            <Summary />
            <WorkHistory />
            <Education />
            <div className="">
              <div className="flex">
                <h3>Refrence</h3>
                <div className="dot"></div>
              </div>
              <strong style={{ display: "block", marginTop: "12px" }}>
                Slyvester Chukwuemeka Juwe (Founder - EDATECH)
              </strong>
              <p>s.juwe@cantab.net | +44 7817 720172</p>
              <strong style={{ display: "block", marginTop: "8px" }}>
                Stephen Ola (CTO - EDATECH)
              </strong>
              <p>optimisteve@gmail.com | +44 7846 598119</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
