et allModels = [];

// 加载所有模型数据
async function loadModels() {
    try {
        const res = await fetch('/models.json');
        allModels = await res.json();
    } catch (e) {
        allModels = [];
    }
}

// 渲染当前页模型
function renderModels(pageNum) {
    const grid = document.getElementById('modelGrid');
    const pageModels = allModels.filter(m => m.page === pageNum);
    // 每页固定6个位置，空位置显示占位
    const displayModels = [...pageModels];
    while (displayModels.length < 6) {
        displayModels.push({ name: '即将上线', desc: '模型正在制作中，敬请期待', placeholder: true });
    }
    grid.innerHTML = displayModels.map(model => `
        <div class="model-card">
            <div class="model-placeholder">
                ${model.placeholder ? '🔧 模型即将上线' : '< img src="'+model.image+'" alt="'+model.name+'" style="width:100%;height:100%;object-fit:cover;">'}
            </div>
            <div class="model-info">
                <div class="model-name">${model.name}</div>
                <div class="model-desc">${model.desc}</div>
            </div>
        </div>
    `).join('');
}

// 搜索功能 300ms防抖
const searchInput = document.getElementById('modelSearch');
let searchTimer = null;
searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
        const keyword = e.target.value.trim().toLowerCase();
        if (!keyword) {
            // 关键词为空时恢复当前页内容
            const currentPage = parseInt(document.body.dataset.page);
            renderModels(currentPage);
            return;
        }
        // 本地匹配模型名称和描述
        const matchModels = allModels.filter(m => 
            m.name.toLowerCase().includes(keyword) || m.desc.toLowerCase().includes(keyword)
        );
        const grid = document.getElementById('modelGrid');
        if (matchModels.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 60px; color: #999;">未找到相关模型，后续即将上线</div>`;
            return;
        }
        grid.innerHTML = matchModels.map(model => `
            <div class="model-card">
                <div class="model-placeholder">
                    ${model.image ? '< img src="'+model.image+'" alt="'+model.name+'" style="width:100%;height:100%;object-fit:cover;">' : '🔧 模型即将上线'}
                </div>
                <div class="model-info">
                    <div class="model-name">${model.name}</div>
                    <div class="model-desc">${model.desc}</div>
                </div>
            </div>
        `).join('');
    }, 300);
});

// 页面初始化
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = parseInt(document.body.dataset.page);
    loadModels().then(() => renderModels(currentPage));
});
