// 全局变量
let friendName = '';
let isMusicOn = true;
let currentState = 'a';
let friendAvatarUrl = '';

// 音效元素
const bgm1 = document.getElementById('bgm1');
const bgm2 = document.getElementById('bgm2');
const bgm3 = document.getElementById('bgm3');
const soundClick = document.getElementById('sound-click');
const soundImpact = document.getElementById('sound-impact');
const soundReward = document.getElementById('sound-reward');

// 状态元素
const stateA = document.getElementById('state-a');
const stateB = document.getElementById('state-b');
const stateC = document.getElementById('state-c');
const stateD = document.getElementById('state-d');

// 按钮元素
const joinBtn = document.getElementById('join-btn');
const readyBtn = document.getElementById('ready-btn');
const winBtn = document.getElementById('win-btn');
const loseBtn = document.getElementById('lose-btn');
const playAgainBtn = document.getElementById('play-again-btn');
const nextBtn = document.getElementById('next-btn');
const musicToggle = document.getElementById('music-toggle');
const unlockBtn = document.getElementById('unlock-btn');

// 其他元素
const playerNameInput = document.getElementById('player-name');
const myAvatar = document.getElementById('my-avatar');
const myName = document.getElementById('my-name');
const friendAvatar = document.getElementById('friend-avatar');
const friendNameElement = document.getElementById('friend-name');
const battleText = document.getElementById('battle-text');
const avatarLeft = document.getElementById('avatar-left');
const avatarRight = document.getElementById('avatar-right');
const resultTitle = document.getElementById('result-title');
const prizeImage = document.getElementById('prize-image');
const prizeName = document.getElementById('prize-name');
const prizeDescription = document.getElementById('prize-description');
const passwordContainer = document.getElementById('password-container');
const passwordInput = document.getElementById('password-input');
const passwordText = document.getElementById('password-text');
const avatarUpload = document.getElementById('avatar-upload');
const avatarInfo = document.getElementById('avatar-info');
const decorationsContainer = document.querySelector('.decorations');

// 配置数据
const config = window.GAME_CONFIG;

// 初始化页面
function init() {
    // 加载配置数据
    loadConfig();
    
    // 设置全局背景图片
    setBackgroundImage();
    
    // 创建背景装饰
    createDecorations();
    
    // 设置背景音乐源
    bgm1.src = config.bgm.bgm1;
    bgm2.src = config.bgm.bgm2;
    bgm3.src = config.bgm.bgm3;
    
    // 绑定事件
    bindEvents();
    
    // 播放背景音乐
    playBgm('bgm1');
}

// 设置全局背景图片
function setBackgroundImage() {
    if (config.backgroundImage) {
        document.body.style.backgroundImage = `url(${config.backgroundImage}), linear-gradient(135deg, rgba(135, 206, 235, 0.9) 0%, rgba(152, 251, 152, 0.9) 100%)`;
    }
}

// 加载配置数据
function loadConfig() {
    // 设置我方信息
    myName.textContent = config.myInfo.name;
    myAvatar.src = config.myInfo.avatar;
    
    // 设置朋友默认头像
    friendAvatar.src = config.friendDefault.avatar;
}

// 创建背景装饰
function createDecorations() {
    config.decorations.forEach((decoration, index) => {
        const item = document.createElement('div');
        item.className = 'decoration-item';
        item.style.left = `${Math.random() * 100}%`;
        item.style.top = `${Math.random() * 100}%`;
        item.style.animationDelay = `${index * 2}s`;
        item.style.backgroundImage = `url(${decoration})`;
        item.style.backgroundSize = 'contain';
        item.style.backgroundRepeat = 'no-repeat';
        decorationsContainer.appendChild(item);
    });
}

// 绑定事件
function bindEvents() {
    // 头像上传
    avatarUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                friendAvatarUrl = event.target.result;
                avatarInfo.textContent = '已上传头像';
            };
            reader.readAsDataURL(file);
        }
    });
    
    // 参加对决按钮
    joinBtn.addEventListener('click', () => {
        friendName = playerNameInput.value.trim();
        if (friendName) {
            playSound('click');
            // 设置用户名称（艺名）在左侧
            myName.textContent = friendName;
            // 设置我的名称在右侧
            friendNameElement.textContent = config.myInfo.name;
            // 设置朋友头像（用户头像）在左侧
            if (friendAvatarUrl) {
                myAvatar.src = friendAvatarUrl;
            } else {
                myAvatar.src = config.friendDefault.avatar;
            }
            // 设置我的头像在右侧
            friendAvatar.src = config.myInfo.avatar;
            switchState('b');
        } else {
            alert('请输入你的艺名！');
        }
    });
    
    // 准备好了按钮
    readyBtn.addEventListener('click', () => {
        playSound('click');
        
        // 显示水平线条
        document.querySelector('.horizontal-line.left-line').classList.add('active');
        document.querySelector('.horizontal-line.right-line').classList.add('active');
        
        // 显示VS文字动画
        document.querySelector('.vs-text').style.display = 'inline-block';
        
        // 延迟切换到对战页面
        setTimeout(() => {
            switchState('c');
            startBattleAnimation();
        }, 1000);
    });
    
    // 开始对战动画
    let lineInterval;
    
    // 我赢了按钮
    winBtn.addEventListener('click', () => {
        playSound('click');
        // 清除台词循环
        if (lineInterval) {
            clearInterval(lineInterval);
        }
        // 直接进入最后的奖品展示页面
        showResult('win');
    });
    
    // 我输了按钮
    loseBtn.addEventListener('click', () => {
        playSound('click');
        // 清除台词循环
        if (lineInterval) {
            clearInterval(lineInterval);
        }
        
        // 切换回状态B
        switchState('b');
        
        // 显示失败线条
        document.querySelector('.vertical-line.lose-line').classList.add('active');
        
        // 将用户的线条变为红色
        document.querySelector('.horizontal-line.left-line').style.background = 'linear-gradient(to right, #f44336, #e57373)';
        document.querySelector('.vertical-line.lose-line').style.background = 'linear-gradient(to bottom, #f44336, #e57373)';
        document.getElementById('my-out').textContent = 'out';
        document.getElementById('my-out').classList.add('active');
        
        // 将对手的线条变为绿色
        document.querySelector('.horizontal-line.right-line').style.background = 'linear-gradient(to right, #4CAF50, #81C784)';
        
        // 隐藏下一步按钮，显示再玩一次按钮
        nextBtn.style.display = 'none';
        playAgainBtn.style.display = 'block';
        
        // 实现页面向上滑动的过渡效果
        const stateB = document.querySelector('#state-b');
        stateB.style.transition = 'transform 1.5s ease';
        stateB.style.transform = 'translateY(-100vh)';
        
        // 延迟后切换到状态D显示失败结果
        setTimeout(() => {
            showResult('lose');
        }, 1500);
    });
    
    // 再玩一次按钮
    playAgainBtn.addEventListener('click', () => {
        playSound('click');
        resetGame();
    });
    
    // 音乐开关按钮
    musicToggle.addEventListener('click', toggleMusic);
    
    // 解锁按钮
    unlockBtn.addEventListener('click', unlockPrize);
    
    // 回车键事件
    playerNameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            joinBtn.click();
        }
    });
    
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            unlockBtn.click();
        }
    });
}

// 切换状态
function switchState(state) {
    // 隐藏所有状态
    stateA.classList.remove('active');
    stateB.classList.remove('active');
    stateC.classList.remove('active');
    stateD.classList.remove('active');
    
    // 显示目标状态
    switch (state) {
        case 'a':
            stateA.classList.add('active');
            playBgm('bgm1');
            break;
        case 'b':
            stateB.classList.add('active');
            playBgm('bgm1');
            break;
        case 'c':
            stateC.classList.add('active');
            playBgm('bgm2');
            break;
        case 'd':
            stateD.classList.add('active');
            playBgm('bgm3');
            break;
    }
    
    currentState = state;
}

// 播放背景音乐
function playBgm(type) {
    if (!isMusicOn) return;
    
    // 停止所有背景音乐
    bgm1.pause();
    bgm2.pause();
    bgm3.pause();
    bgm1.currentTime = 0;
    bgm2.currentTime = 0;
    bgm3.currentTime = 0;
    
    // 播放指定背景音乐
    if (type === 'bgm1') {
        bgm1.play().catch(e => console.log('背景音乐1播放失败:', e));
    } else if (type === 'bgm2') {
        bgm2.play().catch(e => console.log('背景音乐2播放失败:', e));
    } else if (type === 'bgm3') {
        bgm3.play().catch(e => console.log('背景音乐3播放失败:', e));
    }
}

// 播放音效
function playSound(type) {
    if (!isMusicOn) return;
    
    switch (type) {
        case 'click':
            soundClick.currentTime = 0;
            soundClick.play().catch(e => console.log('音效播放失败:', e));
            break;
        case 'impact':
            soundImpact.currentTime = 0;
            soundImpact.play().catch(e => console.log('音效播放失败:', e));
            break;
        case 'reward':
            soundReward.currentTime = 0;
            soundReward.play().catch(e => console.log('音效播放失败:', e));
            break;
    }
}

// 切换音乐开关
function toggleMusic() {
    isMusicOn = !isMusicOn;
    
    if (isMusicOn) {
        musicToggle.textContent = '🔊';
        playBgm(currentState === 'c' ? 'battle' : 'peace');
    } else {
        musicToggle.textContent = '🔇';
        bgmPeace.pause();
        bgmBattle.pause();
    }
}

// 开始对战动画
function startBattleAnimation() {
    // 循环滚动显示对战台词
    let lineIndex = 0;
    function displayNextLine() {
        battleText.textContent = config.battleLines[lineIndex];
        lineIndex = (lineIndex + 1) % config.battleLines.length;
    }
    
    // 初始显示第一句台词
    displayNextLine();
    
    // 每2秒切换一次台词
    lineInterval = setInterval(displayNextLine, 2000);
    
    // 设置头像
    if (friendAvatarUrl) {
        avatarLeft.style.backgroundImage = `url(${friendAvatarUrl})`;
    } else {
        avatarLeft.style.backgroundImage = `url(${config.friendDefault.avatar})`;
    }
    avatarRight.style.backgroundImage = `url(${config.myInfo.avatar})`;
    
    // 播放碰撞音效
    playSound('impact');
    
    // 延迟后显示结果选择按钮，但不清除台词循环
    setTimeout(() => {
        document.querySelector('.result-buttons').style.display = 'block';
    }, 500);
}

// 显示结果
function showResult(result) {
    switchState('d');
    playSound('reward');
    
    if (result === 'win') {
        resultTitle.textContent = '冠军诞生！';
        prizeImage.src = config.prizes.win.image;
        prizeName.textContent = config.prizes.win.name;
        prizeDescription.textContent = config.prizes.win.description;
        passwordContainer.classList.remove('active');
        // 显示额外图片
        const extraImage = document.getElementById('extra-image');
        if (config.prizes.win.emo) {
            extraImage.src = config.prizes.win.emo;
            extraImage.style.display = 'block';
        } else {
            extraImage.style.display = 'none';
        }
        // 隐藏下一步按钮，显示再玩一次按钮
        nextBtn.style.display = 'none';
        playAgainBtn.style.display = 'block';
    } else {
        resultTitle.textContent = '虽败犹荣！';
        prizeImage.src = config.prizes.lose.image;
        prizeName.textContent = config.prizes.lose.name;
        prizeDescription.textContent = config.prizes.lose.description;
        passwordContainer.classList.add('active');
        // 显示口令
        passwordText.textContent = config.losePassword;
        // 隐藏额外图片，只在打开惊喜后显示
        const extraImage = document.getElementById('extra-image');
        extraImage.style.display = 'none';
        // 隐藏下一步按钮，显示再玩一次按钮
        nextBtn.style.display = 'none';
        playAgainBtn.style.display = 'block';
    }
}

// 解锁奖品
function unlockPrize() {
    const password = passwordInput.value.trim();
    if (password === config.losePassword) {
        playSound('reward');
        alert('口令正确！安慰奖已解锁！');
        passwordContainer.style.display = 'none';
        
        // 隐藏再玩一次按钮
        playAgainBtn.style.display = 'none';
        
        // 创建显示第二张图片的按钮
        let showSecondImageBtn = document.getElementById('show-second-image-btn');
        if (!showSecondImageBtn) {
            showSecondImageBtn = document.createElement('button');
            showSecondImageBtn.id = 'show-second-image-btn';
            showSecondImageBtn.className = 'btn-primary';
            showSecondImageBtn.textContent = '打开惊喜！';
            document.querySelector('#state-d .container').insertBefore(showSecondImageBtn, playAgainBtn);
        }
        showSecondImageBtn.style.display = 'block';
        
        // 点击按钮显示第二张图片
        showSecondImageBtn.addEventListener('click', () => {
            playSound('reward');
            // 添加过渡动画
            prizeImage.classList.add('fade-out');
            setTimeout(() => {
                prizeImage.src = config.prizes.lose.secondImage;
                prizeImage.classList.remove('fade-out');
                prizeImage.classList.add('fade-in');
                showSecondImageBtn.style.display = 'none';
                
                // 显示第二张图片的名称
                if (config.prizes.lose.secondName) {
                    prizeName.textContent = config.prizes.lose.secondName;
                }
                
                // 显示第二张图片的描述文字
                if (config.prizes.lose.secondDescription) {
                    prizeDescription.textContent = config.prizes.lose.secondDescription;
                }
                
                // 显示额外图片
                const extraImage = document.getElementById('extra-image');
                if (config.prizes.lose.emo) {
                    extraImage.src = config.prizes.lose.emo;
                    extraImage.style.display = 'block';
                } else {
                    extraImage.style.display = 'none';
                }
                
                // 显示再玩一次按钮
                playAgainBtn.style.display = 'block';
            }, 500);
        });
    } else {
        alert('口令错误，请重试！');
    }
}

// 重置游戏
function resetGame() {
    playerNameInput.value = '';
    passwordInput.value = '';
    passwordContainer.classList.remove('active');
    friendAvatarUrl = '';
    avatarInfo.textContent = '或使用默认头像';
    
    // 移除显示第二张图片的按钮
    const showSecondImageBtn = document.getElementById('show-second-image-btn');
    if (showSecondImageBtn) {
        showSecondImageBtn.remove();
    }
    
    // 重置奖品图片的类
    prizeImage.classList.remove('fade-in', 'fade-out');
    
    // 重置线条状态
    const horizontalLines = document.querySelectorAll('.horizontal-line');
    horizontalLines.forEach(line => {
        line.classList.remove('active');
        line.style.background = 'linear-gradient(to right, #ffd700, #ffed4e)';
    });
    
    const verticalLines = document.querySelectorAll('.vertical-line');
    verticalLines.forEach(line => {
        line.classList.remove('active');
        line.style.background = 'linear-gradient(to bottom, #ffd700, #ffed4e)';
    });
    
    // 重置VS文字
    document.querySelector('.vs-text').style.display = 'inline-block';
    
    // 重置out文字
    document.getElementById('my-out').classList.remove('active');
    document.getElementById('friend-out').classList.remove('active');
    
    // 重置胜利者文字
    document.getElementById('winner-text').classList.remove('active');
    
    // 重置奖杯容器
    document.querySelector('.trophy-container').classList.remove('active');
    
    // 重置页面transform
    document.querySelector('#state-b').style.transform = 'translateY(0)';
    
    // 重置按钮的显示状态
    playAgainBtn.style.display = 'block';
    nextBtn.style.display = 'none';
    readyBtn.style.display = 'block';
    
    switchState('a');
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);

// 处理音频自动播放问题
window.addEventListener('click', () => {
    if (isMusicOn) {
        playBgm(currentState === 'c' ? 'battle' : 'peace');
    }
}, { once: true });