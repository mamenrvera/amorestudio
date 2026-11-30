import ProjectShell from '../../components/projects/ProjectShell';
import { getProject } from '../../data/projects';
import WeddingDemo from '../../demos/wedding/WeddingDemo';

export default function WeddingWebsite() {
  return <ProjectShell project={getProject('wedding-website')!} demo={<WeddingDemo />} />;
}