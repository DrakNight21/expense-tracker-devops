import React from 'react';

const FooterComponent = () => {
    return (
        <div>
            <footer className="footer bg-dark text-white text-center py-3 mt-auto">
                <div className="container">
                    <span>
                        &copy; {new Date().getFullYear()} Smart Expense Tracker. All Rights Reserved.
                    </span>
                    <br />
                    <small className="text-gray-200">
                        Designed with React & Spring Boot
                    </small>
                </div>
            </footer>
        </div>
    );
};

export default FooterComponent;