import React from 'react';
import Card from '../common/Card';
import { IconCheckCircle } from '../../assets/icons/Icons';
import './PolicyCard.scss';

const PolicyCard = ({ policy }) => {
  return (
    <Card
      title={policy.title}
      subtitle={policy.summary}
      headerAction={<span className="badge badge--info">{policy.category}</span>}
      className="policy-card"
    >
      <ul className="policy-card__points">
        {policy.points.map((point, index) => (
          <li key={index} className="policy-card__point">
            <span className="policy-card__bullet">
              <IconCheckCircle size={16} />
            </span>
            <span className="policy-card__text">{point}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default PolicyCard;
