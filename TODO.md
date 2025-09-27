direction ltr ttb
columns 
gutter(px)
show item index

      {displayImages.map((image, index) => (
        <div
          key={index}
          style={{ ...itemStyle, ...customItemStyle }}
          className={itemClass}
        >
          <ImageBox
            src={image.src}
            alt={image.name || 'No name'}
            fallbackSrc={imageFallbackSrc}
            className={styles['masonry-content']}
            onError={() => console.warn(`Failed to load image ${index + 1}`)}
          />

          <span
            style={{ ...itemMaskStyle, ...customItemMaskStyle }}
            className={itemMaskClass}
          >
            {index + 1}
          </span>
        </div>
      ))}