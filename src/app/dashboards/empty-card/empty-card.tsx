import { Empty } from 'antd';
import React from 'react';
import './empty-card.css';

const EmptyCard = () => {
  return (
    <div className='empty-card-container'>
        <Empty />
    </div>
  )
}

export default EmptyCard