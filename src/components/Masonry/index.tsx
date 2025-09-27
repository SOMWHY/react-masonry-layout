import styles from './styles.module.css'
import clsx from 'clsx'
import { ImageBox } from '../ImageBox' // 导入 ImageBox 组件

export interface MasonryProps {
  columns?: number
  gutterInPx?: number
  showItemIndex?: boolean
  imagesArray: { src?: string; name?: string }[]
  roundInPx?: number
  customContainerStyle?: React.CSSProperties
  customContainerClass?: string
  customItemStyle?: React.CSSProperties
  customItemClass?: string
  customItemMaskStyle?: React.CSSProperties
  customItemMaskClass?: string
  imageFallbackSrc?: string
}

export function Masonry({
  columns,
  gutterInPx = 3,
  showItemIndex = false,
  imagesArray = [],
  roundInPx = 5,
  customContainerStyle,
  customContainerClass,
  customItemStyle,
  customItemClass,
  customItemMaskStyle,
  customItemMaskClass,
  imageFallbackSrc = 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image',
  ...props
}: MasonryProps) {
  // 内联样式 - 使用 props 值
  const containerStyle = {
    gap: `${gutterInPx}px`,
    columnCount: columns ? columns : undefined,
  }

  // 使用条件类名：如果用户提供了自定义类，则不使用默认样式类
  const containerClass = clsx(
    styles['masonry-layout'],
    !customContainerClass && styles['masonry-layout--default'],
    customContainerClass
  )

  return (
    <div
      style={{ ...containerStyle, ...customContainerStyle }}
      className={containerClass}
      {...props}
    >
      {imagesArray.map((image, index) => (
        <ImageBox
          key={index}
          src={image.src}
          alt={image.name || 'No name'}
          fallbackSrc={imageFallbackSrc}
          index={showItemIndex ? index + 1 : undefined}
          roundInPx={roundInPx}
          gutterInPx={gutterInPx}
          customStyle={customItemStyle}
          customClass={customItemClass}
          customMaskStyle={customItemMaskStyle}
          customMaskClass={customItemMaskClass}
          onError={() => console.warn(`Failed to load image ${index + 1}`)}
        />
      ))}
    </div>
  )
}
