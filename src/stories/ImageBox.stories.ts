import { ImageBox } from '../components/ImageBox'
import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof ImageBox> = {
  title: 'Components/ImageBox',
  component: ImageBox,
  argTypes: {
    src: {
      control: 'text',
      description: 'Image source URL',
    },
    alt: {
      control: 'text',
      description: 'Alternative text for the image',
    },
    index: {
      control: 'number',
      description: 'Index number to display on the mask',
    },
    roundInPx: {
      control: { type: 'number', min: 0, max: 20 },
      description: 'Border radius in pixels',
    },
    gutterInPx: {
      control: { type: 'number', min: 0, max: 20 },
      description: 'Bottom margin in pixels',
    },
    fallbackSrc: {
      control: 'text',
      description: 'Fallback image source when main image fails to load',
    },
    customClass: {
      control: 'text',
      description: 'Custom CSS class for the item',
    },
    customMaskClass: {
      control: 'text',
      description: 'Custom CSS class for the mask',
    },
    onLoad: { action: 'loaded' },
    onError: { action: 'error' },
  },
}

export default meta

type Story = StoryObj<typeof ImageBox>

export const Default: Story = {
  args: {
    src: 'https://picsum.photos/300/200?image=1',
    alt: 'A beautiful landscape',
  },
}

export const WithIndex: Story = {
  args: {
    ...Default.args,
    index: 1,
  },
  name: 'With Index',
}

export const WithCustomStyles: Story = {
  args: {
    ...Default.args,
    index: 1,
    roundInPx: 10,
    gutterInPx: 5,
    customStyle: {
      boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
    },
    customMaskStyle: {
      background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
    },
  },
  name: 'With Custom Styles',
}