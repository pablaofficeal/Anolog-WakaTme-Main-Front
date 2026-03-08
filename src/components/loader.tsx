import React from 'react';
import '../assets/css/models/loder.css'

const Loader = () => {
  return (
      <div id="container">
        <div id="square" className="shimmer" />
        <div id="content">
          <div id="content-title" className="shimmer" />
          <div id="content-desc">
            <div className="line shimmer" />
            <div className="line shimmer" />
            <div className="line shimmer" />
            <div className="line shimmer" />
          </div>
        </div>
      </div>
  );
}

export default Loader;
