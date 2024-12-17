import React from 'react';
import offerImage1 from '../../../public/picture_ecommerce/Green and Yellow Simple Clean Shoes Sale Banner.png';
import offerImage2 from '../../../public/picture_ecommerce/Grey Minimalist Special Offer Banner Landscape.png';

const DisplayOffer = () => {
  const offerTitle = "Special Offer"; // Title for the offer
  const offerMessage = "Get the best deals now!"; // Message for the offer

  const containerStyle = {
    textAlign: 'center',
    backgroundColor: '#f9f9f9',
    padding: '20px',
    fontFamily: 'Arial, sans-serif', // Custom font family
  };

  const titleStyle = {
    color: '#333',
    fontSize: '32px',
    fontWeight: 'bold',
    marginBottom: '10px',
  };

  const messageStyle = {
    color: '#666',
    fontSize: '18px',
    marginBottom: '20px',
  };

  const imageContainerStyle = {
    display: 'flex',
    flexDirection: 'column', // Stack images vertically
    alignItems: 'center',
  };

  const imageStyle = {
    width: '100%',
    maxWidth: '600px', // Increase the maximum width for larger images
    margin: '10px',
    borderRadius: '8px',
    boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>{offerTitle}</h2>
      <p style={messageStyle}>{offerMessage}</p>
      <div style={imageContainerStyle}>
        <img src={offerImage1} alt="Special Offer 1" style={imageStyle} />
        <img src={offerImage2} alt="Special Offer 2" style={imageStyle} />
      </div>
    </div>
  );
};

export default DisplayOffer;