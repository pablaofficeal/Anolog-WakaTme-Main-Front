import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

function SeoManager() {
  const location = useLocation()
  const canonicalUrl = `https://analogwakatime.com${location.pathname}`

  return (
    <Helmet>
      <link rel="canonical" href={canonicalUrl} />
    </Helmet>
  );
}

export default SeoManager