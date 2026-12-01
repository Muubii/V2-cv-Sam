import { useEffect, useState } from 'react';
import Home from './pages/Home';
import Project from './pages/Project';
import projects from './data/projects';

// Tiny hash router (works on GitHub Pages without extra packages).
// "#/project/newwhite" opens a project page; anything else shows the home page.
const readRoute = () => {
  const match = window.location.hash.match(/^#\/project\/([\w-]+)/);
  return match ? match[1] : null;
};

function App() {
  const [slug, setSlug] = useState(readRoute);

  useEffect(() => {
    const onHash = () => setSlug(readRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // After switching page: project pages start at the top,
  // and links like "#work" from a project page scroll to that section on the home page.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    const target = !slug && id && !id.startsWith('/') ? document.getElementById(id) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [slug]);

  const project = slug ? projects.find((p) => p.slug === slug) : null;
  return project ? <Project project={project} /> : <Home />;
}

export default App;
