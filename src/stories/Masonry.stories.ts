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
  
    customContainerClass: {
      control: 'text',
      description: 'Custom CSS class for the container',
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