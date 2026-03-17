import Menu from "../components/Menu";
import Footer from "../components/Footer";

function Settings() {
  return (
    <>
    <section className="settings-page">
          <Menu />
          <div className="settings-content">
              <h1>Settings</h1>
              <p>Here you can adjust your settings.</p>
          </div>
      </section>
      <Footer />
      </>
  );
};

export default Settings;