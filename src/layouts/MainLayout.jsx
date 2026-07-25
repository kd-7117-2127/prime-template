import Navbar from "../components/Navbar/Navbar";
import MainContent from "../components/MainContent/MainContent";
import Footer from "../components/Footer/Footer";


function MainLayout() {
    return (
        <div className="layout">
            <Navbar />

            <MainContent />

            <Footer />
        </div>
    );
}

export default MainLayout;
