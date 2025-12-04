import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService } from './chat.service';
import { ChatMessage } from './models/chat-message';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {

  messages$: Observable<ChatMessage[]> | undefined;
  newMessage: string = '';

  // Temporary hard-coded IDs for dev
  currentUserId = 'user_vetri';
  otherUserId = 'user_demo';
  conversationId = 'vetri_demo_conversation';

  constructor(private chatService: ChatService) {}

  ngOnInit(): void {
    this.messages$ = this.chatService.getMessages(this.conversationId);
  }

  async send() {
    const text = this.newMessage.trim();
    if (!text) return;

    await this.chatService.sendMessage(
      this.conversationId,
      this.currentUserId,
      this.otherUserId,
      text
    );

    this.newMessage = '';
  }
}
