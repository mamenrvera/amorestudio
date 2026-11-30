import ProjectShell from '../../components/projects/ProjectShell';
import { getProject } from '../../data/projects';
import SeatingDemo from '../../demos/seating/SeatingDemo';

export default function Seating() {
  return <ProjectShell project={getProject('organizador-mesas')!} demo={<SeatingDemo />} />;
}