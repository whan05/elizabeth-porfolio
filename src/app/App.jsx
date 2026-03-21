import SiteLayout from '../layout/SiteLayout'
import HomePage from '../pages/home/HomePage'
import useScrollReveal from '../hooks/useScrollReveal'
import useSectionPager from '../hooks/useSectionPager'

function App() {
  useScrollReveal()
  useSectionPager()

  return (
    <SiteLayout>
      <HomePage />
    </SiteLayout>
  )
}

export default App
