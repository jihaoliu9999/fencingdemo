import { photos } from '../data/photos'
import { usePageTitle } from '../lib/use-page'

export function Credits() {
  usePageTitle('Photo credits')
  return (
    <div className="wrap credits">
      <h1>Photo credits</h1>
      <p className="lede">
        These photos stand in until Fenceaholic has its own. None of them show our work, and the photographers have not endorsed us.
        All are licensed under <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>, and have been resized and cropped.
      </p>
      <ul>
        {Object.values(photos).map((p) => (
          <li key={p.sourceUrl}>
            <a href={p.sourceUrl}>{p.title}</a> by <a href={p.authorUrl}>{p.author}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}
