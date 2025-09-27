import styles from './styles.module.css'
import clsx from 'clsx'


export interface MasonryProps {
  columns?: number
  gutterInPx?: number
  showItemIndex?: boolean
  roundInPx?: number
  customContainerStyle?: React.CSSProperties
  customContainerClass?: string
 
  children?: React.ReactNode

}

export function Masonry({
  columns,
  gutterInPx = 3,
  showItemIndex = false,
  roundInPx = 5,
  customContainerStyle,
  customContainerClass,

  children,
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
     {children}
    </div>
  )
}
