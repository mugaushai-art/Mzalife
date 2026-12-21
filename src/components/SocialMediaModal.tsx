import React, { useState } from 'react';
import {
  Heart,
  MessageCircle,
  Music2,
  Plus,
  Send,
  Share2,
  Sparkles,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { watchRollingTutorial } from '../game/tuckShopAndStash';
import {
  addTikTokComment,
  collectAllDmTargets,
  CREATE_VIDEO_OPTIONS,
  DmTargetSummary,
  EffectBadge,
  ensureSocialAppsState,
  ensureTikTokState,
  formatCompactCount,
  formatRand,
  openSocialAccount,
  postTikTokVideo,
  postToSocialApp,
  resolveTikTokDrama,
  sendDirectChat,
  shareTikTokVideo,
  SimState,
  SocialPlatformId,
  TikTokDramaPrompt,
  TikTokPostOutcome,
  TikTokVideoCategory,
  TikTokVideoItem,
  toggleFollowTikTokCreator,
  toggleLikeTikTokVideo,
  SA_CELEBRITIES_DIRECTORY,
} from '../game/mylife';
import { soundFX } from '../game/sound';

interface SocialMediaModalProps {
  sim: SimState;
  onUpdateSim: (next: SimState) => void;
  onFinishTikTokAction?: () => void;
  onClose: () => void;
}

type ExtendedSocialTab = SocialPlatformId | 'x' | 'youtube' | 'linkedin' | 'celebs';

const PLATFORMS: { id: ExtendedSocialTab; label: string; emoji: string }[] = [
  { id: 'tiktok', label: 'TikTok', emoji: '🎵' },
  { id: 'instagram', label: 'IG', emoji: '📸' },
  { id: 'facebook', label: 'Facebook', emoji: '📘' },
  { id: 'whatsapp', label: 'WhatsApp', emoji: '💬' },
  { id: 'x', label: 'X', emoji: '𝕏' },
  { id: 'youtube', label: 'YouTube', emoji: '▶️' },
  { id: 'linkedin', label: 'LinkedIn', emoji: '💼' },
  { id: 'celebs', label: 'Celebs', emoji: '⭐' },
];

export const SocialMediaModal: React.FC<SocialMediaModalProps> = ({
  sim,
  onUpdateSim,
  onFinishTikTokAction,
  onClose,
}) => {
  const [platform, setPlatform] = useState<ExtendedSocialTab>('tiktok');
  const [tikTokView, setTikTokView] = useState<'fyp' | 'profile'>('fyp');
  const [createOpen, setCreateOpen] = useState(false);
  const [postResult, setPostResult] = useState<TikTokPostOutcome | null>(null);
  const [activeDrama, setActiveDrama] = useState<TikTokDramaPrompt | null>(null);
  const [dramaOutcome, setDramaOutcome] = useState<{
    title: string;
    text: string;
    effects: EffectBadge[];
  } | null>(null);

  const [commentVideoId, setCommentVideoId] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [igHandleInput, setIgHandleInput] = useState('');
  const [fbNameInput, setFbNameInput] = useState('');
  const [dmGroupFilter, setDmGroupFilter] = useState<'ALL' | DmTargetSummary['groupTag']>('ALL');
  const [activeDmId, setActiveDmId] = useState<string | null>(null);
  const [dmText, setDmText] = useState('');
  const [xPosts, setXPosts] = useState<{ id: string; text: string; likes: number; reposts: number }[]>([]);
  const [xDraft, setXDraft] = useState('');
  const [ytVideos, setYtVideos] = useState<{ id: string; title: string; views: number }[]>([]);
  const [ytTitle, setYtTitle] = useState('');
  const [liUpdates, setLiUpdates] = useState<{ id: string; text: string; endorsements: number }[]>([]);
  const [followedCelebs, setFollowedCelebs] = useState<string[]>([]);

  const tt = ensureTikTokState(sim);
  const apps = ensureSocialAppsState(sim);
  const dmTargets = collectAllDmTargets(sim);
  const activeDmTarget = dmTargets.find((d) => d.id === activeDmId) ?? null;

  const activeCommentVideo: TikTokVideoItem | null = commentVideoId
    ? tt.videos.find((v) => v.id === commentVideoId) ?? null
    : null;

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 2200);
  };

  const handleCreateVideo = (category: TikTokVideoCategory) => {
    setCreateOpen(false);
    const { state, outcome } = postTikTokVideo(sim, category);
    onUpdateSim(state);
    setPostResult(outcome);
    if (outcome.tier === 'viral') soundFX.playCashSound();
    else if (outcome.tier === 'flop') soundFX.playWarningTone();
    else soundFX.playSuccessChord();
  };

  const handleClosePostResult = () => {
    const queuedDrama = postResult?.dramaPrompt ?? null;
    setPostResult(null);
    setTikTokView('fyp');
    if (queuedDrama) {
      soundFX.playEventAlert();
      setActiveDrama(queuedDrama);
    } else if (onFinishTikTokAction) {
      onFinishTikTokAction();
    }
  };

  const handleResolveDrama = (choiceId: 'clap_back' | 'ignore' | 'delete_video') => {
    if (!activeDrama) return;
    const res = resolveTikTokDrama(sim, activeDrama, choiceId);
    onUpdateSim(res.state);
    setActiveDrama(null);
    setDramaOutcome({ title: res.title, text: res.text, effects: res.effects });
    if (res.wonDrama) soundFX.playSuccessChord();
    else soundFX.playWarningTone();
  };

  const handleLike = (videoId: string) => {
    const next = toggleLikeTikTokVideo(sim, videoId);
    onUpdateSim(next);
    soundFX.playAgeChime();
  };

  const handleFollow = (handle: string) => {
    const next = toggleFollowTikTokCreator(sim, handle);
    onUpdateSim(next);
    const nowFollowing = ensureTikTokState(next).followingHandles.includes(handle);
    showToast(nowFollowing ? `Followed ${handle}` : `Unfollowed ${handle}`);
    soundFX.playAgeChime();
  };

  const handleShare = (videoId: string) => {
    const next = shareTikTokVideo(sim, videoId);
    onUpdateSim(next);
    showToast('Shared to Pretoria WhatsApp group ↗️');
    soundFX.playSuccessChord();
  };

  const handleSubmitComment = (textToSend?: string) => {
    if (!commentVideoId) return;
    const msg = (textToSend ?? commentInput).trim();
    if (!msg) return;
    const next = addTikTokComment(sim, commentVideoId, msg);
    onUpdateSim(next);
    if (!textToSend) setCommentInput('');
    soundFX.playAgeChime();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Social Media"
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center sm:p-3"
    >
      <div className="w-full max-w-md h-full sm:h-[calc(100dvh-24px)] sm:rounded-[28px] bg-[#0B0B0F] text-white sm:border-[0.5px] sm:border-white/20 shadow-[0_24px_70px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden relative">
        {/* TOP SOCIAL BAR */}
        <header className="px-3.5 pt-3 pb-2 border-b border-white/15 shrink-0 space-y-2.5 bg-[#0F0F14]/90 backdrop-blur-md">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Social Media"
                className="w-7 h-7 rounded-full bg-white/[0.08] border-[0.5px] border-white/20 text-white/85 hover:bg-white/15 flex items-center justify-center shrink-0 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              <div className="min-w-0">
                <h2 className="text-sm font-semibold tracking-tight truncate">
                  📱 Social Media (7 Platforms + Celebs)
                </h2>
                <div className="text-[10.5px] text-white/55 flex items-center gap-1.5 tabular-nums truncate">
                  <span>Rep: {sim.reputation ?? 50}%</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#4ADE80] font-mono font-medium">
                    {formatRand(sim.money)}
                  </span>
                </div>
              </div>
            </div>

            {platform === 'tiktok' && (
              <button
                type="button"
                onClick={() => setCreateOpen(true)}
                className="rounded-full bg-[#FE2C55] hover:bg-[#ff3b61] text-white px-3 py-1.5 text-[11px] font-semibold flex items-center gap-1 shadow-[0_6px_18px_rgba(254,44,85,0.35)] active:scale-95 transition-all shrink-0"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Create Video</span>
              </button>
            )}
          </div>

          {/* 7 PLATFORM TABS + SA CELEBS */}
          <div className="flex items-center gap-1 overflow-x-auto bg-white/[0.05] p-1 rounded-full border-[0.5px] border-white/10 journal-scroll">
            {PLATFORMS.map((p) => {
              const active = platform === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPlatform(p.id)}
                  className={`rounded-full py-1.5 px-2.5 text-[11px] font-medium whitespace-nowrap shrink-0 flex items-center justify-center gap-1 transition-colors ${
                    active
                      ? 'bg-white text-[#111111] font-semibold shadow-sm'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  <span aria-hidden="true">{p.emoji}</span>
                  <span>{p.label}</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* X (TWITTER) TAB */}
        {platform === 'x' && (
          <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3 journal-scroll">
            <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-3.5 space-y-2">
              <div className="text-sm font-bold">𝕏 @{sim.name.toLowerCase().replace(/\s+/g, '')}_za</div>
              <textarea
                rows={2}
                value={xDraft}
                onChange={(e) => setXDraft(e.target.value)}
                placeholder="Share a hot take on loadshedding, PSL, or politics..."
                className="w-full rounded-xl bg-black/50 border border-white/15 p-2.5 text-xs text-white"
              />
              <button
                type="button"
                disabled={!xDraft.trim()}
                onClick={() => {
                  const res = postToSocialApp(sim, 'facebook', 'opinion');
                  if (res.ok) onUpdateSim(res.state);
                  const likes = Math.max(4, Math.floor(Math.random() * 140 + (sim.actorFame ?? 0) * 8));
                  setXPosts((prev) => [
                    { id: `x_${Date.now()}`, text: xDraft.trim(), likes, reposts: Math.floor(likes * 0.28) },
                    ...prev,
                  ]);
                  setXDraft('');
                  soundFX.playSuccessChord();
                }}
                className="w-full min-h-[38px] rounded-xl bg-white text-black font-bold text-xs disabled:opacity-40"
              >
                Post to 𝕏
              </button>
            </div>
            {xPosts.length === 0 ? (
              <p className="py-6 text-center text-xs text-white/50">No posts on 𝕏 yet. Drop a thread above.</p>
            ) : (
              xPosts.map((p) => (
                <div key={p.id} className="rounded-xl border border-white/15 bg-white/[0.03] p-3 space-y-1 text-xs">
                  <div className="font-bold text-white/80">{sim.name}</div>
                  <p>{p.text}</p>
                  <div className="text-[11px] text-white/55 tabular-nums">
                    🔁 {p.reposts} reposts · ❤️ {p.likes} likes
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* YOUTUBE TAB */}
        {platform === 'youtube' && (
          <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3 journal-scroll">
            {/* Rolling Tutorial Video Card */}
            <div className="rounded-2xl border border-emerald-400/35 bg-emerald-500/10 p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="text-sm font-extrabold">🌿 Watch Rolling Tutorial (30 mins)</div>
                <span className="text-[11px] font-mono text-emerald-300 font-bold">
                  Skill {sim.rollingSkill ?? 0}/100
                </span>
              </div>
              <p className="text-[11px] text-white/75">
                Learn how to roll clean on YouTube · +10 Rolling Skill · Costs R5 Airtime (You have R{sim.airtime ?? 0})
              </p>
              <button
                type="button"
                disabled={(sim.airtime ?? 0) < 5}
                onClick={() => {
                  const res = watchRollingTutorial(sim);
                  if (res.ok) {
                    onUpdateSim(res.state);
                    soundFX.playSuccessChord();
                    setYtVideos((prev) => [
                      { id: `yt_roll_${Date.now()}`, title: 'How To Roll Clean — Tutorial Watched (+10 Skill)', views: 142000 },
                      ...prev,
                    ]);
                  } else {
                    soundFX.playWarningTone();
                  }
                }}
                className="w-full min-h-[40px] rounded-xl bg-[#22C55E] hover:bg-[#4ADE80] text-black font-extrabold text-xs disabled:opacity-40"
              >
                {(sim.airtime ?? 0) < 5 ? 'Need R5 Airtime (Tuck Shop)' : '▶️ Watch Tutorial (+10 Rolling Skill)'}
              </button>
            </div>

            <div className="rounded-2xl border border-red-400/25 bg-red-500/10 p-3.5 space-y-2">
              <div className="text-sm font-bold">▶️ YouTube Studio · {sim.name}</div>
              <input
                type="text"
                value={ytTitle}
                onChange={(e) => setYtTitle(e.target.value)}
                placeholder="Video title (e.g. A Day in My Mzansi Career)"
                className="w-full rounded-xl bg-black/50 border border-white/15 px-3 py-2 text-xs text-white"
              />
              <button
                type="button"
                disabled={!ytTitle.trim()}
                onClick={() => {
                  const res = postToSocialApp(sim, 'instagram', 'lifestyle');
                  if (res.ok) onUpdateSim(res.state);
                  const views = Math.floor(250 + Math.random() * 12000 + (sim.musicFame ?? 0) * 350);
                  setYtVideos((prev) => [{ id: `yt_${Date.now()}`, title: ytTitle.trim(), views }, ...prev]);
                  setYtTitle('');
                  soundFX.playSuccessChord();
                }}
                className="w-full min-h-[38px] rounded-xl bg-[#EF4444] text-white font-bold text-xs disabled:opacity-40"
              >
                Upload YouTube Video
              </button>
            </div>
            {ytVideos.map((v) => (
              <div key={v.id} className="rounded-xl border border-white/15 bg-white/[0.03] p-3 text-xs space-y-1">
                <div className="font-bold">{v.title}</div>
                <div className="text-[11px] text-white/60 tabular-nums">
                  👁️ {formatCompactCount(v.views)} views · Monetised AdSense Tier
                </div>
              </div>
            ))}
          </div>
        )}

        {/* LINKEDIN TAB */}
        {platform === 'linkedin' && (
          <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3 journal-scroll">
            <div className="rounded-2xl border border-sky-400/25 bg-sky-500/10 p-3.5 space-y-2">
              <div className="text-sm font-bold">💼 LinkedIn SA · {sim.name}</div>
              <div className="text-xs text-white/75">
                {sim.job ? `${sim.job.title} at ${sim.job.workplace}` : 'Open to Work'} ·{' '}
                {(sim.completedQualifications ?? []).length} Degrees · {(sim.completedShortCourses ?? []).length} Short Certs
              </div>
              <button
                type="button"
                onClick={() => {
                  const text = sim.job
                    ? `Proud to share a milestone as ${sim.job.title} at ${sim.job.workplace}!`
                    : `Excited to connect with South African recruiters and founders (#OpenToWork).`;
                  setLiUpdates((prev) => [
                    { id: `li_${Date.now()}`, text, endorsements: Math.floor(6 + Math.random() * 48) },
                    ...prev,
                  ]);
                  soundFX.playSuccessChord();
                }}
                className="w-full min-h-[38px] rounded-xl bg-[#0A66C2] text-white font-bold text-xs"
              >
                Publish Career Update
              </button>
            </div>
            {liUpdates.map((u) => (
              <div key={u.id} className="rounded-xl border border-white/15 bg-white/[0.03] p-3 text-xs space-y-1">
                <p>{u.text}</p>
                <div className="text-[11px] text-sky-300 tabular-nums">👏 {u.endorsements} reactions</div>
              </div>
            ))}
          </div>
        )}

        {/* SA CELEBRITIES DIRECTORY TAB */}
        {platform === 'celebs' && (
          <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-2.5 journal-scroll">
            <div className="text-xs text-white/70">
              Follow verified South African icons across music, sport, comedy, and business.
            </div>
            {SA_CELEBRITIES_DIRECTORY.map((celeb) => {
              const isFollowed = followedCelebs.includes(celeb.id);
              return (
                <div
                  key={celeb.id}
                  className="rounded-xl border border-white/15 bg-white/[0.04] p-3 flex items-center justify-between gap-2.5"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-white flex items-center gap-1.5">
                      <span>
                        {celeb.category === 'Music'
                          ? '🎵'
                          : celeb.category === 'Sport'
                          ? '🏆'
                          : celeb.category === 'Business'
                          ? '💼'
                          : celeb.category === 'Tech'
                          ? '💻'
                          : '🎬'}
                      </span>
                      <span className="truncate">{celeb.name}</span>
                      <span className="text-sky-400">✓</span>
                    </div>
                    <div className="text-[11px] text-white/60 truncate">
                      {celeb.handle} · {celeb.role} ({celeb.city})
                    </div>
                    <div className="text-[10.5px] text-amber-300 tabular-nums">
                      {celeb.followersLabel} followers · {celeb.category} · Collab {celeb.collabMinFame}+ Fame
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setFollowedCelebs((prev) =>
                        prev.includes(celeb.id) ? prev.filter((id) => id !== celeb.id) : [...prev, celeb.id]
                      )
                    }
                    className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 ${
                      isFollowed ? 'bg-white/15 text-white' : 'bg-[#FE2C55] text-white'
                    }`}
                  >
                    {isFollowed ? 'Following' : 'Follow'}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* INSTAGRAM, FACEBOOK, AND WHATSAPP SCREENS */}
        {platform === 'instagram' && (
          <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4 journal-scroll">
            {!apps.openedPlatforms.instagram ? (
              <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-5 text-center space-y-3">
                <div className="text-4xl">📸</div>
                <h3 className="text-base font-bold">Open Your Instagram Account</h3>
                <p className="text-xs text-white/65">
                  Share lifestyle reels, grow followers, and unlock brand cash sponsorships when your Looks are 72%+.
                </p>
                <input
                  type="text"
                  value={igHandleInput}
                  onChange={(e) => setIgHandleInput(e.target.value)}
                  placeholder={apps.handles.instagram}
                  className="w-full rounded-xl bg-black/40 border border-white/20 px-3 py-2 text-xs text-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    const res = openSocialAccount(sim, 'instagram', igHandleInput);
                    if (res.ok) {
                      onUpdateSim(res.state);
                      soundFX.playSuccessChord();
                    } else {
                      soundFX.playWarningTone();
                    }
                    showToast(res.msg);
                  }}
                  className="w-full min-h-[44px] rounded-xl bg-gradient-to-r from-[#EC4899] to-[#F59E0B] text-white font-bold text-xs"
                >
                  Create Instagram Account
                </button>
              </div>
            ) : (
              <>
                <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-3.5 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold">{apps.handles.instagram}</div>
                    <div className="text-xs text-white/60 tabular-nums">
                      {formatCompactCount(apps.followersIg)} followers · {apps.igPosts.length} posts
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="text-xs font-bold text-white/75">Post to Instagram Feed</div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      ['lifestyle', '✨ Weekend Vibes'],
                      ['hustle', '💼 Hustle Mode'],
                      ['braai', '🔥 Sunday Shisanyama'],
                      ['fitness', '💪 Gym Flex'],
                    ].map(([topic, label]) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => {
                          const res = postToSocialApp(sim, 'instagram', topic);
                          if (res.ok) {
                            onUpdateSim(res.state);
                            soundFX.playSuccessChord();
                          }
                          showToast(res.msg);
                        }}
                        className="min-h-[40px] rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/15 px-3 text-xs font-bold text-left"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="divide-y divide-white/10 rounded-xl border border-white/15 px-3">
                  {apps.igPosts.length === 0 ? (
                    <div className="py-6 text-center text-xs text-white/55">
                      No Instagram posts yet — drop your first photo above!
                    </div>
                  ) : (
                    apps.igPosts.map((post) => (
                      <div key={post.id} className="py-3 space-y-1 text-xs">
                        <div className="flex justify-between text-white/55">
                          <span className="font-bold text-white">{post.authorHandle}</span>
                          <span>Age {post.age}</span>
                        </div>
                        <p className="text-white/90">{post.caption}</p>
                        <div className="text-[11px] text-white/60 tabular-nums">
                          ❤️ {post.likes} likes · 💬 {post.comments} comments
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {platform === 'facebook' && (
          <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4 journal-scroll">
            {!apps.openedPlatforms.facebook ? (
              <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-5 text-center space-y-3">
                <div className="text-4xl">📘</div>
                <h3 className="text-base font-bold">Join Facebook Mzansi</h3>
                <p className="text-xs text-white/65">
                  Connect with family, classmates &amp; neighbourhood groups and share life updates.
                </p>
                <input
                  type="text"
                  value={fbNameInput}
                  onChange={(e) => setFbNameInput(e.target.value)}
                  placeholder={apps.handles.facebook}
                  className="w-full rounded-xl bg-black/40 border border-white/20 px-3 py-2 text-xs text-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    const res = openSocialAccount(sim, 'facebook', fbNameInput);
                    if (res.ok) {
                      onUpdateSim(res.state);
                      soundFX.playSuccessChord();
                    } else {
                      soundFX.playWarningTone();
                    }
                    showToast(res.msg);
                  }}
                  className="w-full min-h-[44px] rounded-xl bg-[#2563EB] text-white font-bold text-xs"
                >
                  Open Facebook Profile
                </button>
              </div>
            ) : (
              <>
                <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-3.5 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold">{apps.handles.facebook}</div>
                    <div className="text-xs text-white/60 tabular-nums">
                      {apps.friendsFb} friends · {apps.fbPosts.length} updates
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {[
                    ['opinion', '⚡ Load Shedding Rant'],
                    ['hustle', '💼 Work Milestone'],
                    ['braai', '🔥 Family Braai'],
                    ['lifestyle', '✨ Life Update'],
                  ].map(([topic, label]) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => {
                        const res = postToSocialApp(sim, 'facebook', topic);
                        if (res.ok) {
                          onUpdateSim(res.state);
                          soundFX.playSuccessChord();
                        }
                        showToast(res.msg);
                      }}
                      className="min-h-[40px] rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/15 px-3 text-xs font-bold text-left"
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="divide-y divide-white/10 rounded-xl border border-white/15 px-3">
                  {apps.fbPosts.length === 0 ? (
                    <div className="py-6 text-center text-xs text-white/55">
                      No Facebook status updates yet.
                    </div>
                  ) : (
                    apps.fbPosts.map((post) => (
                      <div key={post.id} className="py-3 space-y-1 text-xs">
                        <div className="flex justify-between text-white/55">
                          <span className="font-bold text-white">{post.authorHandle}</span>
                          <span>Age {post.age}</span>
                        </div>
                        <p className="text-white/90">{post.caption}</p>
                        <div className="text-[11px] text-white/60 tabular-nums">
                          👍 {post.likes} reactions · 💬 {post.comments} comments
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {platform === 'whatsapp' && (
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
            {activeDmTarget ? (
              <div className="flex-1 min-h-0 flex flex-col">
                <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between gap-2 bg-[#141419]">
                  <button
                    type="button"
                    onClick={() => setActiveDmId(null)}
                    className="text-xs font-bold text-[#22D3EE]"
                  >
                    ← Chats
                  </button>
                  <div className="text-center min-w-0">
                    <div className="text-xs font-bold truncate">{activeDmTarget.name}</div>
                    <div className="text-[10.5px] text-white/60 truncate">
                      {activeDmTarget.roleLabel} · {activeDmTarget.relation}% Rel
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const res = sendDirectChat(
                        sim,
                        activeDmTarget.id,
                        activeDmTarget.name,
                        activeDmTarget.groupTag,
                        '',
                        true
                      );
                      if (res.ok) {
                        onUpdateSim(res.state);
                        soundFX.playSuccessChord();
                      }
                      showToast(res.msg);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-[#22C55E] text-black text-[11px] font-bold whitespace-nowrap shrink-0"
                  >
                    Invite Over
                  </button>
                </div>

                <div className="flex-1 min-h-0 overflow-y-auto p-3.5 space-y-2 journal-scroll">
                  {(apps.chats[activeDmTarget.id] ?? []).length === 0 ? (
                    <div className="py-10 text-center text-xs text-white/50">
                      Say &ldquo;Aweh!&rdquo; or invite {activeDmTarget.name} over to chill.
                    </div>
                  ) : (
                    (apps.chats[activeDmTarget.id] ?? []).map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-2xl px-3 py-2 text-xs space-y-0.5 ${
                            msg.sender === 'me'
                              ? 'bg-[#075E54] text-white'
                              : 'bg-white/10 text-white'
                          }`}
                        >
                          <p>{msg.text}</p>
                          <div className="text-[9.5px] text-white/55 text-right">{msg.ageLabel}</div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="p-3 border-t border-white/10 space-y-2 bg-[#111116]">
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                    {['Aweh! How you keeping?', 'Pull through later?', 'Need a quick favour 🙏'].map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => {
                          const res = sendDirectChat(
                            sim,
                            activeDmTarget.id,
                            activeDmTarget.name,
                            activeDmTarget.groupTag,
                            q,
                            false
                          );
                          if (res.ok) {
                            onUpdateSim(res.state);
                            soundFX.playSuccessChord();
                          }
                          showToast(res.msg);
                        }}
                        className="shrink-0 rounded-full bg-white/10 border border-white/15 px-2.5 py-1 text-[11px]"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const res = sendDirectChat(
                        sim,
                        activeDmTarget.id,
                        activeDmTarget.name,
                        activeDmTarget.groupTag,
                        dmText,
                        false
                      );
                      if (res.ok) {
                        onUpdateSim(res.state);
                        setDmText('');
                        soundFX.playSuccessChord();
                      }
                      showToast(res.msg);
                    }}
                    className="flex gap-2"
                  >
                    <input
                      type="text"
                      value={dmText}
                      onChange={(e) => setDmText(e.target.value)}
                      placeholder={`Message ${activeDmTarget.name}...`}
                      className="flex-1 rounded-full bg-white/10 border border-white/20 px-3.5 py-2 text-xs text-white placeholder:text-white/45"
                    />
                    <button
                      type="submit"
                      className="w-9 h-9 rounded-full bg-[#22C55E] text-black flex items-center justify-center shrink-0"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              </div>
            ) : (
              <>
                <div className="px-3 py-2 border-b border-white/10 flex items-center gap-1.5 overflow-x-auto shrink-0">
                  {(
                    [
                      'ALL',
                      'Family & Friends',
                      'Schoolmates',
                      'Teachers',
                      'Work & Boss',
                      'Sports Mates',
                    ] as const
                  ).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setDmGroupFilter(g)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                        dmGroupFilter === g
                          ? 'bg-[#22C55E] text-black'
                          : 'border border-white/15 text-white/70'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
                <div className="flex-1 min-h-0 overflow-y-auto divide-y divide-white/10 px-3 journal-scroll">
                  {dmTargets
                    .filter((t) => dmGroupFilter === 'ALL' || t.groupTag === dmGroupFilter)
                    .map((t) => {
                      const lastMsg = (apps.chats[t.id] ?? []).slice(-1)[0];
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setActiveDmId(t.id)}
                          className="w-full py-3 text-left flex items-center justify-between gap-2 hover:bg-white/[0.04]"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold truncate">
                              {t.name}{' '}
                              <span className="font-normal text-white/55">· {t.groupTag}</span>
                            </div>
                            <div className="text-[11px] text-white/60 truncate">
                              {lastMsg ? lastMsg.text : t.roleLabel}
                            </div>
                          </div>
                          <span className="text-[11px] font-mono text-[#22C55E] tabular-nums shrink-0">
                            {t.relation}%
                          </span>
                        </button>
                      );
                    })}
                </div>
              </>
            )}
          </div>
        )}

        {platform === 'tiktok' && (
          <>
            {/* TIKTOK COMPACT PROFILE STATS + SUB-VIEW BAR */}
            <div className="px-3.5 py-2 border-b border-white/10 bg-[#111117] shrink-0 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 text-[10.5px] text-white/75 tabular-nums overflow-x-auto">
                <span>
                  <strong className="text-white font-semibold">
                    {formatCompactCount(tt.followers)}
                  </strong>{' '}
                  Followers
                </span>
                <span className="text-white/30">·</span>
                <span>
                  <strong className="text-white font-semibold">{tt.following}</strong> Following
                </span>
                <span className="text-white/30">·</span>
                <span>
                  <strong className="text-white font-semibold">
                    {formatCompactCount(tt.totalLikes)}
                  </strong>{' '}
                  Likes
                </span>
                <span className="text-white/30">·</span>
                <span>
                  <strong className="text-white font-semibold">{tt.videosPosted}</strong> Posts
                </span>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setTikTokView('fyp')}
                  className={`rounded-full px-2.5 py-1 text-[10.5px] font-medium transition-colors ${
                    tikTokView === 'fyp'
                      ? 'bg-white/18 text-white'
                      : 'text-white/55 hover:text-white'
                  }`}
                >
                  For You
                </button>
                <button
                  type="button"
                  onClick={() => setTikTokView('profile')}
                  className={`rounded-full px-2.5 py-1 text-[10.5px] font-medium transition-colors ${
                    tikTokView === 'profile'
                      ? 'bg-white/18 text-white'
                      : 'text-white/55 hover:text-white'
                  }`}
                >
                  Profile
                </button>
              </div>
            </div>

            {toastMsg && (
              <div className="absolute top-28 left-1/2 -translate-x-1/2 z-40 rounded-full bg-black/85 border-[0.5px] border-white/25 px-3.5 py-1 text-[11px] font-medium text-white shadow-lg pointer-events-none">
                {toastMsg}
              </div>
            )}

            {/* TIKTOK FOR YOU VERTICAL FULL-SCREEN FEED */}
            {tikTokView === 'fyp' ? (
              <div className="flex-1 min-h-0 overflow-y-auto snap-y snap-mandatory journal-scroll">
                {tt.videos.map((video) => {
                  const isLiked = tt.likedVideoIds.includes(video.id) || Boolean(video.likedByMe);
                  const isFollowing = tt.followingHandles.includes(video.creatorHandle);
                  const isMine = Boolean(video.isOwnVideo || video.creatorHandle === tt.handle);

                  return (
                    <section
                      key={video.id}
                      className={`relative h-full min-h-full snap-start flex flex-col justify-end overflow-hidden bg-gradient-to-br ${video.gradientClass}`}
                    >
                      {/* Centerpiece Fake Video Stage */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center px-10 pb-20 pointer-events-none select-none">
                        <div className="text-[82px] leading-none drop-shadow-[0_14px_30px_rgba(0,0,0,0.6)]">
                          {video.sceneEmoji}
                        </div>
                        <div className="mt-4 text-xs font-medium tracking-wide text-white/80">
                          {video.sceneBadge} · 👁️ {formatCompactCount(video.views)} views
                        </div>
                        {video.isViral && (
                          <div className="mt-1.5 text-[11px] font-semibold text-[#FBBF24]">
                            🔥 VIRAL ON MZANSI FYP
                          </div>
                        )}
                      </div>

                      {/* Scrim */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-black/95 via-black/55 to-transparent"
                      />

                      {/* Bottom Overlay: Creator & Caption Left + Action Buttons Right */}
                      <div className="relative z-10 flex items-end justify-between gap-3 px-4 pb-5 pt-4">
                        <div className="min-w-0 flex-1 space-y-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="w-8 h-8 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-base shrink-0">
                              {video.avatarEmoji}
                            </span>
                            <span className="text-sm font-semibold text-white truncate">
                              {video.creatorHandle}
                            </span>
                            {!isMine && (
                              <button
                                type="button"
                                onClick={() => handleFollow(video.creatorHandle)}
                                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold flex items-center gap-1 transition-colors ${
                                  isFollowing
                                    ? 'bg-white/15 text-white border border-white/25'
                                    : 'bg-[#FE2C55] text-white hover:bg-[#ff3b61]'
                                }`}
                              >
                                {isFollowing ? (
                                  <>
                                    <UserCheck className="w-3 h-3" />
                                    <span>Following</span>
                                  </>
                                ) : (
                                  <>
                                    <UserPlus className="w-3 h-3" />
                                    <span>Follow</span>
                                  </>
                                )}
                              </button>
                            )}
                          </div>

                          <p className="text-[13px] text-white/90 leading-snug">
                            {video.caption}
                          </p>

                          <div className="flex items-center gap-1.5 text-[11px] text-white/70 truncate">
                            <Music2 className="w-3 h-3 shrink-0" />
                            <span className="truncate">{video.soundTitle}</span>
                          </div>
                        </div>

                        {/* RIGHT VERTICAL TIKTOK ACTION RAIL */}
                        <div className="flex flex-col items-center gap-3.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleLike(video.id)}
                            className="flex flex-col items-center gap-0.5 active:scale-90 transition-transform"
                            aria-label="Like video"
                          >
                            <span
                              className={`w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-md border border-white/20 ${
                                isLiked ? 'bg-[#FE2C55]/25 text-[#FE2C55]' : 'bg-black/45 text-white'
                              }`}
                            >
                              <Heart
                                className={`w-5 h-5 ${isLiked ? 'fill-[#FE2C55] text-[#FE2C55]' : ''}`}
                              />
                            </span>
                            <span className="text-[11px] font-semibold tabular-nums">
                              {formatCompactCount(video.likes)}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setCommentVideoId(video.id)}
                            className="flex flex-col items-center gap-0.5 active:scale-90 transition-transform"
                            aria-label="Open comments"
                          >
                            <span className="w-11 h-11 rounded-full bg-black/45 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                              <MessageCircle className="w-5 h-5" />
                            </span>
                            <span className="text-[11px] font-semibold tabular-nums">
                              {formatCompactCount(video.comments.length)}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleShare(video.id)}
                            className="flex flex-col items-center gap-0.5 active:scale-90 transition-transform"
                            aria-label="Share video"
                          >
                            <span className="w-11 h-11 rounded-full bg-black/45 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                              <Share2 className="w-5 h-5" />
                            </span>
                            <span className="text-[11px] font-semibold tabular-nums">
                              {formatCompactCount(video.shares)}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setCreateOpen(true)}
                            className="flex flex-col items-center gap-0.5 active:scale-90 transition-transform"
                            aria-label="Create new TikTok video"
                          >
                            <span className="w-11 h-11 rounded-full bg-[#FE2C55] border border-white/30 flex items-center justify-center text-white shadow-[0_6px_18px_rgba(254,44,85,0.45)]">
                              <Plus className="w-5 h-5 stroke-[2.5]" />
                            </span>
                            <span className="text-[10.5px] font-semibold">Post</span>
                          </button>
                        </div>
                      </div>
                    </section>
                  );
                })}
              </div>
            ) : (
              /* TIKTOK PROFILE VIEW */
              <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4 journal-scroll">
                <div className="rounded-[24px] bg-white/[0.05] border-[0.5px] border-white/15 p-4 flex flex-col items-center text-center gap-2.5">
                  <div className="w-16 h-16 rounded-full bg-white/10 border border-white/25 flex items-center justify-center text-3xl">
                    {sim.gender === 'Female' ? '👧🏽' : '🧑🏽'}
                  </div>
                  <div>
                    <div className="text-base font-semibold">{sim.name}</div>
                    <div className="text-xs text-white/60">{tt.handle} · Pretoria, SA 🇿🇦</div>
                  </div>

                  <div className="grid grid-cols-4 gap-2 w-full pt-2 border-t border-white/10">
                    <div>
                      <div className="text-sm font-bold tabular-nums">
                        {formatCompactCount(tt.followers)}
                      </div>
                      <div className="text-[10px] text-white/55">Followers</div>
                    </div>
                    <div>
                      <div className="text-sm font-bold tabular-nums">{tt.following}</div>
                      <div className="text-[10px] text-white/55">Following</div>
                    </div>
                    <div>
                      <div className="text-sm font-bold tabular-nums">
                        {formatCompactCount(tt.totalLikes)}
                      </div>
                      <div className="text-[10px] text-white/55">Total Likes</div>
                    </div>
                    <div>
                      <div className="text-sm font-bold tabular-nums">{tt.videosPosted}</div>
                      <div className="text-[10px] text-white/55">Videos</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCreateOpen(true)}
                    className="mt-1 w-full rounded-full bg-[#FE2C55] hover:bg-[#ff3b61] py-2.5 text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create New Video</span>
                  </button>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-semibold text-white/70">My Posted Videos</h3>
                  {tt.videos.filter((v) => v.isOwnVideo).length === 0 ? (
                    <div className="rounded-[20px] bg-white/[0.03] border-[0.5px] border-white/10 p-5 text-center text-xs text-white/55">
                      No videos posted yet. Tap Create New Video to go viral in Mzansi!
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2.5">
                      {tt.videos
                        .filter((v) => v.isOwnVideo)
                        .map((vid) => (
                          <button
                            key={vid.id}
                            type="button"
                            onClick={() => setCommentVideoId(vid.id)}
                            className={`rounded-[18px] bg-gradient-to-br ${vid.gradientClass} border-[0.5px] border-white/20 p-3 text-left flex flex-col justify-between min-h-[128px] hover:border-white/40 transition-colors`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-2xl">{vid.sceneEmoji}</span>
                              {vid.isViral && <Sparkles className="w-4 h-4 text-[#FBBF24]" />}
                            </div>
                            <div className="space-y-1">
                              <div className="text-xs font-semibold text-white truncate">
                                {vid.sceneBadge}
                              </div>
                              <div className="text-[10.5px] text-white/75 tabular-nums">
                                👁️ {formatCompactCount(vid.views)} · ❤️ {formatCompactCount(vid.likes)}
                              </div>
                            </div>
                          </button>
                        ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}

        {/* COMMENTS DRAWER */}
        {activeCommentVideo && (
          <div
            onClick={() => setCommentVideoId(null)}
            className="absolute inset-0 z-30 bg-black/60 backdrop-blur-sm flex items-end"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-h-[72%] rounded-t-[24px] bg-[#141419]/95 border-t border-white/20 p-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">
                  Comments ({activeCommentVideo.comments.length})
                </span>
                <button
                  type="button"
                  onClick={() => setCommentVideoId(null)}
                  className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:text-white"
                  aria-label="Close comments"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto space-y-2.5 pr-1 journal-scroll">
                {activeCommentVideo.comments.map((c) => (
                  <div key={c.id} className="flex items-start justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <span className="font-semibold text-white/70">{c.author}</span>
                      <p className="text-white/95 mt-0.5 leading-snug">{c.text}</p>
                    </div>
                    <span className="text-[10.5px] text-white/50 shrink-0 tabular-nums">
                      ❤️ {c.likes}
                    </span>
                  </div>
                ))}
              </div>

              {/* Quick SA comment pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {['W video bro 🔥', 'Eish this guy 😂', 'Follow back?'].map((quick) => (
                  <button
                    key={quick}
                    type="button"
                    onClick={() => handleSubmitComment(quick)}
                    className="shrink-0 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 px-2.5 py-1 text-[11px] text-white/90"
                  >
                    {quick}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSubmitComment();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  placeholder="Add comment..."
                  maxLength={120}
                  className="flex-1 rounded-full bg-white/10 border border-white/20 px-3.5 py-2 text-xs text-white placeholder:text-white/45 focus:outline-none focus:border-white/45"
                />
                <button
                  type="submit"
                  aria-label="Send comment"
                  className="w-9 h-9 rounded-full bg-[#FE2C55] text-white flex items-center justify-center shrink-0 hover:bg-[#ff3b61]"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* CREATE VIDEO CHOICE BOX */}
        {createOpen && (
          <div
            onClick={() => setCreateOpen(false)}
            className="absolute inset-0 z-40 bg-black/65 backdrop-blur-sm flex items-center justify-center p-5"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[336px] rounded-[24px] bg-[#121216]/90 backdrop-blur-xl border-[0.5px] border-white/20 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.8)] flex flex-col items-center text-center gap-3 animate-choice-slide-up"
            >
              <div className="text-4xl leading-none">🎬</div>
              <h3 className="text-lg font-semibold text-white">Create TikTok Video</h3>
              <p className="text-xs text-white/75">What video do you want to post?</p>

              <div className="w-full flex flex-col gap-2 pt-1">
                {CREATE_VIDEO_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleCreateVideo(opt.id)}
                    className="w-full rounded-full bg-white/10 hover:bg-white/20 border-[0.5px] border-white/20 py-2.5 px-4 text-xs font-medium text-white flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                  >
                    <span>{opt.label}</span>
                    <span aria-hidden="true">{opt.emoji}</span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="text-[11px] text-white/55 hover:text-white pt-1"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* POST VIDEO OUTCOME BOX */}
        {postResult && (
          <div
            onClick={handleClosePostResult}
            className="absolute inset-0 z-40 bg-black/65 backdrop-blur-sm flex items-center justify-center p-5"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[336px] rounded-[24px] bg-[#121216]/90 backdrop-blur-xl border-[0.5px] border-white/20 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.8)] flex flex-col items-center text-center gap-3 animate-choice-slide-up"
            >
              <div className="text-4xl leading-none">{postResult.video.sceneEmoji}</div>
              <h3 className="text-[17px] font-semibold text-white">{postResult.summaryTitle}</h3>
              <p className="text-xs text-white/80 leading-relaxed">{postResult.summaryText}</p>

              <div className="w-full rounded-[16px] bg-white/[0.06] border border-white/15 px-3 py-2 text-[11px] flex items-center justify-around tabular-nums">
                <span>👁️ {formatCompactCount(postResult.video.views)} views</span>
                <span>❤️ {formatCompactCount(postResult.video.likes)} likes</span>
                <span>➕ +{formatCompactCount(postResult.followersGained)} followers</span>
              </div>

              <div className="w-full rounded-[16px] bg-white/[0.04] border border-white/10 px-3 py-2 text-left space-y-1">
                {postResult.video.comments.slice(0, 2).map((c) => (
                  <div key={c.id} className="text-[11px] text-white/80 truncate">
                    <span className="font-semibold text-white/60">{c.author}: </span>
                    {c.text}
                  </div>
                ))}
              </div>

              <div className="w-full flex flex-wrap items-center justify-center gap-1.5">
                {postResult.effects.map((eff) => (
                  <span
                    key={eff.label}
                    className={`rounded-full border-[0.5px] px-2.5 py-1 text-[11px] font-semibold tabular-nums ${
                      eff.positive
                        ? 'bg-[#22C55E]/20 text-[#4ADE80] border-[#4ADE80]/35'
                        : 'bg-[#EF4444]/20 text-[#F87171] border-[#F87171]/35'
                    }`}
                  >
                    {eff.label}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={handleClosePostResult}
                className="w-full rounded-full bg-white/15 hover:bg-white/25 border border-white/25 py-2.5 text-xs font-semibold text-white transition-colors"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* TIKTOK DRAMA CHOICE BOX */}
        {activeDrama && (
          <div className="absolute inset-0 z-40 bg-black/70 backdrop-blur-sm flex items-center justify-center p-5">
            <div className="w-full max-w-[336px] rounded-[24px] bg-[#121216]/90 backdrop-blur-xl border-[0.5px] border-white/20 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] flex flex-col items-center text-center gap-3.5 animate-choice-slide-up">
              <div className="text-4xl leading-none">{activeDrama.dissAvatarEmoji}</div>
              <h3 className="text-[18px] font-semibold text-white">TikTok Drama! 🎭</h3>
              <p className="text-xs text-white/80 leading-relaxed">{activeDrama.dissLine}</p>

              <div className="w-full flex flex-col gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleResolveDrama('clap_back')}
                  className="w-full rounded-full bg-[#EF4444]/25 hover:bg-[#EF4444]/35 border-[0.5px] border-[#F87171]/40 py-2.5 px-4 text-xs font-semibold text-white transition-all active:scale-[0.98]"
                >
                  Clap back 🔥
                </button>
                <button
                  type="button"
                  onClick={() => handleResolveDrama('ignore')}
                  className="w-full rounded-full bg-[#22C55E]/20 hover:bg-[#22C55E]/30 border-[0.5px] border-[#4ADE80]/35 py-2.5 px-4 text-xs font-semibold text-white transition-all active:scale-[0.98]"
                >
                  Ignore 😌
                </button>
                <button
                  type="button"
                  onClick={() => handleResolveDrama('delete_video')}
                  className="w-full rounded-full bg-white/10 hover:bg-white/20 border-[0.5px] border-white/25 py-2.5 px-4 text-xs font-semibold text-white transition-all active:scale-[0.98]"
                >
                  Delete video 🗑️
                </button>
              </div>
            </div>
          </div>
        )}

        {/* DRAMA OUTCOME MODAL */}
        {dramaOutcome && (
          <div
            onClick={() => setDramaOutcome(null)}
            className="absolute inset-0 z-40 bg-black/70 backdrop-blur-sm flex items-center justify-center p-5"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[336px] rounded-[24px] bg-[#121216]/90 backdrop-blur-xl border-[0.5px] border-white/20 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] flex flex-col items-center text-center gap-3 animate-choice-slide-up"
            >
              <div className="text-4xl leading-none">🎭</div>
              <h3 className="text-[17px] font-semibold text-white">{dramaOutcome.title}</h3>
              <p className="text-xs text-white/80 leading-relaxed">{dramaOutcome.text}</p>

              <div className="w-full flex flex-wrap items-center justify-center gap-1.5">
                {dramaOutcome.effects.map((eff) => (
                  <span
                    key={eff.label}
                    className={`rounded-full border-[0.5px] px-2.5 py-1 text-[11px] font-semibold tabular-nums ${
                      eff.positive
                        ? 'bg-[#22C55E]/20 text-[#4ADE80] border-[#4ADE80]/35'
                        : 'bg-[#EF4444]/20 text-[#F87171] border-[#F87171]/35'
                    }`}
                  >
                    {eff.label}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setDramaOutcome(null);
                  if (onFinishTikTokAction) onFinishTikTokAction();
                }}
                className="w-full rounded-full bg-white/15 hover:bg-white/25 border border-white/25 py-2.5 text-xs font-semibold text-white transition-colors"
              >
                Continue
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
