import '../../assets/css/models/download-btn.css'


function Button() {
  return (
      <button className="button">
        <a href="https://analogwakatime.com/download-plug-my-ide/" className='button__link'>
        <svg strokeLinejoin="round" strokeLinecap="round" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" height={40} width={40} className="button__icon" xmlns="http://www.w3.org/2000/svg">
          <path fill="none" d="M0 0h24v24H0z" stroke="none" />
          <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
          <path d="M7 11l5 5l5 -5" />
          <path d="M12 4l0 12" />
        </svg>
        <span className="button__text">Download Plug My IDE</span>
        </a>
      </button>
  );
}

export default Button;
