import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { Page } from './components/Sections'
import { ScrollManager } from './components/ScrollManager'
import { AboutPage } from './components/AboutPage'
import { ContactPage } from './components/ContactPage'
import { CategoryPage, SolutionsIndexPage } from './components/SolutionsPages'
import { ProjectPage, ProjectsIndexPage } from './components/ProjectsPages'
import { NotFoundPage } from './components/NotFoundPage'
import { SHOW_PROJECTS } from './config/site'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Page />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/solutions" element={<SolutionsIndexPage />} />
        <Route path="/solutions/:slug" element={<CategoryPage />} />
        {/* Hidden while SHOW_PROJECTS is false: /projects URLs fall through to the not-found view below. */}
        {SHOW_PROJECTS && <Route path="/projects" element={<ProjectsIndexPage />} />}
        {SHOW_PROJECTS && <Route path="/projects/:slug" element={<ProjectPage />} />}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
