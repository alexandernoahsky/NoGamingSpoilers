// SPDX-License-Identifier: MIT
// What a post, a page topic and a comment look like on sites where the general rules are not enough.
// Everything else is worked out from links and paragraphs in cover.js.

const GENERAL_RULES = {
  card: '',
  topic: 'h1',
  replies: '#comments, #disqus_thread, .comments, .comment-list, .comments-area, [itemprop="comment"]',
  leaveAlone: '',
};

const SITE_RULES = {
  'youtube.com': {
    card: 'ytd-rich-item-renderer, ytd-video-renderer, ytd-compact-video-renderer, ytd-grid-video-renderer, '
      + 'ytd-playlist-renderer, ytd-channel-renderer, ytd-post-renderer, ytd-playlist-video-renderer, '
      + 'ytd-playlist-panel-video-renderer, ytd-reel-item-renderer, ytd-comment-view-model, yt-lockup-view-model, '
      + 'ytm-shorts-lockup-view-model, .ytp-ce-element, .ytp-modern-videowall-still, .ytp-videowall-still',
    topic: 'ytd-watch-metadata #title',
    replies: 'ytd-comment-view-model',
    leaveAlone: 'ytd-watch-metadata, ytd-masthead, .ytp-chrome-top, .ytp-chrome-bottom, tp-yt-paper-tooltip',
  },
  'reddit.com': {
    card: 'shreddit-post, [data-testid="search-post-unit"], [data-testid="search-post-with-content-preview"], '
      + '.thing.link, .search-result',
    topic: 'shreddit-post[view-context="CommentsPage"], .comments-page .thing.link a.title',
    replies: 'shreddit-comment > [slot="comment"], .comment > .entry .usertext-body',
    leaveAlone: 'shreddit-post[view-context="CommentsPage"], .comments-page .thing.link, '
      + 'shreddit-title, shreddit-subreddit-header, reddit-header-large',
  },
  'x.com': {
    card: 'article[data-testid="tweet"], [data-testid="trend"]',
    topic: '',
    replies: '',
    leaveAlone: '',
  },
  'steamcommunity.com': {
    card: '.apphub_Card, .forum_topic, .workshopItem',
    topic: '.forum_op .topic, .workshopItemTitle',
    replies: '.commentthread_comment_text',
    leaveAlone: '.apphub_HeaderTop, .breadcrumbs, .forum_op',
  },
};
SITE_RULES['twitter.com'] = SITE_RULES['x.com'];

function rulesFor(hostname) {
  const site = Object.keys(SITE_RULES).find((host) => hostname === host || hostname.endsWith(`.${host}`));
  return site ? SITE_RULES[site] : GENERAL_RULES;
}
