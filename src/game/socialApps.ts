import type { SimState, SocialPerson } from './mylife';
import { clampStat, formatRand } from './mylife';

export type UnlockedSocialPlatform = 'tiktok' | 'instagram' | 'facebook' | 'whatsapp';

export interface SocialAppPost {
  id: string;
  platform: 'instagram' | 'facebook';
  authorHandle: string;
  topic: string;
  caption: string;
  likes: number;
  comments: number;
  age: number;
  months: number;
}

export interface WhatsAppMessage {
  id: string;
  sender: 'me' | 'them';
  text: string;
  ageLabel: string;
}

export interface SocialAppsState {
  openedPlatforms: {
    tiktok: boolean;
    instagram: boolean;
    facebook: boolean;
    whatsapp: boolean;
  };
  handles: {
    instagram: string;
    facebook: string;
    whatsappNumber: string;
  };
  followersIg: number;
  friendsFb: number;
  igPosts: SocialAppPost[];
  fbPosts: SocialAppPost[];
  chats: Record<string, WhatsAppMessage[]>;
}

export function createDefaultSocialAppsState(playerName: string): SocialAppsState {
  const clean = playerName.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 14) || 'mzansi';
  return {
    openedPlatforms: {
      tiktok: true,
      instagram: false,
      facebook: false,
      whatsapp: true,
    },
    handles: {
      instagram: `@${clean}_za`,
      facebook: playerName,
      whatsappNumber: `082 ${Math.floor(100 + Math.random() * 899)} ${Math.floor(1000 + Math.random() * 8999)}`,
    },
    followersIg: 48,
    friendsFb: 24,
    igPosts: [],
    fbPosts: [],
    chats: {},
  };
}

export function ensureSocialAppsState(sim: SimState): SocialAppsState {
  if (sim.socialApps && sim.socialApps.openedPlatforms && sim.socialApps.chats) {
    return sim.socialApps;
  }
  return createDefaultSocialAppsState(sim.name);
}

export function ensureSportsMates(sim: SimState): SocialPerson[] {
  if (sim.sportsMates && sim.sportsMates.length > 0) return sim.sportsMates;
  return [
    {
      id: 'sport_teboho',
      name: 'Teboho Mokoena Jr.',
      relation: 'Sports Mate · Midfield',
      group: 'Friends',
      status: 62,
      health: 92,
      mood: 'Hyped',
      alive: true,
      gender: 'Male',
      race: 'Black',
      ageOffset: 0,
      personality: 'Funny',
      jobTitle: 'Club Captain',
    },
    {
      id: 'sport_keegan',
      name: 'Keegan Davids',
      relation: 'Sports Mate · Wing',
      group: 'Friends',
      status: 58,
      health: 90,
      mood: 'Focused',
      alive: true,
      gender: 'Male',
      race: 'Coloured',
      ageOffset: 1,
      personality: 'Popular',
      jobTitle: 'Fast Winger',
    },
    {
      id: 'sport_naledi',
      name: 'Naledi Khumalo',
      relation: 'Sports Mate · Track & Netball',
      group: 'Friends',
      status: 64,
      health: 94,
      mood: 'Chill',
      alive: true,
      gender: 'Female',
      race: 'Black',
      ageOffset: -1,
      personality: 'Kind',
      jobTitle: 'Sprinter',
    },
    {
      id: 'sport_pieter',
      name: 'Pieter Pretorius',
      relation: 'Sports Mate · Gym & Rugby',
      group: 'Friends',
      status: 54,
      health: 91,
      mood: 'Chill',
      alive: true,
      gender: 'Male',
      race: 'White',
      ageOffset: 1,
      personality: 'Normal',
      jobTitle: 'Flanker',
    },
  ];
}

export function openSocialAccount(
  prev: SimState,
  platform: UnlockedSocialPlatform,
  customHandle?: string
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'You are no longer alive.' };
  if (prev.age < 13) return { state: prev, ok: false, msg: 'Social media accounts unlock at Age 13.' };

  const next: SimState = structuredClone(prev);
  const apps = structuredClone(ensureSocialAppsState(next));
  apps.openedPlatforms[platform] = true;
  if (customHandle && customHandle.trim()) {
    if (platform === 'instagram') apps.handles.instagram = customHandle.trim().startsWith('@') ? customHandle.trim() : `@${customHandle.trim()}`;
    if (platform === 'facebook') apps.handles.facebook = customHandle.trim();
  }
  next.socialApps = apps;
  next.stats.happiness = clampStat(next.stats.happiness + 4);

  const label = platform.charAt(0).toUpperCase() + platform.slice(1);
  next.logs.push({
    id: `log_soc_open_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `Age: ${next.age} years${next.months ? ` ${next.months} months` : ''}: 📱 Created your ${label} account!`,
    tone: 'good',
  });

  return { state: next, ok: true, msg: `Your ${label} account is now active!` };
}

export function postToSocialApp(
  prev: SimState,
  platform: 'instagram' | 'facebook',
  topic: string
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'Start a new life first.' };
  if (prev.age < 13) return { state: prev, ok: false, msg: 'Social media unlocks at Age 13.' };

  const next: SimState = structuredClone(prev);
  const apps = structuredClone(ensureSocialAppsState(next));
  apps.openedPlatforms[platform] = true;

  const baseReach = Math.max(10, Math.round((next.stats.looks + (next.actorFame ?? 0) * 2) * (0.4 + Math.random() * 1.1)));
  const likes = baseReach + Math.floor(Math.random() * 120);
  const comments = Math.max(1, Math.floor(likes / 9));

  const captions: Record<string, string> = {
    lifestyle: `Mzansi weekend vibes in ${next.city} ✨`,
    hustle: `Grinding quietly — big moves loading 💼🇿🇦`,
    braai: `Sunday shisanyama with the squad 🔥`,
    fitness: `6am Virgin Active grind before traffic 💪`,
    opinion: `Load shedding almost finished my patience today ⚡`,
  };

  const post: SocialAppPost = {
    id: `post_${platform}_${Date.now()}`,
    platform,
    authorHandle: platform === 'instagram' ? apps.handles.instagram : apps.handles.facebook,
    topic,
    caption: captions[topic] ?? `Checking in from ${next.city}!`,
    likes,
    comments,
    age: next.age,
    months: next.months,
  };

  if (platform === 'instagram') {
    apps.igPosts = [post, ...apps.igPosts].slice(0, 25);
    const gain = Math.max(4, Math.floor(likes / 8));
    apps.followersIg += gain;
    if ((next.stats.looks ?? 50) >= 72 && Math.random() < 0.25) {
      next.money += 850;
    }
  } else {
    apps.fbPosts = [post, ...apps.fbPosts].slice(0, 25);
    apps.friendsFb += Math.max(1, Math.floor(likes / 25));
  }

  next.socialApps = apps;
  next.stats.happiness = clampStat(next.stats.happiness + 4);
  if (Math.random() < 0.3) {
    next.reputation = clampStat((next.reputation ?? 50) + 1);
  }

  next.logs.push({
    id: `log_post_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `Age: ${next.age} years${next.months ? ` ${next.months} months` : ''}: ${platform === 'instagram' ? '📸 Posted on Instagram' : '📘 Posted on Facebook'} ("${post.caption}") · ${likes} likes`,
    tone: 'good',
  });

  return {
    state: next,
    ok: true,
    msg: `Posted to ${platform === 'instagram' ? 'Instagram' : 'Facebook'}! Got ${likes} likes & ${comments} comments.`,
  };
}

export interface DmTargetSummary {
  id: string;
  name: string;
  roleLabel: string;
  groupTag: 'Family & Friends' | 'Schoolmates' | 'Teachers' | 'Work & Boss' | 'Sports Mates';
  relation: number;
}

export function collectAllDmTargets(sim: SimState): DmTargetSummary[] {
  const list: DmTargetSummary[] = [];
  for (const c of sim.contacts ?? []) {
    if (c.alive === false) continue;
    list.push({
      id: c.id,
      name: c.name,
      roleLabel: c.isClassmate ? 'Classmate' : c.relation,
      groupTag: c.isClassmate ? 'Schoolmates' : 'Family & Friends',
      relation: c.status,
    });
  }
  if (sim.age >= 5 && sim.age <= 18 && !sim.schoolDroppedOut) {
    for (const t of sim.schoolTeachers ?? []) {
      list.push({
        id: `teacher_${t.id}`,
        name: t.name,
        roleLabel: t.role,
        groupTag: 'Teachers',
        relation: t.relation,
      });
    }
  }
  if (sim.job) {
    if (sim.bossName) {
      list.push({
        id: 'work_boss',
        name: sim.bossName,
        roleLabel: `Boss (${sim.bossMood ?? 'Chill'})`,
        groupTag: 'Work & Boss',
        relation: sim.workPerformance ?? 65,
      });
    }
    (sim.coworkers ?? []).forEach((cw, idx) => {
      list.push({
        id: `coworker_${idx}`,
        name: cw.name,
        roleLabel: `${cw.role} (Co-worker)`,
        groupTag: 'Work & Boss',
        relation: cw.relation,
      });
    });
  }
  for (const sm of ensureSportsMates(sim)) {
    list.push({
      id: sm.id,
      name: sm.name,
      roleLabel: sm.relation,
      groupTag: 'Sports Mates',
      relation: sm.status,
    });
  }
  return list;
}

export function sendDirectChat(
  prev: SimState,
  targetId: string,
  targetName: string,
  targetGroup: DmTargetSummary['groupTag'],
  messageText: string,
  inviteOver: boolean = false
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'You are no longer alive.' };
  const cleanText = inviteOver
    ? 'Hey, pull through to my place for chills & food later?'
    : messageText.trim();
  if (!cleanText) return { state: prev, ok: false, msg: 'Type a message first.' };

  const next: SimState = structuredClone(prev);
  const apps = structuredClone(ensureSocialAppsState(next));
  apps.openedPlatforms.whatsapp = true;

  const ageLabel = `Age ${next.age}y${next.months ? ` ${next.months}m` : ''}`;
  const prevThread = apps.chats[targetId] ?? [];

  const replyPools: Record<DmTargetSummary['groupTag'], string[]> = {
    'Family & Friends': [
      'Aweh! Good to hear from you, miss you!',
      'Sharp sharp, let’s link up this weekend for a braai.',
      'Haha stop playing! Take care of yourself out there.',
    ],
    Schoolmates: [
      'Bro did you actually finish the assignment?! 😭',
      'Sharp! Meet me by the quad before next period.',
      'Send notes please if you have them!',
    ],
    Teachers: [
      'Thank you for checking in respectfully. Keep focused on your studies.',
      'Noted — see me briefly after class if you need revision pointers.',
    ],
    'Work & Boss': [
      'Noted, thanks for the update. Catch up at the morning stand-up.',
      'Aweh! Coffee run at 10am?',
      'Good work ethic this week — keep it steady.',
    ],
    'Sports Mates': [
      'Bet! Lace up, training starts sharp at 5pm! ⚽',
      'We’re winning the weekend derby for sure!',
    ],
  };

  let relDelta = inviteOver ? 7 : 4;
  let replyText = replyPools[targetGroup][Math.floor(Math.random() * replyPools[targetGroup].length)];
  if (inviteOver) {
    if (targetGroup === 'Teachers') {
      relDelta = -6;
      replyText = 'As your teacher, that would not be appropriate. Let’s keep communication strictly school-related.';
    } else {
      const agreed = Math.random() < 0.78;
      if (agreed) {
        replyText = `Yes! Pulling through in 30 mins — should I bring cooldrinks? 😄`;
        next.stats.happiness = clampStat(next.stats.happiness + 6);
      } else {
        relDelta = 1;
        replyText = `Eish sorry, hectic day today — rain check for Friday!`;
      }
    }
  }

  const msgMe: WhatsAppMessage = {
    id: `wm_me_${Date.now()}`,
    sender: 'me',
    text: cleanText,
    ageLabel,
  };
  const msgThem: WhatsAppMessage = {
    id: `wm_them_${Date.now() + 1}`,
    sender: 'them',
    text: replyText,
    ageLabel,
  };
  apps.chats[targetId] = [...prevThread, msgMe, msgThem].slice(-24);
  next.socialApps = apps;

  // Apply relationship boost to the real underlying entity
  if (targetGroup === 'Family & Friends' || targetGroup === 'Schoolmates') {
    next.contacts = (next.contacts ?? []).map((c) =>
      c.id === targetId ? { ...c, status: clampStat(c.status + relDelta) } : c
    );
  } else if (targetGroup === 'Teachers' && next.schoolTeachers) {
    const rawId = targetId.replace(/^teacher_/, '');
    next.schoolTeachers = next.schoolTeachers.map((t) =>
      t.id === rawId ? { ...t, relation: clampStat(t.relation + relDelta) } : t
    );
  } else if (targetGroup === 'Work & Boss') {
    if (targetId === 'work_boss') {
      next.workPerformance = clampStat((next.workPerformance ?? 65) + Math.max(0, Math.round(relDelta / 2)));
    } else if (targetId.startsWith('coworker_') && next.coworkers) {
      const cIdx = Number(targetId.replace('coworker_', ''));
      if (Number.isInteger(cIdx) && next.coworkers[cIdx]) {
        next.coworkers[cIdx] = {
          ...next.coworkers[cIdx],
          relation: clampStat(next.coworkers[cIdx].relation + relDelta),
        };
      }
    }
  } else if (targetGroup === 'Sports Mates') {
    const mates = ensureSportsMates(next).map((sm) =>
      sm.id === targetId ? { ...sm, status: clampStat(sm.status + relDelta) } : sm
    );
    next.sportsMates = mates;
  }

  if (inviteOver && relDelta > 0 && next.money >= 80) {
    next.money -= 80;
  }

  next.logs.push({
    id: `log_dm_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `Age: ${next.age} years${next.months ? ` ${next.months} months` : ''}: 💬 WhatsApp (${targetName}): "${replyText}"${inviteOver && relDelta > 0 ? ` (Spent ${formatRand(80)} snacks)` : ''}`,
    tone: relDelta >= 0 ? 'good' : 'bad',
  });

  return { state: next, ok: true, msg: `${targetName}: "${replyText}" (${relDelta >= 0 ? `+${relDelta}` : relDelta}% Rel)` };
}
