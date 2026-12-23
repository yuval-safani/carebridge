import styles from './PhotoGallery.module.css'

// photos: [{ src, alt }], shown three in a row
function PhotoGallery({ label, photos }) {
  return (
    <ul className={styles.gallery} aria-label={label}>
      {photos.map((photo) => (
        <li key={photo.src}>
          <img className={styles.photo} src={photo.src} alt={photo.alt} />
        </li>
      ))}
    </ul>
  )
}

export default PhotoGallery
