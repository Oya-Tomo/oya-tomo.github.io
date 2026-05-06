import { BsGithub } from 'react-icons/bs';
import { FaXTwitter } from 'react-icons/fa6';
import { SiZenn } from 'react-icons/si';

const socials = [
  { name: 'GitHub', Icon: BsGithub, url: 'https://github.com/Oya-Tomo' },
  { name: 'Zenn', Icon: SiZenn, url: 'https://zenn.dev/oyatomo' },
  { name: 'X', Icon: FaXTwitter, url: 'https://x.com/OyaTomo_dev' },
];

export default function SocialIcons() {
  return (
    <div className="social-icons">
      {socials.map(s => (
        <a key={s.name} href={s.url} target="_blank" rel="noopener" aria-label={s.name}>
          <s.Icon size={18} />
        </a>
      ))}
    </div>
  );
}
