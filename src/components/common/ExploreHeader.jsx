import { FaMosque } from "react-icons/fa";
import './ExploreHeader.css';
import { LayoutGrid, MapPin } from "lucide-react";

const ExploreHeader = ({ count = 0 }) => {
    return (
        <section className="explore-header-section">
            <div className="container explore-header-content">

                <h1 className="explore-title">
                    Explore <span className="accent-text">Wedding Venues</span>
                </h1>
                <p className="explore-subtitle">
                    Discover marriage halls and marquees for your special day.
                </p>

                <div className="explore-badges">
                  <span className="header-badge"><MapPin size={16} color='#C9A961' /> Pakistan</span>
                  <span className="header-badge"><LayoutGrid size={16} color='#C9A961' /> {count} venue{count !== 1 ? 's' : ''}</span>
                </div>
            </div>
            <span className="head_icon"><FaMosque /></span>
            <div class="custom-shape-divider-bottom-1795461353">
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M0,0V7.23C0,65.52,268.63,112.77,600,112.77S1200,65.52,1200,7.23V0Z" class="shape-fill"></path>
                </svg>
            </div>
        </section>
    );
};

export default ExploreHeader;