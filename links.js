/* Mystery Dots store links: the one place to change them.
   PT = App Store Connect provider token (App Analytics > campaign link generator). With PT set, every ?c=<source>
   is counted per source in App Store Connect. PLAY_LIVE = true once the game is public on Google Play.
   This script stores nothing and sends nothing anywhere. */
var MD={APP_ID:"6842303842",PT:"",PLAY_ID:"com.neonstrikegames.mysterydots",PLAY_LIVE:false};
MD.os=function(){var u=navigator.userAgent||"";if(/iPhone|iPad|iPod/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1))return"ios";if(/Android/i.test(u))return"android";return"desktop"};
MD.src=function(d){var m=/[?&]c=([A-Za-z0-9_\-]{1,40})/.exec(location.search);return m?m[1]:d};
MD.ios=function(ct){var q="mt=8";if(MD.PT)q+="&pt="+MD.PT;if(ct)q+="&ct="+encodeURIComponent(ct);return"https://apps.apple.com/app/id"+MD.APP_ID+"?"+q};
MD.play=function(ct){return"https://play.google.com/store/apps/details?id="+MD.PLAY_ID+(ct?"&referrer="+encodeURIComponent("utm_source="+ct+"&utm_medium=web"):"")};
MD.zh=function(){var m=/[?&]lang=(zh|en)/.exec(location.search);if(m)return m[1]=="zh";var l=(navigator.languages&&navigator.languages[0])||navigator.language||"";return/^zh-(TW|HK|MO)|Hant/i.test(l)};
/* Fills a page: [data-zh] text, [data-zhsrc] images, #ios / #play buttons, .only-<os> blocks. */
MD.page=function(def){var zh=MD.zh(),os=MD.os(),ct=MD.src(def);document.documentElement.lang=zh?"zh-Hant":"en";
 if(zh){document.querySelectorAll("[data-zh]").forEach(function(e){e.textContent=e.getAttribute("data-zh")});document.querySelectorAll("[data-zhsrc]").forEach(function(e){e.src=e.getAttribute("data-zhsrc")});var t=document.querySelector("meta[name=zh-title]");if(t)document.title=t.content}
 var a=document.getElementById("ios");if(a)a.href=MD.ios(ct);var p=document.getElementById("play");
 if(p){if(MD.PLAY_LIVE){p.href=MD.play(ct)}else{p.removeAttribute("href");p.className+=" soon";p.textContent=zh?"Google Play 即將推出":"Coming soon to Google Play"}}
 document.body.className+=" os-"+os+(MD.PLAY_LIVE?" play-live":"")};
