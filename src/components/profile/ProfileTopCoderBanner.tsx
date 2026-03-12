import trophyIcon from '../../assets/icon/icon-award.png'
import medal1 from '../../assets/icon/icon-1st-prize.png'
import medal2 from '../../assets/icon/icon-2nd-place.png'
import medal3 from '../../assets/icon/icon-third-place.png'

type Props = {
  data: {
    duration: string
    linesOfCode: number
    medalLabel: string
    medalPlace: 1 | 2 | 3
    topLanguage: string
  } | null
}

const medalIconByPlace = {
  1: medal1,
  2: medal2,
  3: medal3,
} as const

function ProfileTopCoderBanner({ data }: Props) {
  if (!data) {
    return (
      <div className="profile-middle-zone">
        <div className="profile-regular-user-zone">
          <p className="profile-regular-user-text">
            Keep coding — climb the leaderboard and earn your place among the top coders.
          </p>
        </div>
      </div>
    )
  }

  const medalIcon = medalIconByPlace[data.medalPlace]

  return (
    <div className="profile-middle-zone">
      <div className="profile-congrats-row">
        <div className="profile-congrats-trophy">
          <img src={trophyIcon} alt="trophy" className="profile-trophy-img" />
          <span className="profile-trophy-sparkle profile-tl">✦</span>
          <span className="profile-trophy-sparkle profile-tr">✦</span>
          <span className="profile-trophy-sparkle profile-bl">✦</span>
        </div>
        <div className="profile-congrats-text">
          <h2 className="profile-congrats-title">CONGRATULATIONS</h2>
          <p>
            Lines Of Code: <strong>{data.linesOfCode}</strong>
          </p>
          <p>
            Duration: <strong>{data.duration}</strong>
          </p>
          <p>
            Top Language: <strong>{data.topLanguage}</strong>
          </p>
          <p>
            You have become a <strong>TOP CODER</strong> — Place <strong>#{data.medalPlace}</strong>
          </p>
        </div>
        <div className="profile-congrats-medal">
          <img src={medalIcon} alt={data.medalLabel} className="profile-medal-img" />
          <span className="profile-medal-label">{data.medalLabel}</span>
        </div>
      </div>
    </div>
  )
}

export default ProfileTopCoderBanner

