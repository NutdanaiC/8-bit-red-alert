import { type Rank, RANK_ORDER } from '../../types/agent';
import './RankBadge.css';

interface RankBadgeProps {
  rank: Rank;
}

export function RankBadge({ rank }: RankBadgeProps) {
  const rankIdx = RANK_ORDER.indexOf(rank);
  const stars = rankIdx + 1;

  return (
    <div className="rank-badge">
      <span className="rank-stars">
        {Array.from({ length: stars }, (_, i) => (
          <span key={i} className="star">★</span>
        ))}
        {Array.from({ length: 6 - stars }, (_, i) => (
          <span key={i} className="star empty">☆</span>
        ))}
      </span>
      <span className="rank-name">{rank.toUpperCase()}</span>
    </div>
  );
}
