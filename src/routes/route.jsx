import { createBrowserRouter } from "react-router-dom"

import { AuthProvider } from "../context/AuthContext";
import ProtectedRoute from "../components/auth/ProtectedRoute";

import Home from '../pages/Home';
import ExploreVenues from "../pages/ExploreVenues";
import VenueDetails from "../pages/VenueDetails";
import ListYourVenue from "../pages/ListYourVenue";
import About from "../pages/About";
import Contact from "../pages/Contact";

import Layout from "../layouts/Layout"

import Login from "../pages/Login";

import VendorProfile from '../pages/VendorProfile';
import CustomerInquiries from '../pages/CustomerInquiries';

import VendorManagement from '../pages/VendorManagement';
import RegisterVendor from '../pages/RegisterVendor';
import VenueListingsManagement from '../pages/VenueListingsManagement';
import ContactMessages from '../pages/ContactMessages';

import PrivacyPolicy from '../pages/PrivacyPolicy';
import TermsConditions from '../pages/TermsConditions';
import CookiePolicy from '../pages/CookiePolicy';

import NotFound from '../pages/NotFound';

const route = createBrowserRouter([
        {
            path: '/',
            element: <Layout />,
            children:[
                {
                    index: true,
                    element: <Home />
                },
                {
                    path: '/venues',
                    element: <ExploreVenues />,
                },
                {
                    path: 'venues/:id',
                    element: <VenueDetails />,                            
                },
                {
                    path: '/list-venue',
                    element: <ListYourVenue />,                            
                },
                {
                    path: '/about',
                    element: <About />,                            
                },
                {
                    path: '/contact',
                    element: <Contact />,                            
                },
                {
                    path: '/privacy',
                    element: <PrivacyPolicy />,                            
                },
                {
                    path: '/terms',
                    element: <TermsConditions />,                            
                },
                {
                    path: '/cookies',
                    element: <CookiePolicy />,                            
                },
                {
                    path: '/login',
                    element: <Login />,                            
                },
                {
                    path: '*',
                    element: <NotFound />,                            
                }
            ]
        },
        {
          path: "/vendor",
          element: (
            <ProtectedRoute allowedRole="vendor" />
          ),
          children: [
            {
              path: "profile",
              element: <VendorProfile />
            },
            {
              path: "inquiries",
              element: <CustomerInquiries />
            }
          ]
        },
        {
          path: "/admin",
          element: (
            <ProtectedRoute allowedRole="admin" />
          ),
          children: [
            {
              path: "vendors",
              element: <VendorManagement />
            },
            {
              path: "listings",
              element: <VenueListingsManagement />
            },
            {
              path: "register-vendor",
              element: <RegisterVendor />
            },
            {
              path: "contact-messages",
              element: <ContactMessages />
            },
          ]
        }
    ])

export default route