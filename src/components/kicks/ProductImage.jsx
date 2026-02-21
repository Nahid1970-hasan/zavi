const FALLBACK_IMAGE = 'https://placehold.co/600x400?text=No+Image'

function getImageUrl(images, index = 0) {
  if (!Array.isArray(images) || !images.length) return FALLBACK_IMAGE
  const item = images[index]
  return typeof item === 'string' ? item : item?.url || FALLBACK_IMAGE
}

export default function ProductImage({ product, index = 0, className = '', alt, ...props }) {
  const src = getImageUrl(product?.images, index)

  return (
    <img
      src={src}
      alt={alt ?? product?.title ?? 'Product'}
      className={className}
      loading="lazy"
      onError={(e) => {
        if (e.target.src !== FALLBACK_IMAGE) e.target.src = FALLBACK_IMAGE
      }}
      {...props}
    />
  )
}

export { getImageUrl, FALLBACK_IMAGE }
