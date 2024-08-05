import PropTypes from 'prop-types';
import { Card } from 'antd';

const CardComponent = ({ title, color, content, className, height }) => {
  return (
    <div className={className}>
      <Card
        size='small'
        title={title}
        bordered={false}
        style={{
          // background: 'linear-gradient(to right, rgba(6, 11, 40, 0.94) 0%, rgba(10, 14, 35, 0.49) 100%)',
          background: color,
          borderRadius: 20,
          height: height,
        }}
      >
        {content}
      </Card>
    </div>
  );
}

CardComponent.propTypes = {
  title: PropTypes.string.isRequired,
  content: PropTypes.node.isRequired,
  className: PropTypes.string.isRequired,
  height: PropTypes.string,
}

export default CardComponent;
