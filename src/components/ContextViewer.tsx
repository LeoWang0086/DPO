import React from 'react';
import { Message } from '../types';
import { ChatMessage } from './ChatMessage';

interface Props {
  messages: Message[];
}

const ContextViewer: React.FC<Props> = ({ messages }) => {
  return (
    <div className="space-y-2">
      {messages.map((msg, idx) => (
        <ChatMessage key={idx} role={msg.role} content={msg.content} />
      ))}
    </div>
  );
};

export default ContextViewer;
