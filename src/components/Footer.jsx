import React from 'react';

const Footer = () => {

    const currentYear = new Date().getFullYear();

    return (

        <footer className="fixed bottom-0 left-0 w-full bg-gray-900 text-gray-400 py-3 ">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between text-sm">
                    
                    {/* Left Section: Contact Us Link */}
                    <div className="flex items-center">
                        <a 
                            href="/contact" 
                            className="hover:text-white transition duration-200      font-medium"
                        >
                            Contact Us
                        </a>
                    </div>
                    
                   
                    <div className="text-right">
                        <span>
                            &copy; {currentYear} React CRUD All rights reserved.
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;