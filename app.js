let currentLang = 'zh';
let currentDrugId = null;

function init() {
    bindEvents();
    renderDrugList();
}

function bindEvents() {
    document.getElementById('backBtn').addEventListener('click', goHome);
}

function renderDrugList() {
    const drugList = document.getElementById('drugList');
    const drugs = drugsData[currentLang].drugs;

    drugList.innerHTML = drugs.map(drug => `
        <div class="drug-row" onclick="showDetail('${drug.id}')">
            <div class="drug-row-left">
                <div class="drug-number">${drug.number}</div>
                <div class="drug-info">
                    <div class="drug-name">${drug.name}</div>
                    <div class="drug-name-en">${drug.nameEn}</div>
                </div>
            </div>
            <div class="drug-row-right">
                <div class="drug-category">${drug.categoryEn}</div>
                <div class="drug-arrow">›</div>
            </div>
        </div>
    `).join('');
}

function showDetail(drugId) {
    currentDrugId = drugId;
    renderDetail(drugId);
    
    document.getElementById('homePage').classList.remove('active');
    document.getElementById('detailPage').classList.add('active');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderDetail(drugId) {
    const drug = drugsData[currentLang].drugs.find(d => d.id === drugId);
    const labels = i18nLabels[currentLang];
    
    if (!drug) return;

    document.getElementById('detailArchiveId').textContent = 
        currentLang === 'zh' ? `档案编号 | Archive ID: ${drug.archiveId}` : `Archive ID: ${drug.archiveId}`;

    const detailContent = document.getElementById('detailContent');
    
    detailContent.innerHTML = `
        <div class="detail-title-section">
            <h1 class="detail-title">${drug.name}</h1>
            <h2 class="detail-title-en">${drug.nameEn}</h2>
            <p class="detail-formulation">${drug.formulation}</p>
            <div class="detail-category-row">
                <div class="detail-category-badge">
                    <span>${drug.categoryName}</span>
                    <span class="badge-en">${drug.categoryEn}</span>
                </div>
                <div class="detail-category-badge">
                    <span>${currentLang === 'zh' ? drug.controlLevelCn : drug.controlLevel}</span>
                    <span class="badge-en">${drug.controlLevel}</span>
                </div>
            </div>
        </div>
        
        <div class="detail-section">
            <h3 class="detail-section-title">${labels.medicalUses}</h3>
            <p class="detail-text">${drug.details.medicalUses}</p>
        </div>
        
        <div class="detail-section">
            <h3 class="detail-section-title">${labels.mechanism}</h3>
            <p class="detail-text">${drug.details.mechanism}</p>
        </div>
        
        <div class="detail-section">
            <h3 class="detail-section-title">${labels.dosage}</h3>
            <ul class="detail-list">
                ${drug.details.dosage.map(d => `<li class="detail-list-item">${d}</li>`).join('')}
            </ul>
        </div>
        
        <div class="detail-section">
            <h3 class="detail-section-title">${labels.sideEffects}</h3>
            <div class="detail-subtitle">${labels.common}</div>
            <ul class="detail-list">
                ${drug.details.sideEffects.common.map(e => `<li class="detail-list-item">${e}</li>`).join('')}
            </ul>
            <div class="detail-subtitle">${labels.serious}</div>
            <ul class="detail-list">
                ${drug.details.sideEffects.serious.map(e => `<li class="detail-list-item">${e}</li>`).join('')}
            </ul>
        </div>
        
        <div class="detail-section">
            <h3 class="detail-section-title">${labels.precautions}</h3>
            <ul class="detail-list">
                ${drug.details.precautions.map(p => `<li class="detail-list-item">${p}</li>`).join('')}
            </ul>
        </div>
        
        <div class="detail-section">
            <h3 class="detail-section-title">${labels.legalStatus}</h3>
            <p class="detail-text">${drug.details.legalStatus}</p>
        </div>
    `;
}

function goHome() {
    currentDrugId = null;
    
    document.getElementById('detailPage').classList.remove('active');
    document.getElementById('homePage').classList.add('active');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

init();