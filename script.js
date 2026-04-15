/**
 * ADCONNECT FULL STACK ENGINE
 * Cumulative logic including Auth, Search, and Analytics
 */

const Store = {
    isLoggedIn: false,
    user: null,
    db: [
        { id: 1, name: "Nexus Strategic IT", cat: "Tech", loc: "Manila", rate: 4.9, img: "https://images.unsplash.com/photo-1497366216548-37526070297c", featured: true },
        { id: 2, name: "Vertex Ad Group", cat: "Marketing", loc: "Makati", rate: 4.7, img: "https://images.unsplash.com/photo-1552664730-d307ca884978", featured: true },
        { id: 3, name: "Lumina Digital", cat: "Tech", loc: "Cebu", rate: 4.8, img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab", featured: false },
        { id: 4, name: "The Beanery", cat: "Food", loc: "Quezon City", rate: 4.5, img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb", featured: false }
    ]
};

const Router = {
    navigate(viewId) {
        // SECURITY CHECK: Protect private views
        if ((viewId === 'dashboard' || viewId === 'admin') && !Store.isLoggedIn) {
            alert("Security Alert: Please register to access this module.");
            return this.navigate('auth');
        }

        document.querySelectorAll('.page-view').forEach(v => v.classList.remove('active-view'));
        const target = document.getElementById(`view-${viewId}`);
        if (target) {
            target.classList.add('active-view');
            window.scrollTo(0, 0);
            this.updateBreadcrumbs(viewId.toUpperCase());
        }
    },

    updateBreadcrumbs(status) {
        const area = document.getElementById('breadcrumb-area');
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        area.innerHTML = `
            <div class="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 text-[10px] font-black">
                <span class="text-indigo-600 cursor-pointer" onclick="Router.navigate('home')">ADCONNECT</span>
                <span class="text-slate-300">/</span>
                <span class="text-slate-500 tracking-widest">${status}</span>
                <span class="text-slate-200 ml-2">${time}</span>
            </div>
        `;
    }
};

const Actions = {
    completeRegistration() {
        const email = document.getElementById('regEmail').value;
        const role = document.getElementById('regRole').value;

        Store.isLoggedIn = true;
        Store.user = { email, role };

        // UI Transformation
        const authBtn = document.getElementById('auth-action-btn');
        authBtn.innerText = "Sign Out";
        authBtn.classList.replace('bg-slate-900', 'bg-red-500');
        authBtn.setAttribute('onclick', 'Actions.handleLogout()');

        document.getElementById('userGreeting').innerText = `● ${email.split('@')[0]}`;
        document.getElementById('userGreeting').classList.remove('hidden');
        document.getElementById('nav-dashboard').classList.remove('hidden');
        
        if (role === 'admin') document.getElementById('nav-admin').classList.remove('hidden');

        alert(`Success: Registered as ${role.toUpperCase()}`);
        Router.navigate('home');
    },

    handleLogout() {
        Store.isLoggedIn = false;
        Store.user = null;
        location.reload(); // Hard reset for security
    },

    performSearch() {
        const query = document.getElementById('homeSearch').value.toLowerCase();
        const results = Store.db.filter(b => b.name.toLowerCase().includes(query) || b.cat.toLowerCase().includes(query));
        this.renderList('directory-grid', results);
        Router.navigate('directory');
    },

    filterData() {
        const cat = document.getElementById('filterCat').value;
        const filtered = cat === "All" ? Store.db : Store.db.filter(b => b.cat === cat);
        this.renderList('directory-grid', filtered);
    },

    renderList(containerId, data) {
        const container = document.getElementById(containerId);
        container.innerHTML = data.map(biz => `
            <div class="biz-card bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm">
                <img src="${biz.img}" class="w-full h-40 object-cover rounded-2xl mb-4">
                <h3 class="font-black text-xl">${biz.name}</h3>
                <p class="text-indigo-600 text-[10px] font-black uppercase tracking-widest mb-4">${biz.cat} • ${biz.loc}</p>
                <div class="flex justify-between items-center border-t pt-4">
                    <span class="font-bold"><i class="fas fa-star text-amber-400"></i> ${biz.rate}</span>
                    <button class="text-sm font-bold text-indigo-600">Inquire</button>
                </div>
            </div>
        `).join('');
    }
};

const UI = {
    init() {
        Actions.renderList('recommendation-feed', Store.db.filter(b => b.featured));
        Actions.renderList('directory-grid', Store.db);
        
        // Render Dashboard Stats
        document.getElementById('analytics-grid').innerHTML = `
            <div class="bg-white p-8 rounded-3xl border border-slate-100"><p class="text-[10px] font-black text-slate-400 uppercase mb-2">Views</p><h4 class="text-4xl font-black">42.8k</h4></div>
            <div class="bg-white p-8 rounded-3xl border border-slate-100"><p class="text-[10px] font-black text-slate-400 uppercase mb-2">Clicks</p><h4 class="text-4xl font-black text-indigo-600">892</h4></div>
            <div class="bg-white p-8 rounded-3xl border border-slate-100"><p class="text-[10px] font-black text-slate-400 uppercase mb-2">Inquiries</p><h4 class="text-4xl font-black">156</h4></div>
            <div class="bg-white p-8 rounded-3xl border border-slate-100"><p class="text-[10px] font-black text-slate-400 uppercase mb-2">Rating</p><h4 class="text-4xl font-black">4.9</h4></div>
        `;

        // Render Admin Table
        document.getElementById('admin-table').innerHTML = Store.db.map(biz => `
            <tr class="border-b hover:bg-slate-50 transition">
                <td class="p-6 font-bold">${biz.name}</td>
                <td class="p-6"><span class="bg-green-100 text-green-600 px-3 py-1 rounded-full text-[10px] font-black uppercase">Verified</span></td>
                <td class="p-6"><button class="text-indigo-600 hover:underline">Revoke Access</button></td>
            </tr>
        `).join('');
    }
};

window.onload = () => UI.init();
