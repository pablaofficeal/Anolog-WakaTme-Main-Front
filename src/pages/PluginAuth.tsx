import { useMemo } from 'react'
import githubIcon from '../assets/icon/icon-github.png'
import googleIcon from '../assets/icon/icon-google.png'
import flashIcon from '../assets/icon/icon-flash.png'
import PluginAuthAuthorizeSection from '../components/pluginAuth/PluginAuthAuthorizeSection'
import PluginAuthErrorAlert from '../components/pluginAuth/PluginAuthErrorAlert'
import PluginAuthLoginSection from '../components/pluginAuth/PluginAuthLoginSection'
import PluginAuthNavbar from '../components/pluginAuth/PluginAuthNavbar'
import PluginAuthSuccessSection from '../components/pluginAuth/PluginAuthSuccessSection'
import { usePluginAuth } from '../lib/usePluginAuth'
import Footer from '../components/Footer' 
import Menu from '../components/Menu'

function PluginAuth() {
  const { authorized, authorizePlugin, currentUrl, error, isAuthenticated, isLoading, startOAuth, userCode, userLabel } =
    usePluginAuth()

  const loginRedirectUrl = useMemo(
    () => `/login?redirect=${encodeURIComponent(currentUrl)}`,
    [currentUrl],
  )

  return (
    <>
    <Menu />
    <div className="auth-page">
      <PluginAuthNavbar brandIconSrc={flashIcon} />

      <div className="auth-container">
        <div className="auth-card">
          <h1 className="auth-title">Authorization plugin</h1>

          {!isAuthenticated ? (
            <PluginAuthLoginSection
              githubIconSrc={githubIcon}
              googleIconSrc={googleIcon}
              isLoading={isLoading}
              loginRedirectUrl={loginRedirectUrl}
              onOAuth={startOAuth} />
          ) : !authorized && !error ? (
            <PluginAuthAuthorizeSection
              avatarSrc={userLabel.avatar || flashIcon}
              email={userLabel.email}
              isLoading={isLoading}
              name={userLabel.name}
              userCode={userCode}
              onAuthorize={authorizePlugin} />
          ) : authorized ? (
            <PluginAuthSuccessSection onClose={() => window.close()} />
          ) : null}

          <PluginAuthErrorAlert message={error} />
        </div>
      </div>
    </div><Footer /></>
  )
}

export default PluginAuth
