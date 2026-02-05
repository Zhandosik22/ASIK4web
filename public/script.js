let isLoginMode = false;


function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    document.getElementById('auth-title').innerText = isLoginMode ? 'Вход' : 'Регистрация';
    document.getElementById('reg-name').classList.toggle('hidden', isLoginMode);
    document.getElementById('toggle-btn').innerText = isLoginMode ? 'Создать новый аккаунт' : 'У меня уже есть аккаунт';
}


async function handleAuth() {
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('auth-email').value;
    const password = document.getElementById('auth-password').value;
    
    const endpoint = isLoginMode ? '/api/auth/login' : '/api/auth/register';
    
    try {
        const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });

        const data = await res.json();

        if (res.ok) {
            alert(isLoginMode ? 'С возвращением!' : 'Регистрация успешна!');
            showFeed(); 
        } else {
            alert(data.message || 'Ошибка доступа');
        }
    } catch (err) {
        console.error(err);
    }
}

async function showFeed() {
    document.getElementById('auth-page').classList.add('hidden');
    document.getElementById('feed-page').classList.remove('hidden');
    
    
    const res = await fetch('/api/auth/profile');
    if (res.ok) {
        const user = await res.json();
        document.getElementById('nav-user').innerHTML = `
            <span><strong>${user.name}</strong></span>
            <button onclick="logout()" style="width:auto; margin-left:10px; padding: 5px 10px; background:#ef4444">Выйти</button>
        `;
    }
    loadPosts();
}

async function loadPosts() {
    const res = await fetch('/api/blogs');
    const posts = await res.json();
    const list = document.getElementById('blog-list');
    
    list.innerHTML = posts.reverse().map(p => `
        <div class="post-card">
            <h3>${p.title}</h3>
            <p>${p.body}</p>
            <div class="post-meta">
                <span>👤 ${p.author || 'Аноним'}</span>
                <span>📅 ${new Date(p.createdAt).toLocaleDateString()}</span>
            </div>
        </div>
    `).join('');
}

// 5. Создание поста
async function createPost() {
    const title = document.getElementById('post-title').value;
    const body = document.getElementById('post-body').value;

    const res = await fetch('/api/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, body })
    });

    if (res.ok) {
        document.getElementById('post-title').value = '';
        document.getElementById('post-body').value = '';
        loadPosts();
    } else {
        alert('Пожалуйста, сначала авторизуйтесь');
    }
}

async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    location.reload();
}

fetch('/api/auth/profile').then(res => {
    if (res.ok) showFeed();
});