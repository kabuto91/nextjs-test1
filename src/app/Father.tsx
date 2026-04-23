import React from 'react';
import Child from './Child'; // 导入子组件

const Father = () => {
  return (
    <div>
      <h2>父组件</h2>
      <Child />
    </div>
  );
};

export default Father;