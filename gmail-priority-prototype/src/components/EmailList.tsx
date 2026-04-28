import type { MockEmail } from '../data/mockEmails';
import EmailRow from './EmailRow';

type Props = {
  emails: MockEmail[];
  priorityEnabled: boolean;
};

export default function EmailList({ emails, priorityEnabled }: Props) {
  return (
    <div className="flex-1 overflow-y-auto">
      {emails.map((email) => (
        <EmailRow key={email.id} email={email} priorityEnabled={priorityEnabled} />
      ))}
    </div>
  );
}
