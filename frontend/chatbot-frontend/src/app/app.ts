import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';   // <-- Add this
import axios from 'axios';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],           // <-- Include here
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  messages: any[] = [];
  userInput: string = '';

  async sendMessage() {
    if (!this.userInput.trim()) return;

    this.messages.push({ sender: 'You', text: this.userInput });

    const response = await axios.post('http://localhost:5000/chat', {
      message: this.userInput
    });

    this.messages.push({ sender: 'Bot', text: response.data.reply });
    this.userInput = '';
  }
}
