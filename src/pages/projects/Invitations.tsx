import ProjectShell from '../../components/projects/ProjectShell';
import { getProject } from '../../data/projects';
import InvitationDemo from '../../demos/invitations/InvitationDemo';

export default function Invitations() {
  return <ProjectShell project={getProject('invitaciones')!} demo={<InvitationDemo />} />;
}