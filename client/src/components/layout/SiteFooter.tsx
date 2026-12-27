import { Container } from './Container'

function SiteFooter() {
  return (
    <footer className='mt-auto'>
      <Container className='flex flex-col justify-center items-center p-6 mb-20'>
        <p className='text-md'>Svetlane. </p>
        <span className='text-sm'>© {new Date().getFullYear()} Verstane Labs. </span>
      </Container>
    </footer>
  )
}

export default SiteFooter