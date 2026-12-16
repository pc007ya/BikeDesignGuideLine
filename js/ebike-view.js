window.BIKE_GUIDE_VIEWS = window.BIKE_GUIDE_VIEWS || {};

window.BIKE_GUIDE_VIEWS.ebike = (function () {
  // Default compare trio: Bosch CX Gen 5, DJI Avinox M1, Shimano EP801
  let compareIds = ['bosch-cx-gen5', 'dji-avinox-m1', 'shimano-ep801'];
  let activeTierBrand = 'shimano';
  let activeCableBrand = 'bosch';

  // Crisp inline SVG Cable Map diagram per brand
  function buildCableSvg(brand) {
    if (brand === 'bosch') {
      return `
        <svg viewBox="0 0 880 270" style="width:100%;height:auto;display:block;background:#0f172a;border-radius:10px;border:1px solid #1e293b;" role="img" aria-label="Bosch Smart System Cable Map">
          <defs>
            <marker id="arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#60a5fa"/>
            </marker>
            <marker id="arr-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
            </marker>
          </defs>
          <text x="18" y="24" fill="#94a3b8" font-size="11" font-weight="700" letter-spacing="1">BOSCH SMART SYSTEM (BES3) · CAN-FD 串聯拓樸（BRC 主控永遠在 HMI 鏈最末端）</text>

          <!-- Battery -->
          <rect x="20" y="68" width="125" height="62" rx="8" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
          <text x="82" y="92" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">Battery 電池</text>
          <text x="82" y="109" text-anchor="middle" fill="#94a3b8" font-size="9.5">PowerTube 600/800</text>
          <text x="82" y="122" text-anchor="middle" fill="#64748b" font-size="9">CompactTube 400</text>
          <line x1="145" y1="99" x2="188" y2="99" stroke="#facc15" stroke-width="3"/>

          <!-- Drive Unit -->
          <rect x="190" y="54" width="146" height="90" rx="10" fill="#1e3a5f" stroke="#38bdf8" stroke-width="2"/>
          <text x="263" y="80" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">Drive Unit 馬達</text>
          <text x="263" y="97" text-anchor="middle" fill="#bae6fd" font-size="10">CX Gen5 / SX / PX</text>
          <text x="263" y="114" text-anchor="middle" fill="#94a3b8" font-size="9">HMI Port (A 黑)</text>
          <text x="263" y="129" text-anchor="middle" fill="#94a3b8" font-size="9">ABS(橘) · Light · Speed</text>

          <!-- Main HMI Chain -->
          <line x1="336" y1="88" x2="386" y2="88" stroke="#60a5fa" stroke-width="2.5" marker-end="url(#arr-b)"/>
          <text x="361" y="80" text-anchor="middle" fill="#60a5fa" font-size="8.5" font-weight="700">HMI 線</text>

          <!-- BCM (Optional) -->
          <rect x="390" y="58" width="118" height="60" rx="8" fill="#1e293b" stroke="#a855f7" stroke-width="1.5" stroke-dasharray="5 3"/>
          <text x="449" y="81" text-anchor="middle" fill="#e9d5ff" font-size="11" font-weight="700">ConnectModule</text>
          <text x="449" y="96" text-anchor="middle" fill="#c084fc" font-size="9.5">BCM (選配 GPS/防盜)</text>
          <text x="449" y="110" text-anchor="middle" fill="#94a3b8" font-size="8.5">兩孔互通串接</text>

          <line x1="508" y1="88" x2="546" y2="88" stroke="#60a5fa" stroke-width="2.5" marker-end="url(#arr-b)"/>

          <!-- Display Socket -->
          <rect x="550" y="54" width="136" height="68" rx="8" fill="#1e293b" stroke="#34d399" stroke-width="1.8"/>
          <text x="618" y="76" text-anchor="middle" fill="#ecfdf5" font-size="11.5" font-weight="700">Display 顯示器 (選配)</text>
          <text x="618" y="92" text-anchor="middle" fill="#6ee7b7" font-size="9.5">BDS: Kiox 300/500</text>
          <text x="618" y="106" text-anchor="middle" fill="#94a3b8" font-size="9">Purion 400 / Intuvia 200</text>
          <text x="618" y="118" text-anchor="middle" fill="#64748b" font-size="8.5">Y線空口須裝 Blind Plug</text>

          <line x1="686" y1="88" x2="722" y2="88" stroke="#60a5fa" stroke-width="2.5" marker-end="url(#arr-b)"/>

          <!-- BRC Terminal -->
          <rect x="726" y="52" width="136" height="72" rx="8" fill="#431407" stroke="#f97316" stroke-width="2"/>
          <text x="794" y="74" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">BRC 主控（末端）</text>
          <text x="794" y="90" text-anchor="middle" fill="#fdba74" font-size="9.5">LED Remote / Purion 200</text>
          <text x="794" y="104" text-anchor="middle" fill="#fdba74" font-size="9.5">System Controller (上管)</text>
          <text x="794" y="117" text-anchor="middle" fill="#fed7aa" font-size="8.5">Kiox 400C (上管)</text>

          <!-- Wireless BLE branch to Mini Remote & Intuvia 100 -->
          <line x1="794" y1="124" x2="794" y2="176" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arr-b)"/>
          <text x="802" y="155" fill="#38bdf8" font-size="9" font-weight="700">無線 BLE</text>
          <rect x="706" y="180" width="156" height="58" rx="8" fill="#172554" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4 3"/>
          <text x="784" y="201" text-anchor="middle" fill="#e0f2fe" font-size="11" font-weight="700">無線周邊（免拉線）</text>
          <text x="784" y="216" text-anchor="middle" fill="#7dd3fc" font-size="9.5">Mini Remote (CR1620)</text>
          <text x="784" y="229" text-anchor="middle" fill="#94a3b8" font-size="9">Intuvia 100 / Flow App</text>

          <!-- Lower auxiliary ports from DU -->
          <line x1="220" y1="144" x2="220" y2="188" stroke="#fb923c" stroke-width="2" marker-end="url(#arr-w)"/>
          <line x1="263" y1="144" x2="263" y2="188" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-w)"/>
          <line x1="306" y1="144" x2="306" y2="188" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-w)"/>
          <rect x="130" y="192" width="118" height="46" rx="7" fill="#1e293b" stroke="#fb923c" stroke-width="1.3"/>
          <text x="189" y="211" text-anchor="middle" fill="#fed7aa" font-size="10" font-weight="700">ABS / eShift (橘 B)</text>
          <text x="189" y="226" text-anchor="middle" fill="#94a3b8" font-size="8.5">ABS Pro · HPP+CAN</text>

          <rect x="258" y="192" width="128" height="46" rx="7" fill="#1e293b" stroke="#94a3b8" stroke-width="1.3"/>
          <text x="322" y="211" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="700">Speed Sensor (灰 CH)</text>
          <text x="322" y="226" text-anchor="middle" fill="#94a3b8" font-size="8.5">或 Rim Magnet 免線</text>

          <rect x="396" y="192" width="150" height="46" rx="7" fill="#1e293b" stroke="#38bdf8" stroke-width="1.3"/>
          <text x="471" y="211" text-anchor="middle" fill="#bae6fd" font-size="10" font-weight="700">前/後燈 &amp; MPP (紫 H)</text>
          <text x="471" y="226" text-anchor="middle" fill="#94a3b8" font-size="8.5">SX 須經 MPP 分接線</text>
          <line x1="306" y1="168" x2="471" y2="168" stroke="#38bdf8" stroke-width="1.5"/>
          <line x1="471" y1="168" x2="471" y2="188" stroke="#38bdf8" stroke-width="1.5" marker-end="url(#arr-w)"/>
        </svg>
      `;
    }
    if (brand === 'shimano') {
      return `
        <svg viewBox="0 0 880 250" style="width:100%;height:auto;display:block;background:#0f172a;border-radius:10px;border:1px solid #1e293b;" role="img" aria-label="Shimano STEPS EP Cable Map">
          <defs>
            <marker id="arr-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8"/>
            </marker>
          </defs>
          <text x="18" y="24" fill="#94a3b8" font-size="11" font-weight="700" letter-spacing="1">SHIMANO STEPS / EP · E-TUBE 數位匯流排（二代 EW-SD300 Ø2.4mm vs 一代 EW-SD50 Ø5.1mm）</text>

          <!-- Battery -->
          <rect x="20" y="64" width="136" height="64" rx="8" fill="#1e293b" stroke="#facc15" stroke-width="1.5"/>
          <text x="88" y="88" text-anchor="middle" fill="#fef08a" font-size="11.5" font-weight="700">二代 BMS 電池</text>
          <text x="88" y="104" text-anchor="middle" fill="#94a3b8" font-size="9.5">BT-EN805 / 806</text>
          <text x="88" y="118" text-anchor="middle" fill="#64748b" font-size="8.5">或認證 Darfon / Trend</text>
          <line x1="156" y1="96" x2="198" y2="96" stroke="#facc15" stroke-width="3"/>

          <!-- Drive Unit -->
          <rect x="200" y="50" width="152" height="92" rx="10" fill="#172554" stroke="#38bdf8" stroke-width="2"/>
          <text x="276" y="76" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">DU-EP801 / EP600</text>
          <text x="276" y="93" text-anchor="middle" fill="#7dd3fc" font-size="10">DU-EP500 (二代主機)</text>
          <text x="276" y="110" text-anchor="middle" fill="#94a3b8" font-size="9">EW-SD300 接孔 ×2–3</text>
          <text x="276" y="125" text-anchor="middle" fill="#94a3b8" font-size="9">12V 燈組 · AUX/CAN</text>

          <!-- Top E-TUBE Chain -->
          <line x1="352" y1="84" x2="412" y2="84" stroke="#38bdf8" stroke-width="2.5" marker-end="url(#arr-s)"/>
          <text x="382" y="76" text-anchor="middle" fill="#38bdf8" font-size="8.5" font-weight="700">EW-SD300</text>

          <rect x="416" y="54" width="186" height="64" rx="8" fill="#1e293b" stroke="#34d399" stroke-width="1.8"/>
          <text x="509" y="76" text-anchor="middle" fill="#ecfdf5" font-size="11.5" font-weight="700">Display / 無線主單元</text>
          <text x="509" y="92" text-anchor="middle" fill="#6ee7b7" font-size="9.5">SC-EN600 / SC-EN610</text>
          <text x="509" y="106" text-anchor="middle" fill="#94a3b8" font-size="8.5">或上管開關 EW-SW310 (全車限1組無線)</text>

          <line x1="602" y1="84" x2="656" y2="84" stroke="#38bdf8" stroke-width="2.5" marker-end="url(#arr-s)"/>
          <text x="629" y="76" text-anchor="middle" fill="#38bdf8" font-size="8.5" font-weight="700">SD300</text>

          <rect x="660" y="56" width="196" height="60" rx="8" fill="#431407" stroke="#f97316" stroke-width="1.8"/>
          <text x="758" y="80" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">左手助力切換開關</text>
          <text x="758" y="96" text-anchor="middle" fill="#fdba74" font-size="9.5">SW-EN600-L / SW-EM800-L</text>
          <text x="758" y="109" text-anchor="middle" fill="#fed7aa" font-size="8.5">（舊 SD50 混搭須用 EW-AD305）</text>

          <!-- Lower Branches: Di2 + Speed Sensor + Lights -->
          <line x1="240" y1="142" x2="240" y2="176" stroke="#a855f7" stroke-width="2" marker-end="url(#arr-s)"/>
          <rect x="132" y="180" width="206" height="50" rx="7" fill="#1e293b" stroke="#a855f7" stroke-width="1.5"/>
          <text x="235" y="200" text-anchor="middle" fill="#e9d5ff" font-size="10.5" font-weight="700">Di2 電子後變 (EW-SD300 直供)</text>
          <text x="235" y="216" text-anchor="middle" fill="#c084fc" font-size="9">XT M8150 / CUES / Nexus Di2 (AUTO SHIFT)</text>

          <line x1="312" y1="142" x2="312" y2="162" stroke="#94a3b8" stroke-width="2"/>
          <line x1="312" y1="162" x2="466" y2="162" stroke="#94a3b8" stroke-width="2"/>
          <line x1="466" y1="162" x2="466" y2="176" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-s)"/>
          <rect x="356" y="180" width="220" height="50" rx="7" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
          <text x="466" y="200" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">輪速感測 EW-SS301 / 302</text>
          <text x="466" y="216" text-anchor="middle" fill="#94a3b8" font-size="9">後碟盤磁鐵感測（獨立專用接孔）</text>

          <line x1="466" y1="162" x2="720" y2="162" stroke="#facc15" stroke-width="1.5" stroke-dasharray="4 3"/>
          <line x1="720" y1="162" x2="720" y2="176" stroke="#facc15" stroke-width="1.5" marker-end="url(#arr-s)"/>
          <rect x="594" y="180" width="256" height="50" rx="7" fill="#1e293b" stroke="#facc15" stroke-width="1.3"/>
          <text x="722" y="200" text-anchor="middle" fill="#fef08a" font-size="10.5" font-weight="700">12V 燈組 (24W) · ANT+ / BLE 碼錶</text>
          <text x="722" y="216" text-anchor="middle" fill="#94a3b8" font-size="9">Garmin / Wahoo / E-TUBE PROJECT 調校</text>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 880 250" style="width:100%;height:auto;display:block;background:#0f172a;border-radius:10px;border:1px solid #1e293b;" role="img" aria-label="DJI Avinox Cable Map">
        <defs>
          <marker id="arr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399"/>
          </marker>
        </defs>
        <text x="18" y="24" fill="#94a3b8" font-size="11" font-weight="700" letter-spacing="1">DJI AVINOX (M1 / M2 / M2S) · 極簡單主線＋把手全無線藍牙拓樸（免頭管穿線）</text>

        <!-- Battery -->
        <rect x="20" y="64" width="138" height="66" rx="8" fill="#1e293b" stroke="#facc15" stroke-width="1.6"/>
        <text x="89" y="88" text-anchor="middle" fill="#fef08a" font-size="11.5" font-weight="700">Avinox 電池</text>
        <text x="89" y="104" text-anchor="middle" fill="#94a3b8" font-size="9.5">FS600/800 · FP700</text>
        <text x="89" y="119" text-anchor="middle" fill="#64748b" font-size="8.5">RS800 快拆 · 12A 快充</text>
        <line x1="158" y1="97" x2="202" y2="97" stroke="#facc15" stroke-width="3.2"/>

        <!-- Drive Unit -->
        <rect x="204" y="50" width="154" height="94" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
        <text x="281" y="76" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">Avinox M2S / M2 / M1</text>
        <text x="281" y="93" text-anchor="middle" fill="#a7f3d0" font-size="10">2.52–2.65 kg · 800%</text>
        <text x="281" y="110" text-anchor="middle" fill="#6ee7b7" font-size="9">單條 Main Cable 進上管</text>
        <text x="281" y="125" text-anchor="middle" fill="#94a3b8" font-size="8.5">M2/M2S: 4-Pin · M1: 2-Pin</text>

        <!-- Single Main Cable to Top Tube OLED -->
        <line x1="358" y1="92" x2="432" y2="92" stroke="#34d399" stroke-width="3" marker-end="url(#arr-a)"/>
        <text x="395" y="82" text-anchor="middle" fill="#34d399" font-size="8.5" font-weight="700">Main Cable</text>
        <text x="395" y="106" text-anchor="middle" fill="#94a3b8" font-size="8">供電＋通訊單線</text>

        <!-- Top Tube OLED Control Display -->
        <rect x="436" y="52" width="194" height="80" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
        <text x="533" y="75" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">上管 2" OLED 觸控主機</text>
        <text x="533" y="92" text-anchor="middle" fill="#7dd3fc" font-size="9.5">DP100 / DP100-F / DPC100</text>
        <text x="533" y="108" text-anchor="middle" fill="#94a3b8" font-size="8.5">內建 GPS · 4G LTE 防盜 · 氣壓計</text>
        <text x="533" y="122" text-anchor="middle" fill="#64748b" font-size="8.5">可選配 Y-Splitter 分接線</text>

        <!-- Wireless BLE to L/R Controllers -->
        <line x1="630" y1="92" x2="692" y2="92" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="6 4" marker-end="url(#arr-a)"/>
        <text x="661" y="82" text-anchor="middle" fill="#38bdf8" font-size="9" font-weight="700">無線 BLE</text>
        <rect x="696" y="52" width="166" height="80" rx="9" fill="#172554" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="4 3"/>
        <text x="779" y="76" text-anchor="middle" fill="#e0f2fe" font-size="11.5" font-weight="700">左右無線控制器</text>
        <text x="779" y="93" text-anchor="middle" fill="#7dd3fc" font-size="9.5">左手：助力模式 / Boost</text>
        <text x="779" y="108" text-anchor="middle" fill="#7dd3fc" font-size="9.5">右手：翻頁 / 快捷鍵</text>
        <text x="779" y="122" text-anchor="middle" fill="#94a3b8" font-size="8.5">把手零電線走線！</text>

        <!-- Lower Branches -->
        <line x1="250" y1="144" x2="250" y2="176" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-a)"/>
        <rect x="116" y="180" width="246" height="50" rx="7" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
        <text x="239" y="200" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">輪速感測線 (後碟盤側)</text>
        <text x="239" y="216" text-anchor="middle" fill="#94a3b8" font-size="9">M1: 2-Pin 500mm · M2/M2S: 4-Pin + 42T 柵格環</text>

        <line x1="312" y1="144" x2="312" y2="162" stroke="#f97316" stroke-width="2"/>
        <line x1="312" y1="162" x2="495" y2="162" stroke="#f97316" stroke-width="2"/>
        <line x1="495" y1="162" x2="495" y2="176" stroke="#f97316" stroke-width="2" marker-end="url(#arr-a)"/>
        <rect x="378" y="180" width="234" height="50" rx="7" fill="#1e293b" stroke="#f97316" stroke-width="1.5"/>
        <text x="495" y="200" text-anchor="middle" fill="#fed7aa" font-size="10.5" font-weight="700">SRAM AXS 延伸電源線 (780mm)</text>
        <text x="495" y="216" text-anchor="middle" fill="#94a3b8" font-size="9">主電池直供 T-Type 後變，免換小電池</text>

        <line x1="495" y1="162" x2="740" y2="162" stroke="#facc15" stroke-width="1.6"/>
        <line x1="740" y1="162" x2="740" y2="176" stroke="#facc15" stroke-width="1.6" marker-end="url(#arr-a)"/>
        <rect x="628" y="180" width="232" height="50" rx="7" fill="#1e293b" stroke="#facc15" stroke-width="1.4"/>
        <text x="744" y="200" text-anchor="middle" fill="#fef08a" font-size="10.5" font-weight="700">前/後燈供電線 (400mm)</text>
        <text x="744" y="216" text-anchor="middle" fill="#94a3b8" font-size="9">支援原廠 1200lm / Supernova / Lupine</text>
      </svg>
    `;
  }

  function renderTierTables(brandTiers) {
    const selected = activeTierBrand === 'all'
      ? brandTiers
      : brandTiers.filter(b => b.id === activeTierBrand);

    return selected.map(b => `
      <div class="surface surface-pad" style="margin-top:12px;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
          <div class="sub-heading" style="margin:0;">${b.brand} · ${b.subtitle}</div>
          <span class="badge badge-neutral mono">${b.rows.length} 個層級</span>
        </div>
        <p style="font-size:0.84rem;color:var(--text-secondary);margin:0 0 12px;line-height:1.55;">${b.summary}</p>
        <div class="table-scroll">
          <table class="spec-table">
            <thead>
              <tr>
                <th style="min-width:96px;">世代</th>
                <th style="min-width:132px;">系列 / 型號</th>
                <th style="min-width:86px;">最大扭力</th>
                <th style="min-width:78px;">峰值功率</th>
                <th style="min-width:68px;">平均重量</th>
                <th style="min-width:112px;">心軸 / 鎖點</th>
                <th style="min-width:108px;">系統架構</th>
                <th style="min-width:210px;">主要使用場景與車款定位</th>
              </tr>
            </thead>
            <tbody>
              ${b.rows.map(r => `
                <tr>
                  <td>${r.gen}</td>
                  <td>
                    <strong>${r.model}</strong>
                    <div><span class="badge badge-neutral" style="margin-top:3px;font-size:0.68rem;">${r.tierBadge}</span></div>
                  </td>
                  <td class="mono" style="font-weight:700;color:var(--accent-primary);">${r.torque}</td>
                  <td class="mono">${r.peak}</td>
                  <td class="mono" style="font-weight:700;">${r.weight}</td>
                  <td style="font-size:0.82rem;">${r.spindle}</td>
                  <td class="mono" style="font-size:0.8rem;">${r.arch}</td>
                  <td style="font-size:0.83rem;line-height:1.5;">${r.usage}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `).join('');
  }

  function renderCableMapSection(cableMaps) {
    const cm = cableMaps[activeCableBrand] || cableMaps.bosch;

    const topoCards = cm.topologies.map(t => `
      <div class="surface surface-pad" style="background:var(--bg-subtle);padding:12px 14px;">
        <div style="font-weight:700;font-size:0.88rem;margin-bottom:8px;color:var(--text-primary);">${t.name}</div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:8px;">
          ${t.chain.map((step, i) => `
            <span class="badge badge-neutral" style="font-size:0.76rem;padding:4px 8px;white-space:normal;text-align:left;">${step}</span>
            ${i < t.chain.length - 1 ? '<span style="color:var(--accent-primary);font-weight:700;">→</span>' : ''}
          `).join('')}
        </div>
        <div style="font-size:0.8rem;color:var(--text-secondary);line-height:1.5;">${t.note}</div>
      </div>
    `).join('');

    let extraHtml = '';
    if (activeCableBrand === 'bosch') {
      extraHtml = `
        <div class="stack-md" style="margin-top:14px;">
          <div class="surface surface-pad">
            <div class="sub-heading" style="margin:0 0 10px;">馬達端 8 色接頭防呆編碼 (Color &amp; Mechanical Coding)</div>
            <div class="table-scroll">
              <table class="spec-table">
                <thead>
                  <tr><th>色碼</th><th>編碼</th><th>用途說明</th></tr>
                </thead>
                <tbody>
                  ${cm.portCoding.map(p => `
                    <tr>
                      <td style="white-space:nowrap;">
                        <span style="display:inline-block;width:11px;height:11px;border-radius:50%;background:${p.color};border:1px solid rgba(148,163,184,0.5);vertical-align:middle;margin-right:6px;"></span>
                        ${p.name}
                      </td>
                      <td class="mono" style="font-weight:700;">${p.code}</td>
                      <td style="font-size:0.82rem;">${p.usage}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="surface surface-pad">
            <div class="sub-heading" style="margin:0 0 10px;">Remote × Display 官方搭配相容矩陣</div>
            <div class="table-scroll">
              <table class="spec-table" style="font-size:0.78rem;">
                <thead>
                  <tr>
                    <th style="min-width:140px;">主控端 (BRC)</th>
                    ${cm.matrixCols.map(c => `<th style="text-align:center;">${c}</th>`).join('')}
                  </tr>
                </thead>
                <tbody>
                  ${cm.matrixRows.map(r => `
                    <tr>
                      <td><strong>${r.ctrl}</strong></td>
                      ${r.vals.map(v => {
                        const isNo = v.startsWith('✕');
                        const isWarn = v.startsWith('△');
                        const col = isNo ? '#ef4444' : isWarn ? '#d97706' : '#10b981';
                        return `<td style="text-align:center;font-weight:700;color:${col};">${v}</td>`;
                      }).join('')}
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
            <p style="font-size:0.77rem;color:var(--text-muted);margin:10px 0 0;line-height:1.5;">${cm.matrixNote}</p>
          </div>
        </div>
      `;
    } else if (cm.ports) {
      extraHtml = `
        <div class="surface surface-pad" style="margin-top:14px;">
          <div class="sub-heading" style="margin:0 0 10px;">馬達端接孔與周邊線束清單 (Port &amp; Harness Reference)</div>
          <div class="table-scroll">
            <table class="spec-table">
              <thead>
                <tr><th style="width:220px;">接孔 / 線束名稱</th><th>規格與車架走線設計注意</th></tr>
              </thead>
              <tbody>
                ${cm.ports.map(p => `
                  <tr>
                    <td class="mono" style="font-weight:700;">${p.port}</td>
                    <td style="font-size:0.84rem;line-height:1.5;">${p.spec}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    return `
      <div class="surface surface-pad">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
          <div class="sub-heading" style="margin:0;">${cm.title}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${[
              { id: 'bosch', label: 'Bosch Smart System' },
              { id: 'shimano', label: 'Shimano STEPS / EP' },
              { id: 'avinox', label: 'DJI Avinox' }
            ].map(t => `
              <button type="button" class="icon-btn" data-cable-brand="${t.id}" style="${activeCableBrand === t.id ? 'background:var(--accent-primary);color:#fff;border-color:var(--accent-primary);' : ''}">
                ${t.label}
              </button>
            `).join('')}
          </div>
        </div>
        <p style="font-size:0.84rem;color:var(--text-secondary);margin:0 0 14px;line-height:1.55;">${cm.principle}</p>
        ${buildCableSvg(activeCableBrand)}
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:10px;margin-top:14px;">
          ${topoCards}
        </div>
        ${extraHtml}
      </div>
    `;
  }

  function render(container, activeCat, focusId) {
    const data = window.BIKE_GUIDE_DATA.ebike;

    const visibleSystems = data.systems.filter(s =>
      activeCat === 'all' || s.categories.includes(activeCat)
    );

    const cardsHtml = visibleSystems.length
      ? visibleSystems.map(s => {
          const isSel = compareIds.includes(s.id);
          const isFocus = focusId === s.id ? 'jump-highlight' : '';
          const checkItems = s.frameChecklist.map(c => `<li>${c}</li>`).join('');
          const cats = s.categories.map(c => `<span class="badge badge-neutral mono">${c.toUpperCase()}</span>`).join('');
          return `
            <article class="ebike-card ${isSel ? 'selected' : ''} ${isFocus}" id="eb-${s.id}">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                <div>
                  <div class="dt-brand">${s.brand} · ${s.tier}</div>
                  <h3 class="dt-title" style="font-size:1rem;">${s.model}</h3>
                </div>
                <button type="button" class="icon-btn" data-toggle-compare="${s.id}" style="${isSel ? 'background:var(--accent-primary);color:#fff;border-color:var(--accent-primary);' : ''}">
                  ${isSel ? '✓ 已選比較' : '+ 加入比較'}
                </button>
              </div>

              <div style="font-size:0.8rem;color:var(--accent-signal);font-weight:600;">${s.highlight}</div>
              <div style="display:flex;flex-wrap:wrap;gap:5px;">${cats}</div>

              <div class="ebike-stat-row">
                <div class="ebike-stat">
                  <div class="ebike-stat-val">${s.weight.split(' ')[0]} kg</div>
                  <div class="ebike-stat-lbl">馬達重量</div>
                </div>
                <div class="ebike-stat">
                  <div class="ebike-stat-val">${s.torque.match(/\d+\s*Nm/) ? s.torque.match(/\d+\s*Nm/)[0] : s.torque}</div>
                  <div class="ebike-stat-lbl">最大扭力</div>
                </div>
                <div class="ebike-stat">
                  <div class="ebike-stat-val">${s.peakPower.match(/\d+\s*W/) ? s.peakPower.match(/\d+\s*W/)[0] : s.peakPower}</div>
                  <div class="ebike-stat-lbl">峰值功率</div>
                </div>
              </div>

              <div class="ebike-detail-list">
                <div><strong>Chainline：</strong><span class="mono">${s.chainline}</span></div>
                <div><strong>Q-Factor：</strong><span class="mono">${s.qFactor}</span></div>
                <div><strong>車架鎖點：</strong>${s.mountType}</div>
                <div><strong>電池配置：</strong>${s.batteryOptions}</div>
                <div><strong>螢幕控制：</strong>${s.displayControl}</div>
                <div><strong>速度感測：</strong>${s.speedSensor}</div>
              </div>

              <div class="callout" style="padding:10px 12px;margin-top:auto;">
                <div class="callout-title" style="font-size:0.78rem;">車架整合設計重點 (Frame Integration)</div>
                <ul class="dt-warnings">${checkItems}</ul>
              </div>
            </article>
          `;
        }).join('')
      : `<div class="surface surface-pad" style="grid-column:1/-1;text-align:center;color:var(--text-muted);">目前車種篩選下無對應的 E-Bike 中置系統（純人力 Road/MTB 可切回「全車種」或「E-MTB / E-Trekking」檢視）。</div>`;

    const compared = data.systems.filter(s => compareIds.includes(s.id));
    const compareRows = [
      { label: '馬達重量 (Motor Weight)', key: 'weight', mono: true },
      { label: '最大扭力 (Max Torque)', key: 'torque', mono: true },
      { label: '峰值功率 (Peak Power)', key: 'peakPower', mono: true },
      { label: '電壓平台 (System Voltage)', key: 'nominalPower', mono: true },
      { label: 'Q-Factor (踩踏寬度)', key: 'qFactor', mono: true },
      { label: '支援鏈線 (Chainline)', key: 'chainline', mono: true },
      { label: '車架安裝鎖點 (Mount Interface)', key: 'mountType', mono: false },
      { label: '電池規格選項 (Batteries)', key: 'batteryOptions', mono: false },
      { label: '儀表與上管整合 (Display/HMI)', key: 'displayControl', mono: false },
      { label: '速度感測器 (Speed Sensor)', key: 'speedSensor', mono: false }
    ];

    const compareTableHtml = compared.length
      ? `
        <div class="table-scroll">
          <table class="spec-table">
            <thead>
              <tr>
                <th style="width:180px;">比較項目</th>
                ${compared.map(c => `<th>${c.brand}<div style="font-weight:700;color:var(--text-primary);font-size:0.86rem;margin-top:2px;">${c.model}</div></th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${compareRows.map(r => `
                <tr>
                  <td><strong>${r.label}</strong></td>
                  ${compared.map(c => `<td class="${r.mono ? 'mono' : ''}">${c[r.key]}</td>`).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `
      : `<p style="color:var(--text-muted);margin:0;">請點選上方任意馬達卡片的「+ 加入比較」以建立並排規格對照表（最多同時比較 4 組）。</p>`;

    container.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">MODULE 03 · E-BIKE DRIVE SYSTEMS</div>
          <h2>E-Bike 電機系統規格庫 (Shimano / Bosch / DJI Avinox / TQ / Pinion)</h2>
          <p class="section-desc">${data.intro}</p>
        </div>
      </div>

      <div class="stack-md">
        <!-- Quick Jump Pills -->
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a href="#eb-sec-configurator" class="icon-btn" style="text-decoration:none;border-color:var(--accent-primary);color:var(--accent-primary);font-weight:700;">★ 防呆選擇矩陣（即時有線/無線示意圖）</a>
          <a href="#eb-sec-tiers" class="icon-btn" style="text-decoration:none;">① 品牌高低階與用途排序</a>
          <a href="#eb-sec-cables" class="icon-btn" style="text-decoration:none;">② Cable Map 完整架構與色碼</a>
          <a href="#eb-sec-compare" class="icon-btn" style="text-decoration:none;">③ 主力電機卡片與並排比較</a>
        </div>

        <!-- Section 0: Interactive Foolproof Configurator -->
        <section id="eb-sec-configurator"></section>

        <!-- Section 1: Brand Tier Hierarchy -->
        <section id="eb-sec-tiers">
          <div class="surface surface-pad" style="padding-bottom:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div>
                <div class="section-kicker" style="margin-bottom:2px;">TIER HIERARCHY &amp; USE-CASE RANKING</div>
                <div class="sub-heading" style="margin:0;">三大品牌高低階分級與用途排序（世代 / 型號 / 扭力 / 重量 / 架構）</div>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${[
                  { id: 'shimano', label: 'Shimano' },
                  { id: 'bosch', label: 'Bosch' },
                  { id: 'avinox', label: 'DJI Avinox' },
                  { id: 'all', label: '三品牌全展開' }
                ].map(t => `
                  <button type="button" class="icon-btn" data-tier-brand="${t.id}" style="${activeTierBrand === t.id ? 'background:var(--accent-primary);color:#fff;border-color:var(--accent-primary);' : ''}">
                    ${t.label}
                  </button>
                `).join('')}
              </div>
            </div>
            ${renderTierTables(data.brandTiers)}
          </div>
        </section>

        <!-- Section 2: Display / Remote / Connect Cable Map -->
        <section id="eb-sec-cables">
          ${renderCableMapSection(data.cableMaps)}
        </section>

        <!-- Section 3: Motor Cards & Side-by-Side Comparison -->
        <section id="eb-sec-compare" class="stack-md">
          <div class="ebike-grid">${cardsHtml}</div>

          <div class="surface surface-pad compare-tray">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
              <div class="sub-heading" style="margin:0;">並排規格對照表 (Side-by-Side Comparison · 已選 ${compared.length}/4)</div>
              <button type="button" class="icon-btn" id="ebike-reset-compare">重設為預設比較 (Bosch CX5 / Avinox / EP801)</button>
            </div>
            ${compareTableHtml}
          </div>
        </section>
      </div>
    `;

    if (window.BIKE_GUIDE_EBIKE_CFG) {
      window.BIKE_GUIDE_EBIKE_CFG.render(container.querySelector('#eb-sec-configurator'));
    }

    container.querySelectorAll('[data-tier-brand]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTierBrand = btn.dataset.tierBrand;
        render(container, activeCat);
      });
    });

    container.querySelectorAll('[data-cable-brand]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCableBrand = btn.dataset.cableBrand;
        render(container, activeCat);
      });
    });

    container.querySelectorAll('[data-toggle-compare]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleCompare;
        if (compareIds.includes(id)) {
          compareIds = compareIds.filter(x => x !== id);
        } else {
          if (compareIds.length >= 4) compareIds.shift();
          compareIds.push(id);
        }
        render(container, activeCat);
      });
    });

    const resetBtn = container.querySelector('#ebike-reset-compare');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        compareIds = ['bosch-cx-gen5', 'dji-avinox-m1', 'shimano-ep801'];
        render(container, activeCat);
      });
    }

    if (focusId) {
      const target = container.querySelector(`#eb-${focusId}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  return { render };
})();
