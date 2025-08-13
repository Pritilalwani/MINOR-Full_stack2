import React from 'react';

const Footer = () => {
  return (
    <footer>
      <style>
        {`
          footer {
            text-align: center;
            padding: 0.10rem;
            background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
            color: #333;
            position: fixed;
            bottom: 0;
            width: 100%;
            left: 0;
            z-index: 1000;
            height: auto;
          }

          footer p {
            font-family: 'Poppins';
          }
        `}
      </style>
      <p>© 2024 True Care. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
