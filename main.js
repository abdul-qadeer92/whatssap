 <script>
        // === ڈیٹا ===
        const contacts = [
            {
                id: 1, name: "احمد خان", phone: "+92 321 9876543",
                avatar: "https://picsum.photos/seed/ahmed1/100/100",
                online: true, lastSeen: "آن لائن",
                about: "زندگی ایک سفر ہے 🌍",
                pinned: true, unread: 3,
                messages: [
                    { id: 1, text: "السلام علیکم! کیسے ہو؟", time: "9:30 AM", incoming: true, date: "آج" },
                    { id: 2, text: "وعلیکم السلام! الحمدللہ ٹھیک ہوں", time: "9:31 AM", incoming: false, ticks: "double-blue", date: "آج" },
                    { id: 3, text: "آج ملاقتیں کیس تھیں؟", time: "9:32 AM", incoming: true, date: "آج" },
                    { id: 4, text: "بہت اچھی تھی! سب لوگ آئے تھے", time: "9:33 AM", incoming: false, ticks: "double-blue", date: "آج" },
                    { id: 5, text: "کل شام کو چائے پئیں گے؟", time: "9:35 AM", incoming: true, date: "آج" },
                    { id: 6, text: "جی بی شک کیا! 5 بجے آ جاؤ", time: "9:36 AM", incoming: false, ticks: "double", date: "آج" },
                ]
            },
            {
                id: 2, name: "فاطمہ بی بی", phone: "+92 333 4567890",
                avatar: "https://picsum.photos/seed/fatima2/100/100",
                online: false, lastSeen: "آج 2:15 PM کو دیکھا",
                about: "محنت کا پھل میٹھا ہوتا ہے ✨",
                pinned: true, unread: 0,
                messages: [
                    { id: 1, text: "فاطمہ بی بی سلام!", time: "1:00 PM", incoming: false, ticks: "double-blue", date: "آج" },
                    { id: 2, text: "وعلیکم السلام احمد بھائی!", time: "1:05 PM", incoming: true, date: "آج" },
                    { id: 3, text: "پروجیکٹ رپورٹ بھیج دیں؟", time: "1:10 PM", incoming: false, ticks: "double-blue", date: "آج" },
                    { id: 4, text: "جی ابھی بھیجتی ہوں", time: "1:15 PM", incoming: true, date: "آج" },
                    { id: 5, type: "document", name: "Project_Report.pdf", size: "2.4 MB", time: "1:20 PM", incoming: true, date: "آج" },
                    { id: 6, text: "شکریہ! بہت اچھی رپورٹ ہے", time: "1:30 PM", incoming: false, ticks: "double-blue", date: "آج" },
                ]
            },
            {
                id: 3, name: "فیملی گروپ 👨‍👩‍👧‍👦", phone: "گروپ · 8 ممبرز",
                avatar: "https://picsum.photos/seed/family3/100/100",
                online: false, lastSeen: "",
                about: "ہماری پیاری فیملی",
                pinned: false, unread: 12, isGroup: true,
                messages: [
                    { id: 1, text: "آج رات کھانا سب مل کر کھائیں!", time: "6:00 PM", incoming: true, sender: "امی", date: "آج" },
                    { id: 2, text: "جی امی! میں ٹائم پر آ جاؤں گا", time: "6:05 PM", incoming: false, ticks: "double", date: "آج" },
                    { id: 3, text: "میں بھی آ رہی ہوں", time: "6:10 PM", incoming: true, sender: "نورین", date: "آج" },
                    { id: 4, text: "بیرانی بنانا ہے آج!", time: "6:15 PM", incoming: true, sender: "خالہ", date: "آج" },
                    { id: 5, type: "image", src: "https://picsum.photos/seed/biryani99/400/300", time: "6:20 PM", incoming: true, sender: "خالہ", date: "آج" },
                    { id: 6, text: "واہ! منہ میں پانی آ گیا 😋", time: "6:22 PM", incoming: false, ticks: "double-blue", date: "آج" },
                ]
            },
            {
                id: 4, name: "بلال اکبر", phone: "+92 345 6789012",
                avatar: "https://picsum.photos/seed/bilal4/100/100",
                online: true, lastSeen: "آن لائن",
                about: "کوڈر لائف 💻",
                pinned: false, unread: 1,
                messages: [
                    { id: 1, text: "یار نیا پروجیکٹ شروع کیا ہے!", time: "11:00 AM", incoming: true, date: "آج" },
                    { id: 2, text: "واہ! کیا پروجیکٹ ہے؟", time: "11:05 AM", incoming: false, ticks: "double-blue", date: "آج" },
                    { id: 3, text: "E-commerce ویب سائٹ React میں بنا رہا ہوں", time: "11:08 AM", incoming: true, date: "آج" },
                    { id: 4, text: "بہت اچھا! مدد چاہیے تو بتانا", time: "11:10 AM", incoming: false, ticks: "double-blue", date: "آج" },
                    { id: 5, text: "ہاں یار! گڈ گائیڈ لنگ کا کوڈ بھیج دو", time: "11:15 AM", incoming: true, date: "آج" },
                ]
            },
            {
                id: 5, name: "سارہ احمد", phone: "+92 312 3456789",
                avatar: "https://picsum.photos/seed/sarah5/100/100",
                online: false, lastSeen: "کل 11:30 PM کو دیکھا",
                about: "پڑھائی لکھائی 📚",
                pinned: false, unread: 0,
                messages: [
                    { id: 1, text: "سلام سارہ! امتحان کیسے چل رہے ہیں؟", time: "کیل 8:00 PM", incoming: false, ticks: "double-blue", date: "گزشتہ کل" },
                    { id: 2, text: "وعلیکم السلام! الحمدللہ اچھے جا رہے ہیں", time: "کیل 8:30 PM", incoming: true, date: "گزشتہ کل" },
                    { id: 3, text: "دعا کریں کامیاب ہوں", time: "کیل 8:31 PM", incoming: true, date: "گزشتہ کل" },
                    { id: 4, text: "ان شاء اللہ! ضرور کامیاب ہوگی", time: "کیل 8:35 PM", incoming: false, ticks: "double-blue", date: "گزشتہ کل" },
                ]
            },
            {
                id: 6, name: "دفتری گروپ 💼", phone: "گروپ · 15 ممبرز",
                avatar: "https://picsum.photos/seed/office6/100/100",
                online: false, lastSeen: "",
                about: "آفس ٹیم",
                pinned: false, unread: 5, isGroup: true,
                messages: [
                    { id: 1, text: "اجلاس 10 بجے ہوگا", time: "9:00 AM", incoming: true, sender: "مینیجر صاحب", date: "آج" },
                    { id: 2, text: "جی حاضر ہوں گے", time: "9:05 AM", incoming: false, ticks: "double", date: "آج" },
                    { id: 3, text: "تمام لوگ وقت پر آئیں", time: "9:10 AM", incoming: true, sender: "مینیجر صاحب", date: "آج" },
                    { id: 4, type: "document", name: "Meeting_Agenda.docx", size: "156 KB", time: "9:15 AM", incoming: true, sender: "اسسٹنٹ", date: "آج" },
                    { id: 5, text: "پrezentation تیار ہے", time: "9:30 AM", incoming: true, sender: "علی", date: "آج" },
                ]
            },
            {
                id: 7, name: "عمر فاروق", phone: "+92 300 5678901",
                avatar: "https://picsum.photos/seed/umar7/100/100",
                online: false, lastSeen: "آج 8:45 AM کو دیکھا",
                about: "کرکٹ ❤️",
                pinned: false, unread: 0,
                messages: [
                    { id: 1, text: "کل میچ دیکھا؟", time: "آج 8:00 AM", incoming: true, date: "آج" },
                    { id: 2, text: "ہاں! بہت دلچسپ تھا", time: "آج 8:05 AM", incoming: false, ticks: "double-blue", date: "آج" },
                    { id: 3, text: "آخری اوور میں تو دل ہی نکلا تھا", time: "آج 8:06 AM", incoming: false, ticks: "double-blue", date: "آج" },
                    { id: 4, text: "ہاں بھائی! کیا میچ تھا 🔥", time: "آج 8:10 AM", incoming: true, date: "آج" },
                ]
            },
            {
                id: 8, name: "عائشہ صدیقی", phone: "+92 316 7890123",
                avatar: "https://picsum.photos/seed/aisha8/100/100",
                online: true, lastSeen: "آن لائن",
                about: "خوش رہو 😊",
                pinned: false, unread: 2,
                messages: [
                    { id: 1, text: "عائشہ! birthday مبارک ہو 🎂🎉", time: "12:00 AM", incoming: false, ticks: "double-blue", date: "آج" },
                    { id: 2, text: "شکریہ بہت بہت شکریہ! 🥰", time: "12:05 AM", incoming: true, date: "آج" },
                    { id: 3, type: "image", src: "https://picsum.photos/seed/cake88/400/300", time: "12:10 AM", incoming: true, date: "آج" },
                    { id: 4, text: "واہ کیا کیک ہے! کس نے بنایا؟", time: "12:11 AM", incoming: false, ticks: "double-blue", date: "آج" },
                    { id: 5, text: "امی نے بنایا تھا ❤️", time: "12:15 AM", incoming: true, date: "آج" },
                ]
            },
            {
                id: 9, name: "حمزہ شیخ", phone: "+92 322 8901234",
                avatar: "https://picsum.photos/seed/hamza9/100/100",
                online: false, lastSeen: "گزشتہ کل 10:00 PM کو دیکھا",
                about: "گیمر 👾",
                pinned: false, unread: 0,
                messages: [
                    { id: 1, text: "آج گیم کھیلیں گے؟", time: "گزشتہ کل 9:00 PM", incoming: true, date: "گزشتہ کل" },
                    { id: 2, text: "ہاں! 10 بجے آن لائن آؤ", time: "گزشتہ کل 9:05 PM", incoming: false, ticks: "double", date: "گزشتہ کل" },
                    { id: 3, text: "اچھا یار!", time: "گزشتہ کل 9:06 PM", incoming: true, date: "گزشتہ کل" },
                ]
            },
            {
                id: 10, name: "نادیہ رضا", phone: "+92 334 9012345",
                avatar: "https://picsum.photos/seed/nadia10/100/100",
                online: false, lastSeen: "آج 3:30 PM کو دیکھا",
                about: "آرٹسٹ 🎨",
                pinned: false, unread: 0,
                messages: [
                    { id: 1, type: "image", src: "https://picsum.photos/seed/art77/400/300", time: "آج 3:00 PM", incoming: true, date: "آج" },
                    { id: 2, text: "کیا خوبصورت پینٹنگ ہے!", time: "آج 3:05 PM", incoming: false, ticks: "double-blue", date: "آج" },
                    { id: 3, text: "شکریہ! یہ میرا نیا کام ہے", time: "آج 3:10 PM", incoming: true, date: "آج" },
                    { id: 4, text: "بہت خوبصورت ہے! میرے لیے بھی بنا دو 😄", time: "آج 3:15 PM", incoming: false, ticks: "double-blue", date: "آج" },
                ]
            }
        ];

        // ایموجی لسٹ
        const emojis = [
            "😀","😃","😄","😁","😆","😅","🤣","😂","🙂","🙃",
            "😉","😊","😇","🥰","😍","🤩","😘","😗","😚","😙",
            "🥲","😋","😛","😜","🤪","😝","🤑","🤗","🤭","🫢",
            "🤫","🤔","🫡","🤐","🤨","😐","😑","😶","🫥","😏",
            "😒","🙄","😬","🤥","😌","😔","😪","🤤","😴","😷",
            "🤒","🤕","🤢","🤮","🥵","🥶","🥴","😵","🤯","🤠",
            "🥳","🥸","😎","🤓","🧐","😕","🫤","😟","🙁","😮",
            "😯","😲","😳","🥺","🥹","😦","😧","😨","😰","😥",
            "😢","😭","😱","😖","😣","😞","😓","😩","😫","🥱",
            "😤","😡","😠","🤬","😈","👿","💀","☠️","💩","🤡",
            "👹","👺","👻","👽","👾","🤖","😺","😸","😹","😻",
            "❤️","🧡","💛","💚","💙","💜","🖤","🤍","🤎","💔",
            "❣️","💕","💞","💓","💗","💖","💘","💝","💟","♥️",
            "👍","👎","👊","✊","🤛","🤜","👏","🙌","👐","🤲",
            "🤝","🙏","✌️","🤞","🫰","🤟","🤘","👌","🤌","🤏",
            "👋","🤚","✋","🖖","🫱","🫲","🔥","⭐","🌟","✨",
            "💫","🎉","🎊","🎈","🎁","🏆","🥇","🎯","💪","🚀"
        ];

        // === اسٹیٹ ===
        let activeChat = null;
        let replyTo = null;
        let contextMsg = null;
        let currentFilter = 'all';

        // === لوڈنگ ===
        setTimeout(() => {
            document.getElementById('loadingScreen').classList.add('hidden');
        }, 2000);

        // === چیٹ لسٹ رینڈر ===
        function renderChatList() {
            const list = document.getElementById('chatList');
            const search = document.getElementById('searchInput').value.toLowerCase();
            let filtered = contacts.filter(c => {
                if (search && !c.name.toLowerCase().includes(search)) return false;
                if (currentFilter === 'unread' && c.unread === 0) return false;
                if (currentFilter === 'groups' && !c.isGroup) return false;
                return true;
            });

            // پن شد سب سے اوپر
            filtered.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

            list.innerHTML = filtered.map(c => {
                const lastMsg = c.messages[c.messages.length - 1];
                let lastText = '';
                if (lastMsg) {
                    if (lastMsg.type === 'image') lastText = '<i class="fas fa-image" style="margin-right:4px;"></i> تصویر';
                    else if (lastMsg.type === 'document') lastText = '<i class="fas fa-file" style="margin-right:4px;"></i> ' + lastMsg.name;
                    else if (lastMsg.type === 'audio') lastText = '<i class="fas fa-microphone" style="margin-right:4px;"></i> آڈیو';
                    else {
                        let prefix = '';
                        if (lastMsg.sender) prefix = `<span style="color:var(--wa-green);font-weight:500;">${lastMsg.sender}:</span> `;
                        lastText = prefix + lastMsg.text;
                    }
                }

                let ticksHtml = '';
                if (lastMsg && !lastMsg.incoming) {
                    if (lastMsg.ticks === 'double-blue') ticksHtml = '<i class="fas fa-check-double ticks"></i>';
                    else if (lastMsg.ticks === 'double') ticksHtml = '<i class="fas fa-check-double ticks single"></i>';
                    else if (lastMsg.ticks === 'single') ticksHtml = '<i class="fas fa-check ticks single"></i>';
                    else ticksHtml = '<i class="fas fa-clock ticks clock"></i>';
                }

                return `
                    <div class="chat-item ${activeChat && activeChat.id === c.id ? 'active' : ''}" onclick="openChat(${c.id})" oncontextmenu="chatContextMenu(event, ${c.id})">
                        <div class="avatar-wrapper">
                            <img src="${c.avatar}" alt="${c.name}" class="avatar">
                            ${c.online ? '<div class="online-dot"></div>' : ''}
                        </div>
                        <div class="chat-info">
                            <div class="top-row">
                                <span class="name">${c.name}</span>
                                <span class="time ${c.unread > 0 ? 'unread' : ''}">${lastMsg ? lastMsg.time : ''}</span>
                            </div>
                            <div class="bottom-row">
                                <span class="last-msg">${ticksHtml}${lastText}</span>
                                ${c.unread > 0 ? `<span class="unread-badge">${c.unread}</span>` : ''}
                                ${c.pinned ? '<i class="fas fa-thumbtack pin-icon"></i>' : ''}
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }

        // === چیٹ کھولیں ===
        function openChat(id) {
            activeChat = contacts.find(c => c.id === id);
            if (!activeChat) return;

            activeChat.unread = 0;
            renderChatList();

            document.getElementById('defaultScreen').style.display = 'none';
            document.getElementById('activeChatView').style.display = 'flex';
            document.getElementById('chatArea').classList.add('mobile-open');

            document.getElementById('chatAvatar').src = activeChat.avatar;
            document.getElementById('chatName').textContent = activeChat.name;
            updateChatStatus();

            renderMessages();

            // کانٹیکٹ پینل اپڈیٹ
            document.getElementById('panelAvatar').src = activeChat.avatar;
            document.getElementById('panelName').textContent = activeChat.name;
            document.getElementById('panelPhone').textContent = activeChat.phone;
            document.getElementById('panelAbout').textContent = activeChat.about;
            document.getElementById('panelNumber').textContent = activeChat.phone;
            document.getElementById('panelBlockName').textContent = activeChat.name;
            document.getElementById('panelReportName').textContent = activeChat.name;

            closeReply();
            closeEmoji();
            closeContactPanel();

            // فوکس ان پٹ
            setTimeout(() => {
                document.getElementById('msgInput').focus();
            }, 100);
        }

        function updateChatStatus() {
            const statusEl = document.getElementById('chatStatus');
            if (activeChat.online) {
                statusEl.textContent = 'آن لائن';
                statusEl.className = 'contact-status online';
            } else if (activeChat.isGroup) {
                statusEl.textContent = activeChat.phone;
                statusEl.className = 'contact-status';
            } else {
                statusEl.textContent = activeChat.lastSeen;
                statusEl.className = 'contact-status';
            }
        }

        // === میسج رینڈر ===
        function renderMessages() {
            const body = document.getElementById('chatBody');
            if (!activeChat) return;

            let html = `<div class="encrypted-notice"><span><i class="fas fa-lock" style="font-size:10px;"></i> پیغامات اینڈ-ٹو-اینڈ انکرپٹڈ ہیں</span></div>`;
            html += `<div class="date-divider"><span>آج</span></div>`;

            activeChat.messages.forEach(msg => {
                html += renderSingleMessage(msg);
            });

            // ٹائپنگ انڈیکیٹر
            html += `<div class="typing-indicator" id="typingIndicator"><div class="message incoming"><div class="typing-dots"><span></span><span></span><span></span></div></div></div>`;

            body.innerHTML = html;
            body.scrollTop = body.scrollHeight;
        }

        function renderSingleMessage(msg) {
            const cls = msg.incoming ? 'incoming' : 'outgoing';

            let ticksHtml = '';
            if (!msg.incoming) {
                if (msg.ticks === 'double-blue') ticksHtml = '<i class="fas fa-check-double msg-ticks"></i>';
                else if (msg.ticks === 'double') ticksHtml = '<i class="fas fa-check-double msg-ticks single"></i>';
                else ticksHtml = '<i class="fas fa-clock msg-ticks clock"></i>';
            }

            let contentHtml = '';

            // رپلائی ریفرنس
            if (msg.replyTo) {
                contentHtml += `<div class="msg-reply"><div class="reply-name">${msg.replyToName || 'آپ'}</div><div class="reply-text">${msg.replyTo}</div></div>`;
            }

            if (msg.type === 'image') {
                contentHtml += `<img src="${msg.src}" class="msg-image" onclick="viewImage('${msg.src}')">`;
                if (msg.text) contentHtml += `<div class="msg-text">${msg.text}</div>`;
            } else if (msg.type === 'document') {
                contentHtml += `<div class="msg-document"><div class="doc-icon"><i class="fas fa-file-pdf"></i></div><div class="doc-info"><div class="doc-name">${msg.name}</div><div class="doc-size">${msg.size}</div></div></div>`;
            } else if (msg.type === 'audio') {
                let bars = '';
                for (let i = 0; i < 30; i++) {
                    const delay = (Math.random() * 1).toFixed(2);
                    bars += `<div class="bar" style="animation-delay:${delay}s; height:${4 + Math.random() * 14}px;"></div>`;
                }
                contentHtml += `<div class="msg-audio"><button class="play-btn" onclick="this.querySelector('i').classList.toggle('fa-play');this.querySelector('i').classList.toggle('fa-pause')"><i class="fas fa-play"></i></button><div class="audio-wave">${bars}</div><div class="audio-duration">${msg.duration || '0:12'}</div></div>`;
            } else {
                contentHtml += `<div class="msg-text">${msg.text}</div>`;
            }

            const senderLine = msg.sender ? `<div style="font-size:12px;color:var(--wa-green);font-weight:600;margin-bottom:2px;">${msg.sender}</div>` : '';

            return `<div class="message ${cls}" oncontextmenu="msgContextMenu(event, ${msg.id})">${senderLine}${contentHtml}<div class="msg-meta"><span class="msg-time">${msg.time}</span>${ticksHtml}</div></div>`;
        }

        // === میسج بھیجیں ===
        function handleSend() {
            const input = document.getElementById('msgInput');
            const text = input.value.trim();
            if (!text || !activeChat) return;

            const now = new Date();
            const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });

            const newMsg = {
                id: Date.now(),
                text: text,
                time: timeStr,
                incoming: false,
                ticks: 'clock',
                date: 'آج'
            };

            if (replyTo) {
                newMsg.replyTo = replyTo.text;
                newMsg.replyToName = replyTo.incoming ? activeChat.name : 'آپ';
                closeReply();
            }

            activeChat.messages.push(newMsg);
            input.value = '';
            autoResize(input);
            toggleSendBtn();
            renderMessages();
            renderChatList();

            // ٹک اپڈیٹ - بھیجنے کے بعد
            setTimeout(() => {
                newMsg.ticks = 'double';
                renderMessages();
            }, 800);

            // نیلے ٹک - ریسیو ہونے کے بعد
            setTimeout(() => {
                newMsg.ticks = 'double-blue';
                renderMessages();
            }, 2000);

            // آٹو رپلائی
            simulateReply();
        }

        // === آٹو رپلائی سیمولیشن ===
        function simulateReply() {
            if (!activeChat || activeChat.isGroup) return;

            // ٹائپنگ دکھائیں
            setTimeout(() => {
                const indicator = document.getElementById('typingIndicator');
                if (indicator) {
                    indicator.classList.add('show');
                    const statusEl = document.getElementById('chatStatus');
                    statusEl.textContent = 'ٹائپ کر رہا ہے...';
                    statusEl.className = 'contact-status online';
                    const body = document.getElementById('chatBody');
                    body.scrollTop = body.scrollHeight;
                }
            }, 2500);

            // رپلائی بھیجیں
            const replies = [
                "جی بہت اچھا!",
                "شکریہ! 💕",
                "ہاں بالکل!",
                "میں سمجھ گیا/گی",
                "ان شاء اللہ!",
                "بہت خوب!",
                "جی ہاں",
                "acha theek hai",
                "مذاق کر رہے ہو 😂",
                "چلو پھیر!",
                "کوئی بات نہیں",
                "وقت ملے تو بات کریں گے",
                "ok done!",
                "بہت زبردست! 🔥",
                "الحق!",
                "یار یہ تو بہت اچھا ہے!",
                "ماشاءاللہ",
                "سب ٹھیک ہوگا ان شاء اللہ",
            ];

            setTimeout(() => {
                if (!activeChat) return;
                const indicator = document.getElementById('typingIndicator');
                if (indicator) indicator.classList.remove('show');

                updateChatStatus();

                const now = new Date();
                const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });

                const reply = {
                    id: Date.now(),
                    text: replies[Math.floor(Math.random() * replies.length)],
                    time: timeStr,
                    incoming: true,
                    date: 'آج'
                };

                activeChat.messages.push(reply);
                renderMessages();
                renderChatList();
            }, 4000 + Math.random() * 2000);
        }

        // === رپلائی ===
        function setReply(msgId) {
            if (!activeChat) return;
            const msg = activeChat.messages.find(m => m.id === msgId);
            if (!msg) return;

            replyTo = msg;
            document.getElementById('replyBar').classList.add('show');
            document.getElementById('replyName').textContent = msg.incoming ? activeChat.name : 'آپ';
            document.getElementById('replyText').textContent = msg.text || (msg.type === 'image' ? 'تصویر' : msg.name || 'آڈیو');
            document.getElementById('msgInput').focus();
            closeAllDropdowns();
        }

        function closeReply() {
            replyTo = null;
            document.getElementById('replyBar').classList.remove('show');
        }

        // === ایموجی ===
        function initEmojis() {
            const grid = document.getElementById('emojiGrid');
            grid.innerHTML = emojis.map(e => `<span onclick="insertEmoji('${e}')">${e}</span>`).join('');
        }

        function toggleEmoji() {
            const picker = document.getElementById('emojiPicker');
            picker.classList.toggle('show');
            closeAllDropdowns();
        }

        function closeEmoji() {
            document.getElementById('emojiPicker').classList.remove('show');
        }

        function insertEmoji(emoji) {
            const input = document.getElementById('msgInput');
            input.value += emoji;
            input.focus();
            toggleSendBtn();
        }

        function filterEmojis() {
            // سادہ فلٹرنگ
            const search = document.getElementById('emojiSearch').value;
            if (!search) {
                initEmojis();
            }
        }

        // === اٹیچمنٹ ===
        function attachFile() {
            const dd = document.getElementById('attachDD');
            dd.classList.toggle('show');
            closeEmoji();
            closeAllDropdowns();
        }

        function sendImageMsg() {
            if (!activeChat) return;
            const now = new Date();
            const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
            const seed = Math.floor(Math.random() * 9999);

            activeChat.messages.push({
                id: Date.now(), type: 'image',
                src: `https://picsum.photos/seed/${seed}/400/300`,
                time: timeStr, incoming: false, ticks: 'clock', date: 'آج'
            });

            renderMessages();
            renderChatList();
            closeAllDropdowns();
            showToast('تصویر بھیج دی گئی');
        }

        function sendDocMsg() {
            if (!activeChat) return;
            const now = new Date();
            const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });

            activeChat.messages.push({
                id: Date.now(), type: 'document',
                name: 'Document_' + Math.floor(Math.random() * 100) + '.pdf',
                size: (Math.random() * 5).toFixed(1) + ' MB',
                time: timeStr, incoming: false, ticks: 'clock', date: 'آج'
            });

            renderMessages();
            renderChatList();
            closeAllDropdowns();
            showToast('ڈاکومنٹ بھیج دی گئی');
        }

        // === کنٹیکسٹ مینو ===
        function msgContextMenu(e, msgId) {
            e.preventDefault();
            if (!activeChat) return;
            contextMsg = activeChat.messages.find(m => m.id === msgId);
            const menu = document.getElementById('contextMenu');
            menu.style.left = Math.min(e.clientX, window.innerWidth - 220) + 'px';
            menu.style.top = Math.min(e.clientY, window.innerHeight - 250) + 'px';
            menu.classList.add('show');
        }

        function chatContextMenu(e, chatId) {
            e.preventDefault();
        }

        function replyToMsg() {
            if (contextMsg) setReply(contextMsg.id);
            closeAllDropdowns();
        }

        function copyMsg() {
            if (contextMsg && contextMsg.text) {
                navigator.clipboard.writeText(contextMsg.text).then(() => {
                    showToast('کاپی ہو گیا');
                });
            }
            closeAllDropdowns();
        }

        function deleteMsg() {
            if (contextMsg && activeChat) {
                activeChat.messages = activeChat.messages.filter(m => m.id !== contextMsg.id);
                renderMessages();
                renderChatList();
                showToast('پیغام ڈیلیٹ ہو گیا');
            }
            closeAllDropdowns();
        }

        function forwardMsg() {
            showToast('فارورڈ: منتخب کریں');
            closeAllDropdowns();
        }

        function starMsg() {
            showToast('سٹار ہو گیا');
            closeAllDropdowns();
        }

        function reactToMsg() {
            showToast('ری ایکشن شامل کریں');
            closeAllDropdowns();
        }

        // === تصویر ویور ===
        function viewImage(src) {
            document.getElementById('viewerImg').src = src;
            document.getElementById('imageViewer').classList.add('show');
        }

        function closeImageViewer() {
            document.getElementById('imageViewer').classList.remove('show');
        }

        // === ڈراپ ڈاؤنز ===
        function toggleProfileDD() {
            closeAllDropdowns();
            document.getElementById('profileDD').classList.toggle('show');
        }

        function toggleNewChatDD() {
            closeAllDropdowns();
            document.getElementById('newChatDD').classList.toggle('show');
        }

        function toggleFilterDD() {
            closeAllDropdowns();
            document.getElementById('filterDD').classList.toggle('show');
        }

        function toggleChatMenu() {
            closeAllDropdowns();
            document.getElementById('chatMenuDD').classList.toggle('show');
        }

        function closeAllDropdowns() {
            document.querySelectorAll('.profile-dropdown, .new-chat-dropdown, .filter-dropdown, .context-menu').forEach(d => d.classList.remove('show'));
            document.getElementById('attachDD').classList.remove('show');
        }

        function setFilter(filter, el) {
            currentFilter = filter;
            document.querySelectorAll('.filter-item').forEach(i => i.classList.remove('active'));
            el.classList.add('active');
            closeAllDropdowns();
            renderChatList();
        }

        // === فلٹر ===
        function filterChats() {
            renderChatList();
        }

        // === کانٹیکٹ پینل ===
        function openContactPanel() {
            document.getElementById('contactPanel').classList.add('open');
        }

        function closeContactPanel() {
            document.getElementById('contactPanel').classList.remove('open');
        }

        // === چیٹ بند کریں ===
        function closeChat() {
            activeChat = null;
            document.getElementById('defaultScreen').style.display = 'flex';
            document.getElementById('activeChatView').style.display = 'none';
            document.getElementById('chatArea').classList.remove('mobile-open');
            renderChatList();
        }

        // === واپس جائیں (موبائل) ===
        function goBack() {
            closeChat();
        }

        // === ڈارک موڈ ===
        function toggleDarkMode() {
            document.body.classList.toggle('dark-mode');
            const icon = document.getElementById('darkModeIcon');
            if (document.body.classList.contains('dark-mode')) {
                icon.className = 'fas fa-sun';
            } else {
                icon.className = 'fas fa-moon';
            }
            closeAllDropdowns();
        }

        // === نیا گروپ ===
        function openNewGroupModal() {
            document.getElementById('newGroupModal').classList.add('show');
            closeAllDropdowns();
        }

        function closeModal() {
            document.getElementById('newGroupModal').classList.remove('show');
        }

        function createGroup() {
            const name = document.getElementById('groupName').value.trim();
            if (!name) {
                showToast('گروپ کا نام لکھیں');
                return;
            }

            contacts.unshift({
                id: Date.now(),
                name: name,
                phone: 'گروپ · 2 ممبرز',
                avatar: `https://picsum.photos/seed/${Date.now()}/100/100`,
                online: false, lastSeen: '',
                about: document.getElementById('groupDesc').value || 'نیا گروپ',
                pinned: false, unread: 0, isGroup: true,
                messages: [{
                    id: 1,
                    text: 'گروپ بن گیا ہے!',
                    time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
                    incoming: false, ticks: 'clock', date: 'آج'
                }]
            });

            renderChatList();
            closeModal();
            document.getElementById('groupName').value = '';
            document.getElementById('groupDesc').value = '';
            showToast('گروپ بن گیا!');
        }

        // === ہیلپرز ===
        function autoResize(el) {
            el.style.height = 'auto';
            el.style.height = Math.min(el.scrollHeight, 100) + 'px';
        }

        function toggleSendBtn() {
            const input = document.getElementById('msgInput');
            const btn = document.getElementById('sendBtn');
            const icon = document.getElementById('sendIcon');
            if (input.value.trim()) {
                btn.classList.add('active');
                btn.classList.remove('mic-btn');
                icon.className = 'fas fa-paper-plane';
            } else {
                btn.classList.remove('active');
                btn.classList.add('mic-btn');
                icon.className = 'fas fa-microphone';
            }
        }

        function handleKeyDown(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
            }
        }

        function showToast(msg) {
            const toast = document.getElementById('toast');
            toast.textContent = msg;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 2500);
        }

        // === کلک بیرون ڈراپ ڈاؤنز ===
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.profile-dropdown') && !e.target.closest('.sidebar-header .actions button') &&
                !e.target.closest('.new-chat-dropdown') && !e.target.closest('.chat-header .header-actions button') &&
                !e.target.closest('.filter-dropdown') && !e.target.closest('.filter-btn') &&
                !e.target.closest('.context-menu') && !e.target.closest('.message') &&
                !e.target.closest('.chat-footer .footer-btn') && !e.target.closest('.emoji-picker')) {
                closeAllDropdowns();
                closeEmoji();
            }
        });

        // === آن لائن اسٹیٹس سیمولیشن ===
        setInterval(() => {
            contacts.forEach(c => {
                if (!c.isGroup) {
                    c.online = Math.random() > 0.7;
                    if (c.online) {
                        c.lastSeen = 'آن لائن';
                    } else {
                        const h = Math.floor(Math.random() * 12) + 1;
                        const m = Math.floor(Math.random() * 60);
                        c.lastSeen = `آج ${h}:${m.toString().padStart(2,'0')} ${h > 6 ? 'PM' : 'AM'} کو دیکھا`;
                    }
                }
            });
            renderChatList();
            if (activeChat) updateChatStatus();
        }, 15000);

        // === انیشیالائز ===
        initEmojis();
        renderChatList();
    </script>