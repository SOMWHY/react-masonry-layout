import { Masonry } from '../components/Masonry'
import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof Masonry> = {
  title: 'Components/Masonry',
  component: Masonry,
  argTypes: {
    columns: {
      control: { type: 'number', min: 1, max: 6 },
      description: 'Number of columns in the masonry layout',
    },
    gutterInPx: {
      control: { type: 'number', min: 0, max: 20 },
      description: 'Gap between items in pixels',
    },
    showItemIndex: {
      control: 'boolean',
      description: 'Whether to show index overlay on items',
    },
    roundInPx: {
      control: { type: 'number', min: 0, max: 20 },
      description: 'Border radius of items in pixels',
    },
    imagesArray: {
      control: 'object',
      description: 'Array of images to display',
    },
    imageFallbackSrc: {
      control: 'text',
      description: 'Fallback image source when main image fails to load',
    },
    customContainerClass: {
      control: 'text',
      description: 'Custom CSS class for the container',
    },
    customItemClass: {
      control: 'text',
      description: 'Custom CSS class for each item',
    },
    customItemMaskClass: {
      control: 'text',
      description: 'Custom CSS class for the item mask',
    },
  },
}

export default meta

type Story = StoryObj<typeof Masonry>

// 默认配置
export const Default: Story = {
  args: {
    columns: 3,
    gutterInPx: 3,
    showItemIndex: false,
    roundInPx: 5,
    imagesArray: [
      { src: 'https://picsum.photos/450/400?image=175', name: 'Test Image' },
      { src: 'https://picsum.photos/350/500?image=80', name: 'Test Image' },
      { src: 'https://picsum.photos/250/300?image=185', name: 'Test Image' },
      { src: 'https://picsum.photos/350/100?image=275', name: 'Test Image' },
      { src: 'https://picsum.photos/550/300?image=200', name: 'Test Image' },
      { src: 'https://picsum.photos/150/200?image=215', name: 'Test Image' },
      { src: 'https://picsum.photos/250/400?image=275', name: 'Test Image' },
    ],
  },
}

// 显示索引
export const WithIndexOverlay: Story = {
  args: {
    ...Default.args,
    showItemIndex: true,
  },
  name: 'With Index Overlay',
}

// 不完整图片数据
export const WithIncompleteImages: Story = {
  args: {
    columns: 3,
    gutterInPx: 3,
    showItemIndex: true,
    roundInPx: 5,
    imagesArray: [
      { src: 'https://picsum.photos/300/200?image=1', name: 'Complete image' },
      { src: 'https://picsum.photos/250/300?image=2' }, // Missing name
      { name: 'Missing source image' }, // Missing src
      { src: 'https://invalid-url-that-will-fail.com/image.jpg', name: 'Invalid URL' },
      {}, // Empty object
      { src: 'https://picsum.photos/350/250?image=3', name: 'Another complete image' },
    ],
    imageFallbackSrc: 'https://via.placeholder.com/300x200/ff6b6b/ffffff?text=Image+Not+Found',
  },
  name: 'With Incomplete Images',
}


export const FourColumns: Story = {
  args: {
    ...Default.args,
    columns: 4,
  },
  name: 'Four Columns',
}

export const LargeGutter: Story = {
  args: {
    ...Default.args,
    gutterInPx: 10,
  },
  name: 'Large Gutter',
}

export const RoundedCorners: Story = {
  args: {
    ...Default.args,
    roundInPx: 15,
  },
  name: 'Rounded Corners',
}