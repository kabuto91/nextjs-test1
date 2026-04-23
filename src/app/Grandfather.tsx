'use client';

import { useState } from 'react';
import { UserContext } from '../context/UserContext';
import Father from './Father'; // 导入父组件

const Grandfather = () => {
  const [user, setUser] = useState({ name: 'John Doe', age: 30 });
  
  return (
    // 使用Provider提供Context值
    <UserContext.Provider value={{ user, setUser }}>
      <div>
        <h1>爷爷组件</h1>
        <Father />
      </div>
    </UserContext.Provider>
  );
};

export default Grandfather;