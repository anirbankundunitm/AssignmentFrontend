import React from 'react';

const HeaderComponent = () => {
    return (
        <div>
            <header>
                <nav className="navbar navbar-expand-md navbar-dark bg-dark">
                    <div className="container">
                        <a 
                            href="https:/anirban.net" 
                            className="navbar-brand mx-auto text-center"
                        >
                            Employee Management Application
                        </a>
                    </div>
                </nav>
            </header>
        </div>
    );
}

export default HeaderComponent;
