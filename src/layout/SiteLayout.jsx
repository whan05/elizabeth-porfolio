import Navbar from './Navbar'
import SectionDots from './SectionDots'

function SiteLayout({ children }) {
  return (
    <div className="site-shell">
      <Navbar />
      <SectionDots />
      <main>{children}</main>
    </div>
  )
}

export default SiteLayout
