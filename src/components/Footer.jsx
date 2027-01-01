import { PROJECT } from '../data/project'

export default function Footer() {
  return (
    <footer>
      <div className="in">
        <b>
          {PROJECT.name}, {PROJECT.location}. By {PROJECT.builder}.
        </b>
        <span>RERA / advertising permit number: {PROJECT.permit || 'N/A'}</span>
        <p>
          Artistic impression. Images are computer generated and may differ from the finished building and the
          actual view.
          <span className="sample"> Sizes, prices and availability on this page are sample data.</span>
        </p>
      </div>
    </footer>
  )
}
