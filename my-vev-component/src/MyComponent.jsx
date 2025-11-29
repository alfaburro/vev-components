import React from 'react';
import { registerVevComponent } from '@vev/react';

const MyComponent = () => {
  return (
    <div style={{ padding: '20px', backgroundColor: '#f0f0f0', borderRadius: '8px' }}>
      <h2>Hello, Vev!</h2>
      <p>This is my first custom Vev component.</p>
    </div>
  );
};

registerVevComponent(MyComponent, {
  name: "My Awesome Component",
  description: "A simple example component for Vev",
});

export default MyComponent;
