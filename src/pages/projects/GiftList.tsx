import ProjectShell from '../../components/projects/ProjectShell';
import { getProject } from '../../data/projects';
import GiftDemo from '../../demos/gifts/GiftDemo';

export default function GiftList() {
  return <ProjectShell project={getProject('lista-regalos')!} demo={<GiftDemo />} />;
}