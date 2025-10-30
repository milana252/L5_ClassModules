export class Chat {
    #participants;      
    #messageCount;      
    #isActive;          
    #destroyed = false;

    constructor(participants = [], messageCount = 0, isActive = true) {
        this.#participants = participants;
        this.#messageCount = messageCount;
        this.#isActive = isActive;
    }

    #checkAlive() {
        if (this.#destroyed) {
            throw new Error("Экземпляр чата был удалён");
        }
    }

    get participants() {
        this.#checkAlive();
        return [...this.#participants];
    }

    get messageCount() {
        this.#checkAlive();
        return this.#messageCount;
    }

    get isActive() {
        this.#checkAlive();
        return this.#isActive;
    }

    set participants(newParticipants) {
        this.#checkAlive();
        this.#participants = [...newParticipants];
    }

    set messageCount(count) {
        this.#checkAlive();
        this.#messageCount = count;
    }

    set isActive(status) {
        this.#checkAlive();
        this.#isActive = status;
    }

    show() {
        this.#checkAlive();
        console.log('=== Chat ===');
        console.log('Участники:', this.#participants);
        console.log('Количество сообщений:', this.#messageCount);
        console.log('Активен:', this.#isActive);
    }

    delete() {
        this.#participants = [];
        this.#messageCount = 0;
        this.#isActive = false;
        this.#destroyed = true;
        console.log('Чат удален');
    }

    copy() {
        this.#checkAlive();
        return this;
    }

    #addSystemMessage() {
        this.#checkAlive();
        this.#messageCount++;
        console.log('Добавлено системное сообщение');
    }

    demonstratePrivateMethod() {
        this.#addSystemMessage();
    }

    static clone(original) {
        if (!(original instanceof Chat)) {
            throw new Error("Можно клонировать только экземпляры Chat");
        }
        original.#checkAlive();
        return new Chat(
            [...original.#participants],
            original.#messageCount,
            original.#isActive
        );
    }
}