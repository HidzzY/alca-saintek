import { FlaskConical, Sigma, Zap } from 'lucide-react';
import { SubjectId } from '../types';

interface SubjectIconProps {
  subjectId: SubjectId;
  className?: string;
}

export function SubjectIcon({ subjectId, className = 'w-5 h-5' }: SubjectIconProps) {
  switch (subjectId) {
    case 'matematika':
      return <Sigma className={className} aria-hidden="true" />;
    case 'fisika':
      return <Zap className={className} aria-hidden="true" />;
    case 'kimia':
      return <FlaskConical className={className} aria-hidden="true" />;
  }
}
