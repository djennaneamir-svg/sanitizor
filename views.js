function getHomeView() {
  const topDocs = doctorsData.slice(0, 4).map(d => `
    <a class="doc-card" href="#profile?id=${d.id}">
      <div class="dc-top">
        <div class="dc-av ${d.av}">${d.init}</div>
        <div>
          <div class="dc-name">${d.name}</div>
          <div class="dc-spec">${d.spec} · 📍 ${d.loc}</div>
        </div>
      </div>
      <div class="dc-meta">
        <span class="stars">${renderStars(d.rating)}</span>
        <span style="font-weight:600;font-size:14px">${d.rating}</span>
        <span style="color:var(--t3);font-size:13px">${d.reviews} avis</span>
        ${d.badges.map(b => `<span class="badge ${getBadgeClass(b)}">${b}</span>`).join('')}
      </div>
      <div class="dc-footer">
        <span class="dc-price">${d.price}</span>
        <span class="dc-avail">✓ ${d.avail}</span>
      </div>
    </a>
  `).join('');

  return `
    <section>
      <div class="hero">
        <div class="hero-eyebrow">Disponible dans 47 pays</div>
        <h1>Trouvez le bon praticien,<br><em>n'importe où dans le monde</em></h1>
        <p class="hero-sub">Avis vérifiés par de vrais patients, prise de rendez-vous instantanée, praticiens certifiés.</p>
        
        <div class="search-card">
          <div class="search-row">
            <div class="search-field">
              <span>🔍</span>
              <input type="text" id="hq" placeholder="Spécialité, médecin…" onkeydown="if(event.key==='Enter') window.location.hash='#search?q='+this.value"/>
            </div>
            <button class="search-btn" onclick="window.location.hash='#search?q='+document.getElementById('hq').value">Rechercher</button>
          </div>
          <div class="chips">
            <span class="chip" onclick="window.location.hash='#search?cat=Généraliste'">🩺 Généraliste</span>
            <span class="chip" onclick="window.location.hash='#search?cat=Cardiologue'">🫀 Cardiologue</span>
            <span class="chip" onclick="window.location.hash='#search?cat=Dentiste'">🦷 Dentiste</span>
            <span class="chip" onclick="window.location.hash='#search?tele=true'">💻 Téléconsultation</span>
          </div>
        </div>
      </div>
    </section>
    
    <section style="max-width:1200px;margin:0 auto;padding:40px 24px 80px;">
      <h2 style="font-family:'Sora';font-size:28px;margin-bottom:24px;">Praticiens les mieux notés</h2>
      <div class="doc-grid">
        ${topDocs}
      </div>
    </section>
  `;
}

function getSearchView(query) {
  const params = new URLSearchParams(query || '');
  const q = params.get('q') || '';
  const cat = params.get('cat') || '';
  const isTele = params.get('tele') === 'true';
  
  let results = doctorsData;
  if (cat) results = results.filter(d => d.cats.includes(cat));
  if (isTele) results = results.filter(d => d.tele);
  if (q) {
    const ql = q.toLowerCase();
    results = results.filter(d => d.name.toLowerCase().includes(ql) || d.spec.toLowerCase().includes(ql));
  }

  const resultsHtml = results.length ? results.map(d => `
    <a class="doc-card" href="#profile?id=${d.id}">
      <div class="dc-av ${d.av}">${d.init}</div>
      <div class="dc-body">
        <div class="dc-row1">
          <div>
            <div class="dc-name">${d.name}</div>
            <div class="dc-spec">${d.spec} · 📍 ${d.loc}</div>
          </div>
          <div style="text-align:right">
            <div class="dc-price">${d.price}</div>
            <div class="dc-avail">✓ ${d.avail}</div>
          </div>
        </div>
        <div class="dc-meta" style="margin-top:12px">
          <span class="stars">${renderStars(d.rating)}</span>
          <span style="font-weight:600">${d.rating}</span>
          <span style="color:var(--t3)">${d.reviews} avis</span>
          ${d.badges.map(b => `<span class="badge ${getBadgeClass(b)}">${b}</span>`).join('')}
        </div>
      </div>
    </a>
  `).join('') : '<div style="padding:40px;text-align:center;color:var(--t3)">Aucun praticien trouvé.</div>';

  return `
    <div class="layout">
      <aside class="filters">
        <h3 style="font-family:'Sora';font-size:18px;margin-bottom:24px;">Filtres</h3>
        <div class="f-group">
          <div class="f-lbl">Consultation</div>
          <div class="fopt" onclick="window.location.hash='#search'"><label>Tout afficher</label></div>
          <div class="fopt" onclick="window.location.hash='#search?tele=true'"><label>Téléconsultation uniquement</label></div>
        </div>
        <div class="f-group">
          <div class="f-lbl">Spécialités</div>
          <div class="fopt" onclick="window.location.hash='#search?cat=Cardiologue'"><label>Cardiologue</label></div>
          <div class="fopt" onclick="window.location.hash='#search?cat=Généraliste'"><label>Généraliste</label></div>
          <div class="fopt" onclick="window.location.hash='#search?cat=Pédiatre'"><label>Pédiatre</label></div>
          <div class="fopt" onclick="window.location.hash='#search?cat=Dentiste'"><label>Dentiste</label></div>
        </div>
      </aside>
      <main class="search-list">
        <h2 style="font-family:'Sora';font-size:24px;margin-bottom:24px;">${results.length} résultats trouvés</h2>
        ${resultsHtml}
      </main>
    </div>
  `;
}

function getProfileView(query) {
  const params = new URLSearchParams(query || '');
  const id = parseInt(params.get('id') || '0');
  const d = doctorsData.find(x => x.id === id) || doctorsData[0];

  return `
    <div class="layout">
      <main>
        <div class="prof-hero">
          <div class="ph-top">
            <div class="ph-av">${d.init}</div>
            <div>
              <div class="ph-name">${d.name}</div>
              <div class="ph-spec">${d.spec}</div>
              <div style="font-size:14px;opacity:0.8;margin-top:8px;">📍 ${d.loc}</div>
            </div>
          </div>
          <div class="ph-stats">
            <div class="ph-stat"><div class="ps-num">${d.rating}</div><div class="ps-lbl">Note</div></div>
            <div class="ph-stat"><div class="ps-num">${d.reviews}</div><div class="ps-lbl">Avis</div></div>
            <div class="ph-stat"><div class="ps-num">${d.exp}</div><div class="ps-lbl">Expérience</div></div>
            <div class="ph-stat"><div class="ps-num">${d.patients}</div><div class="ps-lbl">Patients</div></div>
          </div>
        </div>
        <div style="background:var(--card);border:1px solid var(--bord);border-radius:var(--r);padding:32px;">
          <h3 style="font-family:'Sora';margin-bottom:16px;">À propos</h3>
          <p style="color:var(--t2);line-height:1.6">Le docteur ${d.name} vous accueille à son cabinet. Spécialiste reconnu avec ${d.exp} d'expérience, il/elle assure un suivi personnalisé et rigoureux pour chacun de ses patients.</p>
          <div style="margin-top:24px;display:flex;gap:8px">
            ${d.langs.map(l => `<span style="padding:6px 12px;background:var(--bg);border-radius:8px;font-size:13px;font-weight:600">${l}</span>`).join('')}
          </div>
        </div>
      </main>
      <aside>
        <div class="booking-card">
          <div style="font-family:'Sora';font-weight:600;margin-bottom:8px">Prendre rendez-vous</div>
          <div class="bc-price">${d.price}</div>
          <div style="color:var(--gm);font-weight:600;font-size:14px;margin-bottom:24px;">✓ Prochaine dispo: ${d.avail}</div>
          
          <div class="cal">
            <div class="cal-d has sel"><div class="dn">Auj</div><div class="dv">18</div></div>
            <div class="cal-d has"><div class="dn">Dem</div><div class="dv">19</div></div>
            <div class="cal-d"><div class="dn">Jeu</div><div class="dv">20</div></div>
          </div>
          
          <button class="btn-p" onclick="alert('Rendez-vous confirmé ! (Simulation)')">Réserver maintenant</button>
        </div>
      </aside>
    </div>
  `;
}

function getOnboardingView() {
  return `
    <div class="ob-container">
      <div style="text-align:center;margin-bottom:32px;">
        <h1 style="font-family:'Sora';color:var(--g);font-size:24px;">Sanitizor</h1>
      </div>
      <div class="ob-card">
        <div class="ob-progress"><div class="ob-fill" style="width:50%"></div></div>
        <div class="ob-panel">
          <div class="ob-title">Créer votre compte</div>
          <div class="ob-sub">Rejoignez des milliers d'utilisateurs sur Sanitizor.</div>
          
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
            <div class="field"><label>Prénom</label><input type="text" placeholder="Sami"/></div>
            <div class="field"><label>Nom</label><input type="text" placeholder="Cherif"/></div>
          </div>
          <div class="field"><label>Email</label><input type="email" placeholder="sami@example.com"/></div>
          <div class="field"><label>Mot de passe</label><input type="password" placeholder="••••••••"/></div>
          
          <button class="btn-p" style="margin-top:16px" onclick="window.location.hash='#home';alert('Compte créé avec succès !')">Créer mon compte →</button>
        </div>
      </div>
    </div>
  `;
}
