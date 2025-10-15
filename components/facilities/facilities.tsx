import Gallery from '@/components/gallery'

const gallerySections = [
  {
    images: [
      {
        src: '/images/facilities/f11.jpg',
        alt: 'Coastal cliffs and ocean view'
      }
    ]
  },
  {
    type: 'grid',
    images: [
      {
        src: '/images/facilities/f5.jpg',
        alt: 'Silhouettes on beach'
      },
      {
        src: '/images/facilities/f5.jpg',
        alt: 'Snowy mountain peaks'
      },
      {
        src: '/images/facilities/f5.jpg',
        alt: 'Rolling green hills'
      },
      {
        src: '/images/facilities/f5.jpg',
        alt: 'Sunset landscape'
      }
    ]
  },
  {
    type: 'grid',
    images: [
      {
        src: '/images/facilities/f9.jpg',
        alt: 'Silhouettes on beach'
      },
      {
        src: '/images/facilities/f7.jpg',
        alt: 'Snowy mountain peaks'
      },
      {
        src: '/images/facilities/f8.jpg',
        alt: 'Rolling green hills'
      },
      {
        src: '/images/facilities/f9.jpg',
        alt: 'Sunset landscape'
      }
    ]
  },
  {
    images: [
      {
        src: '/images/facilities/f11.jpg',
        alt: 'Coastal cliffs and ocean view'
      }
    ]
  }
]

const GalleryPage = () => {
  return <Gallery sections={gallerySections} />
}

export default GalleryPage
