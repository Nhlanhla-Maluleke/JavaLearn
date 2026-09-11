import Badge from '../common/Badge';
import { STATUS_TONE, STATUS_LABEL } from '../../utils/contentStatus';

export default function ContentStatusBadge({ status }) {
  return <Badge tone={STATUS_TONE[status] || 'neutral'}>{STATUS_LABEL[status] || status}</Badge>;
}
