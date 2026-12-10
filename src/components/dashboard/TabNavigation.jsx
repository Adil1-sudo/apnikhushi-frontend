import { Info, MapPin, Building2, Image as ImageIcon, Package } from 'lucide-react';
import './TabNavigation.css';

const TabNavigation = ({ activeTab, setActiveTab }) => {
    const tabs = [
        { id: 'basic', label: 'Basic Information', icon: <Info size={18} /> },
        { id: 'location', label: 'Location', icon: <MapPin size={18} /> },
        { id: 'details', label: 'Venue Details', icon: <Building2 size={18} /> },
        { id: 'images', label: 'Venue Images', icon: <ImageIcon size={18} /> },
        { id: 'packages', label: 'Packages', icon: <Package size={18} /> },
    ];

    return (
        <div className="tab-navigation-wrapper">
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                >
                    {tab.icon}
                    <span>{tab.label}</span>
                </button>
            ))}
        </div>
    );
};

export default TabNavigation;