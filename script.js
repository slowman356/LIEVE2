// 主播案例資料庫
const streamerData = {
    'luna': {
        name: 'Luna 露娜',
        img: 'https://picsum.photos/400/600?1',
        tags: ['歌唱才藝', '鋼琴彈唱', '療癒系'],
        desc: 'Luna 加入前是一位音樂系學生。透過公司提供的專業聲卡設備調校與短影音培訓，她在三個月內成功從零漲粉至 10 萬，目前已是平台最具代表性的音樂主播之一。',
        income: '$12,500+',
        fans: '100K+',
        hours: '4h'
    },
    'kimi': {
        name: 'Kimi 老師',
        img: 'https://picsum.photos/400/600?2',
        tags: ['美妝時尚', '穿搭分享', '高情商'],
        desc: 'Kimi 擅長透過專業的美妝知識吸引核心受眾。公司經紀團隊協助她與多個國際專櫃品牌進行直播帶貨合作，成功將直播熱度轉化為穩定的商業收益，實現職業轉型。',
        income: '$25,000+',
        fans: '250K+',
        hours: '5h'
    },
    'alex': {
        name: '小強 Alex',
        img: 'https://picsum.photos/400/600?3',
        tags: ['競技遊戲', '幽默解說', '電競'],
        desc: '作為退役職業選手，Alex 在加入後透過公司配置的專屬剪輯師，將直播精彩片段轉載至 TikTok，成功打造出個人 IP 流量，是目前遊戲頻道最受矚目的新星。',
        income: '$8,000+',
        fans: '180K+',
        hours: '6h'
    },
    'mina': {
        name: 'Mina',
        img: 'https://picsum.photos/400/600?4',
        tags: ['戶外冒險', '實境秀', '旅遊'],
        desc: 'Mina 喜歡帶著鏡頭環遊世界。公司為她提供了全球漫遊穩定網路解決方案與專業移動直播套裝，讓她在極端環境下也能保持高清直播，成為最受歡迎的戶外頻道。',
        income: '$15,000+',
        fans: '120K+',
        hours: '3h'
    }
};

function openStreamer(id) {
    const data = streamerData[id];
    document.getElementById('m-name').innerText = data.name;
    document.getElementById('m-img').src = data.img;
    document.getElementById('m-desc').innerText = data.desc;
    document.getElementById('m-income').innerText = data.income;
    document.getElementById('m-fans').innerText = data.fans;
    document.getElementById('m-hours').innerText = data.hours;
    
    const tagsBox = document.getElementById('m-tags');
    tagsBox.innerHTML = '';
    data.tags.forEach(t => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.innerText = t;
        tagsBox.appendChild(span);
    });

    document.getElementById('streamerModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('streamerModal').style.display = 'none';
}

function showApply(){
    document.getElementById("homePage").style.display="none";
    document.getElementById("applyPage").style.display="block";
    window.scrollTo(0,0);
}

function goHome(){
    document.getElementById("applyPage").style.display="none";
    document.getElementById("homePage").style.display="block";
    window.scrollTo(0,0);
}