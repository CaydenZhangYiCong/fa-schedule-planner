/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Task {
  id: string;
  name: string;
  classGroup: string;
  module: string;
  urgency: 'High' | 'Medium' | 'Low';
  type: 'Academic' | 'Sports' | 'Personal';
  dueDate: string;
  description: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
  status?: 'typing' | 'sent' | 'processing' | 'done';
}
