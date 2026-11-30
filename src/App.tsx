import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom'

import { Page } from './components/Sections'
import { ScrollManager } from './components/ScrollManager'
import { AboutPage } from './components/AboutPage'
import { ContactPage } from './components/ContactPage'
import { CategoryPage, SolutionsIndexPage } from './components/SolutionsPages'
import { ProjectPage, ProjectsIndexPage } from './components/ProjectsPages'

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
        <Route path="/projects" element={<ProjectsIndexPage />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
