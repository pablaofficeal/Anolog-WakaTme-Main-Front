import { Link } from 'react-router-dom'

type Props = {
  brandIconSrc: string
}

function PluginAuthNavbar({ brandIconSrc }: Props) {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">
          <span>
            <img
              src={brandIconSrc}
              alt="logo"
              width={25}
              height={25}
              style={{ margin: '10px' }}
            />
          </span>
          <span>Analog WakaTime</span>
        </Link>
      </div>
    </nav>
  )
}

export default PluginAuthNavbar

