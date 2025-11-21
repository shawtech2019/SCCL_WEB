import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import Header from '../components/navigation/Header';
import Home from '../pages/home/Home';
import AboutPage from '../pages/about/About';
import ServicesPage from '../pages/services/ServicesPage';
import TeamPage from '../pages/team/TeamPage';
import ContactPage from '../pages/contact_us/Contact';
import ScrollToTop from '../components/constants/ScrollToTop';




const AppRoutes = () => {
  return (
    <Router>
      <ScrollToTop />
      <Header />
     <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="about" element={<AboutPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="team" element={<TeamPage />} />
        <Route path="contact" element={<ContactPage />} />

     </Routes>
    </Router>
  )
}

export default AppRoutes;
