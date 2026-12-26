import { useToast } from '../../context/toast.js'
import { DiscordIcon, GitHubIcon, GoogleIcon } from '../ui/BrandIcons.jsx'

const PROVIDERS = [
  { name: 'Google', Icon: GoogleIcon },
  { name: 'GitHub', Icon: GitHubIcon },
  { name: 'Discord', Icon: DiscordIcon },
]

export default function SocialLogin() {
  const showToast = useToast()

  return (
    <section className="social" aria-labelledby="social-heading">
      <h2 id="social-heading" className="social__heading">
        or continue with
      </h2>
      <div className="social__buttons">
        {PROVIDERS.map(({ name, Icon }) => (
          <button
            key={name}
            type="button"
            className="button button--secondary"
            onClick={() => showToast(`${name} login coming soon!`)}
          >
            <Icon />
            {name}
          </button>
        ))}
      </div>
    </section>
  )
}
