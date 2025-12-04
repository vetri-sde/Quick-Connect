import { Injectable } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  addDoc,
  query,
  orderBy,
  limit,
  where
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { ChatMessage } from './models/chat-message';
import { doc, getFirestore } from 'firebase/firestore';

@Injectable({
  providedIn: 'root'
})
export class ChatService {

  constructor(private firestore: Firestore) {}

  // For now, use a fixed conversation ID for testing
  private getMessagesCollectionRef() {
    return collection(this.firestore, 'messages');
  }

  getMessages(conversationId: string): Observable<ChatMessage[]> {
    const ref = this.getMessagesCollectionRef();
    const q = query(
      ref,
      where('conversationId', '==', conversationId),
      orderBy('timestamp', 'asc'),
      limit(50)
    );
    return collectionData(q, { idField: 'id' }) as Observable<ChatMessage[]>;
  }

  sendMessage(conversationId: string, senderId: string, receiverId: string, text: string): Promise<void> {
    const ref = this.getMessagesCollectionRef();
    return addDoc(ref, {
      conversationId,
      senderId,
      receiverId,
      text,
      timestamp: Date.now()
    } as ChatMessage).then(() => {});
  }
}
