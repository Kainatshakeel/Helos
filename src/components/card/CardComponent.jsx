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
          
          backgroundColor: color,
borderRadius:20,
          height:height,
          
        }}
      >
        {content}
      </Card>
    </div>
  );
}

CardComponent.PropTypes={
  title: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  className: PropTypes.string.isRequired,
  height: PropTypes.string,

}

export default CardComponent;
