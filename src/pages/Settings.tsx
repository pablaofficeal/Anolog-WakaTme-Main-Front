import Menu from "../components/Menu";
import Footer from "../components/Footer";
import ButtonExportsProfile from "../components/settings/ButtonExportsProfile";
import ButtonExportsActivity from "../components/settings/ButtonExportsActivity";

function Settings() {
  return (
    <>
    <section className="settings-page">
          <Menu />
          <div className="settings-content">
              <h1>Settings</h1>
              <p>Here you can adjust your settings.</p>
                <ButtonExportsProfile />
                <ButtonExportsActivity />
          </div>
      </section>
      <Footer />
      </>
  );
};

export default Settings;
