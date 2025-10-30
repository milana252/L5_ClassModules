import { GroupChat } from './group-chat.js';

const chats = [
    new GroupChat(
        ['Иван Петров', 'Мария Сидорова', 'Алексей Козлов'], 
        5,  
        true, 
        'Иван Петров'
    ),
    new GroupChat(
        ['Елена Волкова', 'Дмитрий Соколов'], 
        1,  
        false, 
        'Елена Волкова'
    )
];

console.log('Демонстрация работы с чатами');

chats[0].show();
chats[1].show();

console.log('\nДополнительные возможности');

console.log(`Участники первого чата: ${chats[0].participants}`);
chats[0].participants = ['Иван Петров', 'Мария Сидорова', 'Алексей Козлов', 'Новый Участник'];
console.log(`Новые участники: ${chats[0].participants}`);

const copyChat = chats[0].copy();
console.log('Создана копия чата:');
copyChat.show();

const clonedChat = GroupChat.clone(chats[1]);
console.log('Создан клон чата:');
clonedChat.show();

console.log('Копия и оригинал - один объект?', chats[0] === copyChat);
console.log('Клон и оригинал - один объект?', chats[1] === clonedChat);

console.log(`Администратор второго чата: ${chats[1].admin}`);
chats[1].admin = 'Дмитрий Соколов';
console.log(`Новый администратор: ${chats[1].admin}`);
chats[1].show();