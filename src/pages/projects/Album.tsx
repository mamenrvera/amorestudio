import ProjectShell from '../../components/projects/ProjectShell';
import { getProject } from '../../data/projects';
import AlbumDemo from '../../demos/album/AlbumDemo';

export default function Album() {
  return <ProjectShell project={getProject('album')!} demo={<AlbumDemo />} />;
}