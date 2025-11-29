import React from "react";

const Card = ({ children, className = "" }) => {
  return (
    <>
      <div className={`card ${className}`}>
        {/* BG Glass Panel */}
        <div className="bg"></div>

        {/* Moving Blob */}
        <div className="blob"></div>

        {/* Content */}
        <div className="content">{children}</div>
      </div>

      <style>{`
        .card {
          position: relative;
          width: 200px;
          height: 250px;
          border-radius: 14px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: transparent;
          box-shadow: 20px 20px 60px #bebebe,
                      -20px -20px 60px #ffffff;
          cursor: pointer;
        }

        .bg {
          position: absolute;
          top: 5px;
          left: 5px;
          width: 190px;
          height: 240px;
          z-index: 2;
          background: rgba(255, 255, 255, .95);
          backdrop-filter: blur(24px);
          border-radius: 10px;
          outline: 2px solid white;
        }

        .blob {
          position: absolute;
          z-index: 1;
          top: 50%;
          left: 50%;
          width: 150px;
          height: 150px;
          border-radius: 50%;
          background-color: #ff0000;
          opacity: 1;
          filter: blur(12px);
          animation: blob-bounce 5s infinite ease;
        }

        @keyframes blob-bounce {
          0% {
            transform: translate(-100%, -100%) translate3d(0, 0, 0);
          }
          25% {
            transform: translate(-100%, -100%) translate3d(100%, 0, 0);
          }
          50% {
            transform: translate(-100%, -100%) translate3d(100%, 100%, 0);
          }
          75% {
            transform: translate(-100%, -100%) translate3d(0, 100%, 0);
          }
          100% {
            transform: translate(-100%, -100%) translate3d(0, 0, 0);
          }
        }

        .content {
          position: relative;
          z-index: 3;
          color: #111;
          font-weight: 600;
          font-size: 18px;
          padding: 20px;
          text-align: center;
        }
      `}</style>
    </>
  );
};

export default Card;
