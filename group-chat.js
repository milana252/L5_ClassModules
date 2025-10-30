import { Chat } from './chat.js';

export class GroupChat extends Chat {
    #admin;
    #destroyed = false;

    constructor(participants = [], messageCount = 0, isActive = true, admin = "") {
        super(participants, messageCount, isActive);
        this.#admin = admin;
    }

    #checkAlive() {
        if (this.#destroyed) {
            throw new Error("Экземпляр чата был удалён и больше недоступен");
        }
    }

    get admin() {
        this.#checkAlive();
        return this.#admin;
    }

    set admin(newAdmin) {
        this.#checkAlive();
        this.#admin = newAdmin;
    }

    show() {
        this.#checkAlive();
        console.log("=== Group Chat ===");
        console.log("Участники:", this.participants);
        console.log("Количество сообщений:", this.messageCount);
        console.log("Активен:", this.isActive);
        console.log("Администратор:", this.#admin);
    }

    delete() {
        this.participants = null;
        this.messageCount = null;
        this.isActive = null;
        this.#admin = null;
        this.#destroyed = true;
        console.log("Групповой чат удален");
    }

    copy() {
        this.#checkAlive();
        return new GroupChat(
            [...this.participants],
            this.messageCount,
            this.isActive,
            this.admin
        );
    }

    static clone(chatInstance) {
        if (!(chatInstance instanceof GroupChat)) {
            throw new Error("Можно клонировать только экземпляры GroupChat");
        }
        chatInstance.#checkAlive();
        return new GroupChat(
            [...chatInstance.participants],
            chatInstance.messageCount,
            chatInstance.isActive,
            chatInstance.admin
        );
    }
}