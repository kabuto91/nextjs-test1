import React from 'react';

interface User {
  name: string;
  age: number;
}

interface UserContextType {
  user: User;
  setUser: React.Dispatch<React.SetStateAction<User>>;
}

// 创建Context对象
export const UserContext = React.createContext<UserContextType>({
  user: { name: 'Guest', age: 0 },
  setUser: () => {}
});