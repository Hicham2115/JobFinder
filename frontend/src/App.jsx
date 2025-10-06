import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Hero from "./Components/Hero";
import Services from "./Components/Services";
import Listing from "./Components/Listing";
import BestCompanies from "./Components/BestCompanies";
import Footer from "./Components/Footer";
import Jobs from "./Components/Jobs";
import ContactPage from "./Pages/ContactPage";
import AboutUs from "./Pages/AboutUs";
import JobsDetail from "./Pages/JobsDetail";
import JobApplication from "./Pages/JobApplication ";
import JobDashboard from "./Pages/JobDashboard";
import AdminLoginDashboard from "./Pages/AdminLoginDashboard ";
import AddJob from "./Pages/AddJob";
import Edit from "./Pages/Edit";
import JobsSubmitted from './Pages/JobsSubmitted';

function App() {
  return (
    <>
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <Routes>
      <Route
        path="/"
        element={
          <>
            <Hero />
            <Services />
            <Listing/>
            <BestCompanies/>
            <Footer/>
          </>
        }
      />
      <Route
        path="/jobs"
        element={
          <>
            <Jobs />
          </>
        }
      />
      <Route
        path="/contact"
        element={
          <>
            <ContactPage />
          </>
        }
      />
      <Route
        path="/about"
        element={
          <>
            <AboutUs />
          </>
        }
      />
      <Route
        path="/jobsDetail/:id"
        element={
          <>
            <JobsDetail />
          </>
        }
      />
      <Route
        path="/jobApplication/:id"
        element={
          <>
            <JobApplication />
          </>
        }
      />
      <Route
        path="/jobDashboard"
        element={
          <>
            <JobDashboard />
          </>
        }
      />
      <Route
        path="/adminLoginDashboard"
        element={
          <>
            <AdminLoginDashboard />
          </>
        }
      />
      <Route
        path="/addJob"
        element={
          <>
            <AddJob />
          </>
        }
      />
      <Route
        path="/editJob/:id"
        element={
          <>
            <Edit />
          </>
        }
      />
      <Route
        path="/jobs-submitted"
        element={
          <>
            <JobsSubmitted />
          </>
        }
      />
      </Routes>
    </>
  );
}

export default App;
