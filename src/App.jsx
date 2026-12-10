
import { NavLink, Route, Routes } from "react-router-dom";

// Import Components
import DestinationList from "./components/DestinationList.jsx";
import InquiryForm from "./components/InquiryForm.jsx";

// Import Pages
import {
  Home,
  DestinationDetails,
  Packages,
  Favorites,
  About,
  Contact,
  NotFound
} from "./Pages/pages.jsx";


function App() {

  return (

    <div className="app">

      {/* ================= HEADER ================= */}

      <header className="header">

        <h1>🌍 Tourism & Travel</h1>

        <p>Explore the World, Create Memories!</p>


        {/* ================= NAVIGATION ================= */}

        <nav className="navigation">

          <NavLink to="/">
            Home
          </NavLink>

          <NavLink to="/destinations">
            Destinations
          </NavLink>

          <NavLink to="/packages">
            Packages
          </NavLink>

          <NavLink to="/favorites">
            Favorites
          </NavLink>

          <NavLink to="/about">
            About
          </NavLink>

          <NavLink to="/contact">
            Contact
          </NavLink>

        </nav>

      </header>


      {/* ================= MAIN CONTENT ================= */}

      <main className="main-content">

        <Routes>


          {/* ================= HOME PAGE ================= */}

          <Route
            path="/"
            element={<Home />}
          />


          {/* ================= DESTINATIONS PAGE ================= */}

          <Route
            path="/destinations"
            element={<DestinationList />}
          />


          {/* ================= DESTINATION DETAILS PAGE ================= */}

          <Route
            path="/destinations/:id"
            element={<DestinationDetails />}
          />


          {/* ================= PACKAGES PAGE ================= */}

          <Route
            path="/packages"
            element={<Packages />}
          />


          {/* ================= FAVORITES PAGE ================= */}

          <Route
            path="/favorites"
            element={<Favorites />}
          />


          {/* ================= ABOUT PAGE ================= */}

          <Route
            path="/about"
            element={<About />}
          />


          {/* ================= CONTACT PAGE ================= */}

          <Route
            path="/contact"
            element={
              <>
                <Contact />

                <InquiryForm />
              </>
            }
          />


          {/* ================= 404 PAGE ================= */}

          <Route
            path="*"
            element={<NotFound />}
          />


        </Routes>

      </main>


      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <p>
          © 2026 Tourism & Travel | Explore More 🌎
        </p>

        <p>
          Discover. Explore. Experience.
        </p>

      </footer>

    </div>

  );

}


export default App;
