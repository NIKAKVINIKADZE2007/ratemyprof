import { AuthView, UniversityDomainInfo } from '../auth/types';

export interface SignInFormProps {
  onSwitchView: (view: AuthView) => void;
  onSuccess: (email: string, uni: UniversityDomainInfo | null) => void;
  onGoogleSuccess: () => void;
}
