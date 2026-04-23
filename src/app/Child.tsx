'use client';

import React, { useContext, use } from 'react';
import { UserContext } from '../context/UserContext'; // 从爷爷组件的Context文件导入

const Child = () => {
  // 使用useContext获取Context值
  const { user, setUser } = use(UserContext);
  
  const handleUpdateUser = () => {
    setUser({ ...user, name: 'Updated Name' });
  };

  return (
    <div>
      <h2>子组件</h2>
      <p>当前用户: {user.name}</p>
      <p>年龄: {user.age}</p>
      <button onClick={handleUpdateUser}>更新用户信息</button>
    </div>
  );
};

export default Child;