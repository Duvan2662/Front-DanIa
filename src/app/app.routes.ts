import { Routes } from '@angular/router';
import { ChatPage } from './chatBot/pages/chat-page/chat-page';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'chat',
    pathMatch: 'full'

  },
  {
    path: 'chat',
    component: ChatPage
  }
];
