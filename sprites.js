// 溫暖明亮像素風角色、物件、地形與對話頭像繪製引擎
(function () {
  const CHAR_STYLES = {
    carlo: {
      hair: '#3b2416', skin: '#f6cfa6', shirt: '#d6453a', pants: '#3b6496', shoes: '#f5f5f5',
      curly: true, backpack: true, role: '聖卡洛・阿庫蒂斯'
    },
    mom: {
      hair: '#693c22', skin: '#f8d4b0', shirt: '#e88d67', pants: '#6d5447', shoes: '#4d3324',
      longHair: true, role: '母親 安東尼婭'
    },
    beata: {
      hair: '#d9b15f', skin: '#f9d8b8', shirt: '#5b92b8', pants: '#456d8c', shoes: '#523b2c',
      bun: true, rosary: true, role: '波蘭保母 貝婭塔'
    },
    priest: {
      hair: '#8a8279', skin: '#f3caa2', shirt: '#2b2b33', pants: '#222229', shoes: '#1a1a1f',
      collar: true, role: '本堂神父'
    },
    anita: {
      hair: '#1f1816', skin: '#c98c5b', shirt: '#f0a52c', pants: '#c43e3e', shoes: '#593722',
      sari: true, longHair: true, role: '同學 阿妮塔'
    },
    leo: {
      hair: '#8c6239', skin: '#f4cba3', shirt: '#4f8f63', pants: '#4b5563', shoes: '#363b42',
      role: '好友 利奧'
    },
    marco: {
      hair: '#4a3222', skin: '#f4cba3', shirt: '#3a8696', pants: '#334e68', shoes: '#2c2c2c',
      wheelchair: true, role: '同學 馬可'
    },
    bully: {
      hair: '#5c4028', skin: '#f1c79d', shirt: '#7d6b91', pants: '#3e3d4d', shoes: '#2b2b2b',
      role: '愛起鬨的同學'
    },
    gelato: {
      hair: '#523624', skin: '#f3c69c', shirt: '#ffffff', pants: '#3c5a78', shoes: '#3b281c',
      chefHat: true, apron: '#d9534f', role: '冰淇淋店員'
    },
    yusuf: {
      hair: '#3a322d', skin: '#c48f65', shirt: '#6c7a58', pants: '#4d463e', shoes: '#332b24',
      beanie: '#8c5a3c', role: '街角朋友 尤素福'
    },
    grandpa: {
      hair: '#d6d4cf', skin: '#f0c49a', shirt: '#2d4c73', pants: '#474f59', shoes: '#3a2b1e',
      role: '外祖父'
    },
    friar: {
      hair: '#594233', skin: '#f2c79d', shirt: '#754c29', pants: '#633e1f', shoes: '#402612',
      robe: true, role: '方濟會修士'
    }
  };

  function px(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  // 繪製地圖上的像素角色
  function drawCharacter(ctx, x, y, charId, dir = 'down', frame = 0, scale = 2.6, isMoving = false) {
    const st = CHAR_STYLES[charId] || CHAR_STYLES.carlo;
    const s = scale;
    const bob = isMoving ? Math.sin(frame * 0.45) * 1.4 * s : Math.sin(frame * 0.08) * 0.4 * s;
    const ox = Math.round(x - 8 * s);
    const oy = Math.round(y - 18 * s + bob);

    // 地面柔影
    ctx.fillStyle = 'rgba(40, 22, 10, 0.24)';
    ctx.beginPath();
    ctx.ellipse(x, y + 2 * s, 6.8 * s, 3 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // 輪椅（馬可）
    if (st.wheelchair) {
      px(ctx, ox + 1 * s, oy + 12 * s, 14 * s, 8 * s, '#525f6e');
      ctx.strokeStyle = '#2d3748';
      ctx.lineWidth = s * 1.4;
      ctx.beginPath();
      ctx.arc(ox + 3.5 * s, oy + 17.5 * s, 3.5 * s, 0, Math.PI * 2);
      ctx.arc(ox + 12.5 * s, oy + 17.5 * s, 3.5 * s, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 腿部動畫
    const legSwing = isMoving ? Math.sin(frame * 0.45) * 1.6 * s : 0;
    if (st.robe) {
      px(ctx, ox + 3.5 * s, oy + 11 * s, 9 * s, 9 * s, st.shirt);
      px(ctx, ox + 3.5 * s, oy + 14 * s, 9 * s, 1.2 * s, '#ede0c8'); // 白色繩結
    } else if (!st.wheelchair) {
      px(ctx, ox + 4.5 * s, oy + 14 * s + legSwing * 0.4, 3 * s, 5 * s, st.pants);
      px(ctx, ox + 8.5 * s, oy + 14 * s - legSwing * 0.4, 3 * s, 5 * s, st.pants);
      px(ctx, ox + 4 * s, oy + 18.5 * s + legSwing * 0.4, 3.5 * s, 1.8 * s, st.shoes);
      px(ctx, ox + 8.5 * s, oy + 18.5 * s - legSwing * 0.4, 3.5 * s, 1.8 * s, st.shoes);
    }

    // 身體
    px(ctx, ox + 3.5 * s, oy + 8.5 * s, 9 * s, 6.2 * s, st.shirt);

    // 卡洛背包（背影或側身可見）
    if (st.backpack && dir === 'up') {
      px(ctx, ox + 4.5 * s, oy + 9.2 * s, 7 * s, 5 * s, '#355070');
      px(ctx, ox + 5.5 * s, oy + 10.2 * s, 5 * s, 1.4 * s, '#e6a82e');
    }

    // 特殊衣著裝飾
    if (st.collar) {
      px(ctx, ox + 6.8 * s, oy + 8.6 * s, 2.4 * s, 1.4 * s, '#ffffff');
    }
    if (st.sari) {
      px(ctx, ox + 3.5 * s, oy + 9 * s, 3 * s, 6 * s, '#c43e3e');
      px(ctx, ox + 6 * s, oy + 11 * s, 6.5 * s, 3.5 * s, '#c43e3e');
      px(ctx, ox + 6 * s, oy + 11 * s, 6.5 * s, 1 * s, '#ffd257');
    }
    if (st.apron) {
      px(ctx, ox + 4.5 * s, oy + 10 * s, 7 * s, 5.5 * s, st.apron);
    }
    if (st.rosary) {
      px(ctx, ox + 11 * s, oy + 12 * s, 1.3 * s, 3.2 * s, '#f6d57f');
    }

    // 手臂
    px(ctx, ox + 2 * s, oy + 9 * s, 1.8 * s, 4.5 * s, st.skin);
    px(ctx, ox + 12.2 * s, oy + 9 * s, 1.8 * s, 4.5 * s, st.skin);

    // 頭部
    px(ctx, ox + 3.5 * s, oy + 1.8 * s, 9 * s, 7 * s, st.skin);

    // 頭髮與帽子
    if (st.chefHat) {
      px(ctx, ox + 3.5 * s, oy - 1.5 * s, 9 * s, 4 * s, '#ffffff');
      px(ctx, ox + 3 * s, oy + 1.6 * s, 10 * s, 1.4 * s, '#e5e5e5');
    } else if (st.beanie) {
      px(ctx, ox + 3 * s, oy + 0.5 * s, 10 * s, 3.2 * s, st.beanie);
    } else {
      px(ctx, ox + 3 * s, oy + 0.8 * s, 10 * s, 3 * s, st.hair);
      if (st.curly) {
        // 卡洛招牌自然捲蓬鬆短髮
        px(ctx, ox + 2.4 * s, oy + 1.2 * s, 2 * s, 3.2 * s, st.hair);
        px(ctx, ox + 11.6 * s, oy + 1.2 * s, 2 * s, 3.2 * s, st.hair);
        px(ctx, ox + 4.5 * s, oy - 0.3 * s, 7 * s, 1.8 * s, st.hair);
      }
      if (st.longHair) {
        px(ctx, ox + 2.4 * s, oy + 2.5 * s, 1.8 * s, 6.2 * s, st.hair);
        px(ctx, ox + 11.8 * s, oy + 2.5 * s, 1.8 * s, 6.2 * s, st.hair);
      }
      if (st.bun) {
        px(ctx, ox + 5.5 * s, oy - 0.8 * s, 5 * s, 2 * s, st.hair);
      }
    }

    // 臉部表情（背面不畫眼睛）
    if (dir !== 'up') {
      const eyeOffset = dir === 'left' ? -1.1 * s : dir === 'right' ? 1.1 * s : 0;
      px(ctx, ox + 5.2 * s + eyeOffset, oy + 4.6 * s, 1.4 * s, 1.6 * s, '#261810');
      px(ctx, ox + 9.4 * s + eyeOffset, oy + 4.6 * s, 1.4 * s, 1.6 * s, '#261810');
      // 淡淡腮紅與溫暖微笑
      px(ctx, ox + 4.3 * s + eyeOffset, oy + 6.2 * s, 1.3 * s, 0.9 * s, 'rgba(230,115,95,0.45)');
      px(ctx, ox + 10.4 * s + eyeOffset, oy + 6.2 * s, 1.3 * s, 0.9 * s, 'rgba(230,115,95,0.45)');
      px(ctx, ox + 6.8 * s + eyeOffset, oy + 6.8 * s, 2.4 * s, 0.9 * s, '#a85a43');
    }

    // 聖卡洛淡淡的溫暖光暈（若玩家已進入神聖時刻可微亮）
    if (charId === 'carlo') {
      ctx.fillStyle = 'rgba(255, 224, 130, 0.14)';
      ctx.beginPath();
      ctx.arc(x, oy + 6 * s, 11 * s, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 繪製地圖上的互動物件
  function drawProp(ctx, x, y, type, tick = 0) {
    const pulse = 0.75 + Math.sin(tick * 0.08) * 0.25;
    switch (type) {
      case 'lamb': {
        // 倫敦哈羅德買的白色毛毛玩具小羊
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.beginPath(); ctx.ellipse(x, y + 10, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
        px(ctx, x - 11, y - 5, 22, 13, '#fffdf7');
        px(ctx, x - 14, y - 2, 7, 8, '#f4efe6');
        px(ctx, x + 7, y - 9, 9, 9, '#fffdf7');
        px(ctx, x + 12, y - 6, 3, 3, '#2d231c');
        px(ctx, x - 8, y + 7, 4, 5, '#42352c');
        px(ctx, x + 4, y + 7, 4, 5, '#42352c');
        break;
      }
      case 'monstrance': {
        // 散發溫暖金光的耶穌聖體（聖體光座）
        const grad = ctx.createRadialGradient(x, y - 14, 4, x, y - 14, 54 * pulse);
        grad.addColorStop(0, 'rgba(255, 240, 170, 0.85)');
        grad.addColorStop(0.5, 'rgba(255, 210, 90, 0.28)');
        grad.addColorStop(1, 'rgba(255, 210, 90, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(x, y - 14, 54 * pulse, 0, Math.PI * 2); ctx.fill();

        // 祭台
        px(ctx, x - 34, y + 4, 68, 22, '#efe2ca');
        px(ctx, x - 36, y, 72, 7, '#fffdf8');
        px(ctx, x - 8, y + 9, 16, 12, '#d89b28');
        // 聖體光座
        px(ctx, x - 8, y - 2, 16, 4, '#d9991e');
        px(ctx, x - 2, y - 12, 4, 10, '#e8b339');
        // 光芒
        ctx.strokeStyle = '#ffd559';
        ctx.lineWidth = 2.5;
        for (let i = 0; i < 12; i++) {
          const ang = (i / 12) * Math.PI * 2 + tick * 0.008;
          ctx.beginPath();
          ctx.moveTo(x + Math.cos(ang) * 10, y - 20 + Math.sin(ang) * 10);
          ctx.lineTo(x + Math.cos(ang) * 20, y - 20 + Math.sin(ang) * 20);
          ctx.stroke();
        }
        // 中央雪白聖體
        ctx.fillStyle = '#fffdf7';
        ctx.beginPath(); ctx.arc(x, y - 20, 9, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#e5a823';
        ctx.lineWidth = 2;
        ctx.stroke();
        // 紅色聖體燈
        ctx.fillStyle = `rgba(240, 65, 50, ${0.65 + 0.35 * pulse})`;
        ctx.beginPath(); ctx.arc(x + 30, y - 10, 5, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'trash': {
        // 海邊塑膠碎片 / 瓶子
        px(ctx, x - 8, y - 4, 14, 8, '#7cc6e8');
        px(ctx, x + 4, y - 2, 5, 4, '#e85d5d');
        px(ctx, x - 11, y + 3, 10, 5, '#e8f4fa');
        break;
      }
      case 'boat': {
        // 爺爺的木造海濱小船
        const floatY = Math.sin(tick * 0.06) * 3;
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath(); ctx.ellipse(x, y + 18 + floatY, 44, 12, 0, 0, Math.PI * 2); ctx.fill();
        px(ctx, x - 34, y - 4 + floatY, 68, 20, '#8c542b');
        px(ctx, x - 28, y - 14 + floatY, 34, 12, '#fff9ee');
        px(ctx, x - 22, y - 11 + floatY, 10, 6, '#76b5d9');
        px(ctx, x + 28, y - 2 + floatY, 10, 14, '#734220');
        break;
      }
      case 'dolphin': {
        // 躍出海面的海豚群
        for (let i = 0; i < 3; i++) {
          const phase = tick * 0.07 + i * 1.4;
          const jump = Math.max(0, Math.sin(phase)) * 22;
          const dx = x + (i - 1) * 36;
          const dy = y - jump;
          ctx.fillStyle = 'rgba(255,255,255,0.55)';
          ctx.beginPath(); ctx.ellipse(dx, y + 8, 16, 5, 0, 0, Math.PI * 2); ctx.fill();
          if (jump > 2) {
            ctx.fillStyle = '#538bb8';
            ctx.beginPath(); ctx.ellipse(dx, dy, 15, 7, -0.35, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#b4daf2';
            ctx.beginPath(); ctx.ellipse(dx + 2, dy + 2, 10, 4, -0.35, 0, Math.PI * 2); ctx.fill();
            px(ctx, dx + 12, dy - 4, 6, 3, '#538bb8'); // 嘴喙
            px(ctx, dx - 3, dy - 10, 5, 6, '#3f729c'); // 背鰭
          }
        }
        break;
      }
      case 'computer': {
        // 卡洛的書桌、電腦與遊戲機
        px(ctx, x - 30, y - 8, 60, 26, '#8a5a36');
        px(ctx, x - 26, y - 5, 52, 18, '#a67147');
        // 電腦螢幕（發出溫暖藍白光）
        px(ctx, x - 18, y - 26, 28, 20, '#2c3e50');
        px(ctx, x - 15, y - 23, 22, 14, '#7cd1f9');
        px(ctx, x - 10, y - 19, 12, 3, '#fff');
        px(ctx, x - 10, y - 14, 8, 2, '#ffe28a');
        // 旁邊的小遊戲機
        px(ctx, x + 14, y - 10, 12, 9, '#5e548e');
        px(ctx, x + 17, y - 8, 5, 4, '#b8b8ff');
        break;
      }
      case 'confessional': {
        // 溫馨木製告解亭
        px(ctx, x - 24, y - 34, 48, 48, '#6e4226');
        px(ctx, x - 20, y - 30, 40, 42, '#57321b');
        px(ctx, x - 16, y - 24, 14, 34, '#8c2d2d'); // 簾幕
        px(ctx, x + 4, y - 20, 12, 14, '#d9b573'); // 小格窗
        px(ctx, x - 3, y - 44, 6, 12, '#e6a82e');
        px(ctx, x - 7, y - 40, 14, 4, '#e6a82e');
        break;
      }
      case 'shrine': {
        // 聖母像與鮮花（龐貝 / 玫瑰經）
        px(ctx, x - 18, y - 30, 36, 44, '#e6dcc8');
        px(ctx, x - 14, y - 26, 28, 32, '#c8dff0');
        // 聖母剪影
        px(ctx, x - 6, y - 14, 12, 18, '#4a7fb5');
        px(ctx, x - 4, y - 21, 8, 7, '#f8d8b8');
        px(ctx, x - 7, y - 22, 14, 4, '#ffffff');
        // 小花朵
        px(ctx, x - 12, y + 6, 5, 5, '#e8687a');
        px(ctx, x - 3, y + 7, 5, 5, '#ffd257');
        px(ctx, x + 6, y + 6, 5, 5, '#f28c9f');
        break;
      }
      case 'gelato_cart': {
        // 義大利冰淇淋小攤
        px(ctx, x - 26, y - 10, 52, 24, '#f7f1e3');
        px(ctx, x - 28, y - 30, 56, 12, '#d9534f');
        for (let i = -24; i < 24; i += 12) {
          px(ctx, x + i, y - 30, 6, 12, '#ffffff');
        }
        px(ctx, x - 14, y - 6, 8, 8, '#ff9eb5');
        px(ctx, x - 2, y - 6, 8, 8, '#ffe28a');
        px(ctx, x + 10, y - 6, 8, 8, '#a3d9a5');
        break;
      }
      case 'labyrinth_goal': {
        // 沙特爾迷宮中心光芒十字架
        const grad = ctx.createRadialGradient(x, y, 4, x, y, 48 * pulse);
        grad.addColorStop(0, 'rgba(255, 245, 190, 0.92)');
        grad.addColorStop(0.55, 'rgba(242, 183, 59, 0.35)');
        grad.addColorStop(1, 'rgba(242, 183, 59, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(x, y, 48 * pulse, 0, Math.PI * 2); ctx.fill();

        px(ctx, x - 4, y - 16, 8, 32, '#ffd452');
        px(ctx, x - 14, y - 6, 28, 8, '#ffd452');
        break;
      }
      case 'kite': {
        const sway = Math.sin(tick * 0.06) * 8;
        ctx.strokeStyle = 'rgba(255,255,255,0.75)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(x, y + 10); ctx.lineTo(x + sway, y - 36); ctx.stroke();
        ctx.fillStyle = '#e85d4a';
        ctx.beginPath();
        ctx.moveTo(x + sway, y - 48);
        ctx.lineTo(x + 11 + sway, y - 36);
        ctx.lineTo(x + sway, y - 24);
        ctx.lineTo(x - 11 + sway, y - 36);
        ctx.closePath();
        ctx.fill();
        break;
      }
      case 'notice': {
        // 校園布告欄 / 書桌物件
        px(ctx, x - 20, y - 22, 40, 26, '#875731');
        px(ctx, x - 16, y - 18, 32, 18, '#e3c391');
        px(ctx, x - 12, y - 14, 10, 10, '#fff');
        px(ctx, x + 2, y - 14, 10, 8, '#ffe28a');
        px(ctx, x - 4, y + 4, 8, 12, '#694122');
        break;
      }
      default: {
        ctx.fillStyle = `rgba(255, 224, 120, ${pulse})`;
        ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  // 繪製發光互動標記（頭上驚嘆號或金星）
  function drawQuestMarker(ctx, x, y, tick, completed = false, offsetY = 62) {
    const floatY = Math.sin(tick * 0.1) * 4;
    if (completed) {
      ctx.fillStyle = 'rgba(74, 124, 89, 0.92)';
      ctx.beginPath(); ctx.arc(x, y - offsetY + floatY * 0.3, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('✓', x, y - offsetY + 4 + floatY * 0.3);
      return;
    }
    ctx.fillStyle = '#e6a82e';
    ctx.strokeStyle = '#3b2314';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y - offsetY + floatY, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#3b2314';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('!', x, y - offsetY + 5 + floatY);
  }

  // 繪製對話框大頭像（高清晰溫暖像素風）
  function drawPortrait(canvas, speakerId) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // 溫暖底色光暈
    const grad = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.7);
    if (speakerId === 'jesus' || speakerId === 'monstrance') {
      grad.addColorStop(0, '#fff9d6');
      grad.addColorStop(1, '#e8a82e');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      drawProp(ctx, w / 2, h / 2 + 18, 'monstrance', 20);
      return;
    }

    grad.addColorStop(0, '#fff6df');
    grad.addColorStop(1, '#e5cc9f');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const st = CHAR_STYLES[speakerId] || CHAR_STYLES.carlo;
    // 放大繪製半身像素像
    const s = 4.8;
    const cx = w / 2;
    const topY = 14;

    // 肩膀
    px(ctx, cx - 7 * s, topY + 11.5 * s, 14 * s, 7 * s, st.shirt);
    if (st.collar) px(ctx, cx - 1.8 * s, topY + 11.6 * s, 3.6 * s, 1.8 * s, '#ffffff');
    if (st.sari) {
      px(ctx, cx - 7 * s, topY + 11.5 * s, 5 * s, 7 * s, '#c43e3e');
      px(ctx, cx - 7 * s, topY + 11.5 * s, 5 * s, 1.2 * s, '#ffd257');
    }
    if (st.apron) px(ctx, cx - 4.5 * s, topY + 12.5 * s, 9 * s, 6 * s, st.apron);

    // 脖子與臉
    px(ctx, cx - 1.6 * s, topY + 9.5 * s, 3.2 * s, 2.5 * s, st.skin);
    px(ctx, cx - 5.2 * s, topY + 2 * s, 10.4 * s, 8.2 * s, st.skin);

    // 髮型
    if (st.chefHat) {
      px(ctx, cx - 5.2 * s, topY - 1.5 * s, 10.4 * s, 4.5 * s, '#ffffff');
    } else if (st.beanie) {
      px(ctx, cx - 5.6 * s, topY + 0.5 * s, 11.2 * s, 3.8 * s, st.beanie);
    } else {
      px(ctx, cx - 5.6 * s, topY + 0.8 * s, 11.2 * s, 3.2 * s, st.hair);
      if (st.curly) {
        px(ctx, cx - 6.4 * s, topY + 1.5 * s, 2 * s, 4.2 * s, st.hair);
        px(ctx, cx + 4.4 * s, topY + 1.5 * s, 2 * s, 4.2 * s, st.hair);
        px(ctx, cx - 4.2 * s, topY - 0.5 * s, 8.4 * s, 2 * s, st.hair);
      }
      if (st.longHair) {
        px(ctx, cx - 6.4 * s, topY + 2.5 * s, 2 * s, 9 * s, st.hair);
        px(ctx, cx + 4.4 * s, topY + 2.5 * s, 2 * s, 9 * s, st.hair);
      }
      if (st.bun) {
        px(ctx, cx - 2.8 * s, topY - 1 * s, 5.6 * s, 2.2 * s, st.hair);
      }
    }

    // 溫暖明亮的眼睛與笑容
    px(ctx, cx - 3.2 * s, topY + 5.2 * s, 1.5 * s, 1.8 * s, '#261810');
    px(ctx, cx + 1.7 * s, topY + 5.2 * s, 1.5 * s, 1.8 * s, '#261810');
    px(ctx, cx - 3.0 * s, topY + 5.3 * s, 0.5 * s, 0.5 * s, '#ffffff');
    px(ctx, cx + 1.9 * s, topY + 5.3 * s, 0.5 * s, 0.5 * s, '#ffffff');
    px(ctx, cx - 4.2 * s, topY + 7.2 * s, 1.5 * s, 0.9 * s, 'rgba(232,110,95,0.45)');
    px(ctx, cx + 2.7 * s, topY + 7.2 * s, 1.5 * s, 0.9 * s, 'rgba(232,110,95,0.45)');
    px(ctx, cx - 1.6 * s, topY + 7.9 * s, 3.2 * s, 1 * s, '#9c4c38');
  }

  function getRole(speakerId) {
    if (speakerId === 'monstrance' || speakerId === 'jesus') return '聖體中的耶穌';
    return (CHAR_STYLES[speakerId] && CHAR_STYLES[speakerId].role) || '';
  }

  window.Sprites = {
    drawCharacter,
    drawProp,
    drawQuestMarker,
    drawPortrait,
    getRole
  };
})();
