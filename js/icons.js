// Sân Tập Số — bộ icon thể thao SVG vẽ riêng (một phong cách: nét tròn, xanh sáng)
// Dùng: icon('run') hoặc icon('run','ic-lg'). Màu theo currentColor.
const ICONS={
 home:'<path d="M4 20c2-6 6-10 12-11"/><path d="M4 20h16"/><path d="M16 3v6"/><path d="M16 3l5 2-5 2"/><circle cx="7" cy="16" r="1.6" fill="currentColor" stroke="none"/>',
 book:'<path d="M12 6c-2-1.6-5-2.2-8-2v14c3-.2 6 .4 8 2 2-1.6 5-2.2 8-2V4c-3-.2-6 .4-8 2z"/><path d="M12 6v14"/>',
 layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
 muscle:'<circle cx="15.5" cy="5.5" r="3.2"/><path d="M13 8C9.6 9.2 7.5 12 7.5 15.5V21"/><path d="M16 8.6c2 .9 3 2.5 3 4.7 0 2.5-1.5 4.2-3.7 5"/><path d="M7.5 21h8"/><path d="M10.5 13.5c1.8-.6 3.6-.2 4.8 1"/>',
 dumbbell:'<path d="M6.5 7.5v9M3.5 10v4M17.5 7.5v9M20.5 10v4M6.5 12h11"/>',
 run:'<circle cx="15.5" cy="4" r="2"/><path d="M13.5 8L10.5 12l3 3-1.5 5.5"/><path d="M13.5 9.5L17 12l3.5-1"/><path d="M10.5 12L6.5 14.5"/><path d="M13.5 15l4 2.5.5 4"/><path d="M12 20.5L7.5 19"/>',
 jump:'<circle cx="9" cy="4.5" r="2"/><path d="M9 8l-1 5 4 3-1 5"/><path d="M8.5 9.5L4 7"/><path d="M8.5 9.5L13 6"/><path d="M12 16l4.5 1 2 3.5"/><path d="M3 21.5h18" stroke-dasharray="3 3"/>',
 jumphigh:'<circle cx="10" cy="3.5" r="2"/><path d="M10 7l-1.5 5L12 15l-1 5.5"/><path d="M9.5 8.5L5 5"/><path d="M9.5 8.5L15 4"/><path d="M12 15l4.5.5 2.5 4"/><path d="M2.5 12.5h19" stroke-dasharray="4 3"/>',
 ball:'<circle cx="12" cy="12" r="9"/><path d="M12 3c3 3 3 15 0 18M3.5 9c5 2 12 2 17 0M3.5 15c5-2 12-2 17 0"/>',
 soccer:'<circle cx="12" cy="12" r="9"/><path d="M12 8l3.2 2.3-1.2 3.7h-4L8.8 10.3z"/><path d="M12 3v5M20.5 9.5l-5.3.8M17.5 19l-3.5-5M6.5 19L10 14M3.5 9.5l5.3.8"/>',
 basketball:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.5 5c4 3.5 4 10.5 0 14M18.5 5c-4 3.5-4 10.5 0 14"/>',
 shuttle:'<path d="M9 15L4.5 4.5M12 14.5V3.5M15 15l4.5-10.5"/><path d="M4.5 4.5c2.5 1.8 12.5 1.8 15 0"/><path d="M8.5 15h7c0 3-1.6 5.5-3.5 5.5S8.5 18 8.5 15z"/>',
 trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 5H4a3 3 0 0 0 3.2 4M17 5h3a3 3 0 0 1-3.2 4"/><path d="M12 14v3M8.5 20.5h7M10 17h4l.7 3.5H9.3z"/>',
 medal:'<circle cx="12" cy="15" r="5.5"/><path d="M12 12.8l.9 1.8 2 .3-1.45 1.4.35 2-1.8-1-1.8 1 .35-2L9.1 14.9l2-.3z" fill="currentColor" stroke="none"/><path d="M8.5 10L5.5 3.5h4L12 8l2.5-4.5h4L15.5 10"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/>',
 stopwatch:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l3 2M9.5 2.5h5M12 2.5V6"/>',
 play:'<rect x="3" y="5" width="18" height="14" rx="4"/><path d="M10.5 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none"/>',
 route:'<path d="M5 19c6 0 3-6 7-8s5-3 7-6" stroke-dasharray="3.5 3.5"/><circle cx="5" cy="19" r="2.2"/><path d="M19 2.8a3 3 0 0 1 3 3c0 2.2-3 5.2-3 5.2s-3-3-3-5.2a3 3 0 0 1 3-3z"/><circle cx="19" cy="5.8" r="1.1" fill="currentColor" stroke="none"/>',
 whistle:'<path d="M3 10h9l7-3.5c.8 3.4-.6 7-3.6 8.6A7.5 7.5 0 1 1 8.5 8"/><circle cx="10" cy="15" r="2.4"/>',
 pulse:'<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',
 heart:'<path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7z"/><path d="M6.5 12h3l1.5-3 2.5 5 1.5-2h2.5"/>',
 apple:'<path d="M12 8c-1-2.5.5-4.5 3-5 .3 2.5-1.2 4.5-3 5z"/><path d="M12 8.5c-1.2-1.3-3.4-1.8-5.2-.6C4.4 9.5 4.6 14 6.6 17.6c1.3 2.4 3 3.4 5.4 2.6 2.4.8 4.1-.2 5.4-2.6 2-3.6 2.2-8.1-.2-9.7-1.8-1.2-4-.7-5.2.6z"/>',
 leaf:'<path d="M5 19C5 10 11 4.5 20 4c.5 9-4.5 15-13.5 15"/><path d="M5 19c2-6 6-10 11-12"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2L19 19M19 5l-1.8 1.8M6.8 17.2L5 19"/>',
 bolt:'<path d="M13 2.5L4.5 13.5H11L9.5 21.5 19 10h-6.5z" fill="currentColor" stroke="none"/>',
 music:'<path d="M9 18.5V6l11-2.5V16"/><circle cx="6.5" cy="18.5" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
 wind:'<path d="M3 8h10a3 3 0 1 0-3-3M2.5 12.5H16a3 3 0 1 1-3 3M4 17h6"/>',
 shield:'<path d="M12 3l7.5 2.8v6.2c0 4.6-3.2 7.7-7.5 9-4.3-1.3-7.5-4.4-7.5-9V5.8z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/>',
 clipboard:'<rect x="5.5" y="4.5" width="13" height="17" rx="2.5"/><path d="M9.5 4.5a2.5 2.5 0 0 1 5 0M9 11h6M9 15h4.5"/>',
 question:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.3A2.7 2.7 0 1 1 12 12.5V14"/><circle cx="12" cy="17.2" r="1.2" fill="currentColor" stroke="none"/>',
 check:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16.5 9"/>',
 cross:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
 puzzle:'<path d="M10 4.5a2.3 2.3 0 1 1 4 0h5.5v5.5a2.3 2.3 0 1 0 0 4v5.5H14a2.3 2.3 0 1 1-4 0H4.5V14a2.3 2.3 0 1 0 0-4V4.5z"/>',
 wheel:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/><path d="M12 3v7.2M12 13.8V21M3 12h7.2M13.8 12H21M5.6 5.6l5.1 5.1M13.3 13.3l5.1 5.1M18.4 5.6l-5.1 5.1M10.7 13.3l-5.1 5.1"/>',
 shoe:'<path d="M3 16.5c4.5.3 7-1 9.5-3.5l2.5 2c1.8 1.4 4 1.8 6 2v2.5H3z"/><path d="M12.5 13L15 9.5M14.8 14.8L17.5 11"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
 arrow:'<path d="M4 12h15M14 6l6 6-6 6"/>',
 back:'<path d="M20 12H5M10 6l-6 6 6 6"/>',
 tri:'<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>',
 flame:'<path d="M12 3c1 3.5-3.5 5-3.5 9a4.8 4.8 0 0 0 9.6 0c0-2-1-3.6-2.1-5-.3 1.2-1 2-2 2.4C14.6 6.8 13.6 4.6 12 3z"/><path d="M8.5 21h7"/>'
};
function icon(name,cls){
 return `<svg class="ic ${cls||''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]||ICONS.ball}</svg>`;
}
// Icon theo chủ đề bài học (dựa trên tên chủ đề, không dùng emoji trong dữ liệu)
function topicIconName(t){
 const s=(t.title+' '+t.part).toLowerCase();
 if(s.includes('cầu lông'))return 'shuttle';
 if(s.includes('bóng đá'))return 'soccer';
 if(s.includes('bóng rổ'))return 'basketball';
 if(s.includes('nhảy cao'))return 'jumphigh';
 if(s.includes('nhảy xa'))return 'jump';
 if(s.includes('ném bóng'))return 'target';
 if(s.includes('chạy cự li ngắn'))return 'bolt';
 if(s.includes('chạy cự li trung bình'))return 'pulse';
 if(s.includes('nhịp điệu'))return 'music';
 if(s.includes('bài tập thể dục'))return 'dumbbell';
 if(s.includes('dinh dưỡng'))return 'apple';
 if(s.includes('môi trường')||s.includes('tự nhiên'))return 'leaf';
 return 'run';
}
function topicIcon(t,cls){return icon(topicIconName(t),cls)}
// Đổ icon vào menu tĩnh trong index.html
document.querySelectorAll('[data-ic]').forEach(el=>{el.innerHTML=icon(el.dataset.ic)});
