import { useMemo, useState } from 'react'
import githubIcon from '../../assets/icon/oauth-login-icons/icon-github.webp'
import googleIcon from '../../assets/icon/oauth-login-icons/icon-google.webp'
import flashIcon from '../../assets/icon/icon-flash.png'
import PluginAuthAuthorizeSection from '../../components/pluginAuth/PluginAuthAuthorizeSection'
import PluginAuthErrorAlert from '../../components/pluginAuth/PluginAuthErrorAlert'
import PluginAuthLoginSection from '../../components/pluginAuth/PluginAuthLoginSection'
import PluginAuthSuccessSection from '../../components/pluginAuth/PluginAuthSuccessSection'
import { getTurnstileSiteKey } from '../../lib/useApi'
import { usePluginAuth } from '../../lib/usePluginAuth'
import Footer from '../../components/Footer'
import Menu from '../../components/Menu'
import './css/forms.css'
import './css/auth.css'

function PluginAuth() {
  const [captchaToken, setCaptchaToken] = useState('')
  const turnstileSiteKey = getTurnstileSiteKey()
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
                captchaToken={captchaToken}
                email={userLabel.email}
                isLoading={isLoading}
                name={userLabel.name}
                onCaptchaChange={setCaptchaToken}
                userCode={userCode}
                turnstileSiteKey={turnstileSiteKey}
                onAuthorize={() => authorizePlugin(captchaToken)} />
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