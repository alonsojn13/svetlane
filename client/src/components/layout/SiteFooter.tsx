import { Container } from './Container'

function SiteFooter() {
  return (
    <footer className='mt-auto'>
      <Container className='flex flex-col justify-center items-center pb-10 pt-30 mb-20 text-secondary'>
        <p className='text-sm'>Svetlane. </p>
        <span className='text-[10px]'>© {new Date().getFullYear()} Verstane Labs. </span>
      </Container>
    </footer>
  )
}

export default SiteFooter