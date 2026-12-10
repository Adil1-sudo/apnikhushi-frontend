import { Tag } from 'lucide-react';
import './RegisterVendorHeader.css';

const RegisterVendorHeader = () => {
    return (
        <div className="register-vendor-header">
            <div className="header-left">
                <div className="breadcrumbs">
                    Dashboard <span>&rsaquo;</span> Vendors <span>&rsaquo;</span> <span className="active">Add New Vendor</span>
                </div>
                <h1>Register New Vendor</h1>
                <p>Create a new vendor account for a marriage hall or marquee owner.</p>
            </div>
            <div className="header-right">
                <span className="vendor-id-badge"><Tag size={14} /> Vendor ID generated on create</span>
            </div>
        </div>
    );
};

export default RegisterVendorHeader;