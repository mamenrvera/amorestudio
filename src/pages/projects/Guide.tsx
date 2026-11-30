import ProjectShell from '../../components/projects/ProjectShell';
import { getProject } from '../../data/projects';
import GuideDemo from '../../demos/guide/GuideDemo';

export default function Guide() {
  return <ProjectShell project={getProject('guia-boda')!} demo={<GuideDemo />} />;
}