import React from 'react';
import "./headline.css";

const Headline = () => {
    const services = [
        "Web Design",
        "Responsive Design",
        "UI/UX Design",
        "App Design"
    ];

    // Duplicate the list to create a seamless scrolling banner.
    const renderList = (items) => (
        <div className='container'>
            {items.map((service, index) => (
                <h5 key={index}>{service}</h5>
            ))}
        </div>
    );

    return (
        <div id='headline-wrapper'>
            <section className='headline'>
                <div className='moving-text'>
                    {renderList(services)}
                    {renderList(services)}
                </div>
            </section>
        </div>
    );
};

export default Headline;