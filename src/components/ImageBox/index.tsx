import styles from './styles.module.css'
import clsx from 'clsx'

export interface ImageBoxProps {
  src?: string
  alt?: string
  fallbackSrc?: string
  index?: number // 显示索引号
  roundInPx?: number
  gutterInPx?: number
  customStyle?: React.CSSProperties
  customClass?: string
  customMaskStyle?: React.CSSProperties
  customMaskClass?: string
  onLoad?: () => void
  onError?: () => void
}

export function ImageBox({
  src,
  alt = 'No name',
  fallbackSrc = 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image',
  index,
  roundInPx = 5,
  gutterInPx = 3,
  customStyle,
  customClass,
  customMaskStyle,
  customMaskClass,
  onLoad,
  onError,
  ...props
}: ImageBoxProps) {
  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    if (e.currentTarget.src !== fallbackSrc) {
      e.currentTarget.src = fallbackSrc
    }
    onError?.()
  }

  const handleLoad = () => {
    onLoad?.()
  }

  // 组合样式
  const itemStyle = {
    marginBottom: `${gutterInPx}px`,
    borderRadius: `${roundInPx}px`,
    ...customStyle,
  }

  const maskStyle = {
    display: index !== undefined ? 'flex' : 'none',
    borderRadius: `${roundInPx}px`,
    ...customMaskStyle,
  }

  // 组合类名
  const itemClass = clsx(
    styles['image-box'],
    !customClass && styles['image-box--default'],
    customClass
  )

  const maskClass = clsx(
    styles['image-box-mask'],
    !customMaskClass && styles['image-box-mask--default'],
    customMaskClass
  )

  const imageClass = clsx(styles['image-box-content'])

  return (
    <div
      style={itemStyle}
      className={itemClass}
      {...props}
    >
      <img
        src={src || fallbackSrc}
        alt={alt}
        className={imageClass}
        onLoad={handleLoad}
        onError={handleError}
      />
      
      {index !== undefined && (
        <span
          style={maskStyle}
          className={maskClass}
        >
          {index+1}
        </span>
      )}
    </div>
  )
}