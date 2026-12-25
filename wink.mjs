#!/usr/bin/env node
/*!
 * wink-cli - MIT License - Copyright (c) 2026 wink-cli contributors
 * Bundles wink-ai v1.5.4 - MIT License - Copyright (c) 2026 Nixel
 * https://github.com/ValdazGT/wink-ai (npm: wink-ai)
 * Full third-party notice: THIRD-PARTY-NOTICES.md
 */

// src/cli.js
import fs10 from "node:fs";
import path7 from "node:path";
import { pathToFileURL } from "node:url";

// vendor/wink-ai/dist/esm/sig.js
import crypto from "node:crypto";

// vendor/wink-ai/dist/esm/secrets.js
var SECRETS = {
  "10000": "secret.reseved.com",
  "10001": "bdaefd747c7d594f",
  "10003": "H23$22#Yu_eyr*67",
  "10004": "secret.mei.com",
  "6125604589678058497": "secret.magic.com",
  "6130246733491559425": "Xqi8Tw5VOGCvEECS",
  "6158562386530950145": "EDGO+8Tw4uQh2vEE",
  "6183167018259251201": "Jqq4bGasEECSlUA4",
  "6184556591283503105": "xBKpNc9UnAsOczDY",
  "6184556612435378177": "F9+mH@VB31Gt4KNw",
  "6184556633574670337": "qsF=+BcElEWFulmW",
  "6184556654793654273": "iyC8GObqVIT3U!X_",
  "6184556675920363521": "Zcms3y@h5cKIh7rI",
  "6184556697063849985": "n9X!il7ZnuyPJGWW",
  "6184556718198947841": "aiU2Y783f2mcUL2g",
  "6184556739355017217": "qA#QH=M+Ns&q+Z&J",
  "6184556760494309377": "aTq3qEh_1ILmsPIt",
  "6184556781637795841": "@RZ&rrU#lKtj2_8@",
  "6184556802768699393": "gWq4aEd6ZwxYTVI6",
  "6184556823912185857": "FgLnOH@EClp+8VMs",
  "6184556845089226753": "MadaAgZqdadQTcTc",
  "6184556866228518913": "5T6d3kMc5mE_6meD",
  "6184556887363616769": "YT1tEj8dtKRnps8y",
  "6184556908494520321": "UjsoUEfk4rf1ZYhN",
  "6184556929629618177": "Qq9C3#XCmFRkdce7",
  "6184556950773104641": "ULt!#SHTeMpmdAWT",
  "6184556971929174017": "xL!+h!+fDCzGTzwN",
  "6184556993089437697": "&4T&5&GGY3ND566W",
  "6184557014207758337": "Rw&AQKSzKXZsA!if",
  "6184557035351244801": "dj7A9=#fy#nZvD7l",
  "6184557056498925569": "xX2mBC_L+N#EJyK2",
  "6184557077625634817": "wJF1+FBxw+z!LWj1",
  "6184557098769121281": "XF1wM7LP#7@xnPO!",
  "6184557119887441921": "&=HUzK1ZYmfMX+Sf",
  "6184557141022539777": "HYfzrZp5@n4j&_Ka",
  "6184557162157637633": "spORPlxHk_Uq1ml=",
  "6184557183317901313": "nxr84F4M_!!rmEge",
  "6184557204469776385": "A+N#F74LdSCE4qNv",
  "6362942797242326017": "_YMVcx*bCkMzT*UN",
  "6362951624180259841": "QubYkUj-sYVTaFK(",
  "6363281321426574337": "xjd5(FhA9zCOkMji",
  "6363614830784044033": "gHVo5(s=gzm9Ckrp",
  "6363615398847994881": "y-WFmpIy*8yo14-9",
  "6363624496687635457": "mRlTlZw4OFrPIp#z",
  "6363624750375918593": "8iycmSdM-hGrDK$c",
  "6363625855969287169": "27Zi!TAUxdN=Dal3",
  "6363625950546648065": "f10M$(XQY5n^^yiU",
  "6363626110869724161": "(Fz8zNb-k1m#H^Or",
  "6363626304780786689": "l^sELXJSXe3VdJIE",
  "6363631750203726849": "i4d)RkK335zt^6w!",
  "6363632769050500097": "=H+3y4w^siN4$UPL",
  "6363632947174202369": "P#etg1SVuI_!oWNO",
  "6363633070973279233": "sT^Ateid--)1n53t",
  "6363633170768354305": "z=*KG^ViwzM6d0r*",
  "6363634439364959233": "Pu)EyL22$xXQb5D6",
  "6363635082787970049": "jT0hi#(sQH6yZHrn",
  "6363636477234666497": "0HDQ1Lnlu#jKa+5w",
  "6363636754583018497": "I^!Y4ga961NzboJM",
  "6363636788221336577": "I$VHgr0Yxt8abws)",
  "6363673573810920449": "-qiizJP#^NBO99Sv",
  "6363696361393249281": "RdqzcK2+*+Aeia7i",
  "6363696446105607169": "W+!kaDEq8BN*plzq",
  "6363696768664361985": "BPwEFXkS0lVl=E1B",
  "6363697181421624321": "oCwjlsf7SXvgkPqq",
  "6363697215700992117": "+9OV4yj0)fM04L1y",
  "6363697308597115905": "(5SwZh-#RpzV_*fS",
  "6363698063436939264": "Bemt*7$GkWES$NFi",
  "6363719663616000115": "1hs13LrMHt8tObAi",
  "6363893334460596224": "--#6ZktLw!4t7ma9",
  "6363893334678700032": "EIC#s+14X0_wcp7p",
  "6363893334716448768": "(UNm6*M9heI*E-qW",
  "6363893335161044992": "Emgp*Euwy+$f8#bT",
  "6363893335257513984": "OpCbWDVVvzoui95M",
  "6363893335676944384": "bAElpVDmhGsO$b*K",
  "6363893335987322880": "a9Q)u!CLjy*t=#IR",
  "6363893336071208960": "5JVL7IgIexNZeTr^",
  "6363893336113152000": "sRZatP-)bTTl^)8g",
  "6363893336192843776": "j_Uyk^fCi2M=l(rH",
  "6363893336230592512": "#zpAPqLePV_x3NX2",
  "6363893336389976064": "+l*Y9BPNhLlw4V!A",
  "6363893336431919104": "1^#QEAkAD1$Hup$i",
  "6363893339527315456": "Bhi-DF^^e*ucgA5E",
  "6363893339699281920": "2-n(rXHJJ55LUFr+",
  "6363893339737030656": "Os-W=1XWzAl!^6yG",
  "6363893339787362304": "_tW^*!5AabfCiN96",
  "6363893340039020544": "NpdDiRa6yTA!MN#6",
  "6363893340080963584": "l_WEQsLT##132Qj-",
  "6363893340357787648": "BLEa9K$jg_E#GogQ",
  "6363893311003183725": ")MV2EH6oX)8d,M)[",
  "6363893315176894981": "Ky{lnS1eqxwYL_}m",
  "6363893318123140331": "2SNu[)R&),@u5:pG",
  "6363893318263265086": "ET[bm[o_ZhT(yk*4",
  "6363893326072836916": "ohOoSF[x(ARx(8J_",
  "6363893327593270558": "1C7R5Ek?v#BDPvQg",
  "6363893331975814614": ",_1tTOa.&sw&wz*c",
  "6363893338113685680": "RxeSGNtasp{.CU7U",
  "6363893339437622653": "@O@BkQpVrkyu53{5",
  "6363893340177118074": "YHWiJjl}RY!q7!Bs",
  "6363893346422089118": "&O)WSjs,OS]71Ze*",
  "6363893352369626776": "P,,eG}Q5z*1CW.;q",
  "6363893352738529983": "1_f9k#/_6byS7n(1",
  "6363893360026489497": "B:q/U}SKQuZ[O)EW",
  "6363893364200306032": "t:)F}zmNFZf(ZiOM",
  "6363893367191401406": "0[nEa@?Bbz#YKy\\'V",
  "6363893383200833622": "!w:;l?_!mJ[k(qz4",
  "6363893384842099741": ".asRKZ&O.:FQn8TW",
  "6363893396408922164": "L(T-MltnsRDn0L5B",
  "6363893398743280789": "*4:_j.SIfdSO74@:"
};
var SIG_VERSION = "1.2";
function secretFor(clientId) {
  return Object.prototype.hasOwnProperty.call(SECRETS, String(clientId)) ? SECRETS[String(clientId)] : "";
}

// vendor/wink-ai/dist/esm/sig.js
function md5NibbleSwapHex(buf) {
  const d = crypto.createHash("md5").update(buf).digest();
  let out = "";
  for (const b of d) {
    out += (b & 15).toString(16) + (b >> 4).toString(16);
  }
  return out;
}
function pathOf(urlPath) {
  let p = urlPath || "";
  if (p.startsWith("/v")) {
    const i = p.indexOf("/", 2);
    p = i !== -1 ? p.slice(i + 1) : p;
  } else if (p.startsWith("/")) {
    p = p.slice(1);
  }
  return p;
}
function sign(path8, values, clientId, tsMs) {
  const ts = tsMs == null ? Date.now() : tsMs;
  const parts = [Buffer.from(path8, "utf8")];
  for (const v of values.map(String).slice().sort()) {
    parts.push(Buffer.from(v, "utf8"));
  }
  parts.push(Buffer.from(secretFor(clientId), "utf8"));
  parts.push(Buffer.from(String(ts), "ascii"));
  const sig = md5NibbleSwapHex(Buffer.concat(parts));
  return { sig, sigTime: String(ts), sigVersion: SIG_VERSION };
}
function signedParams(urlPath, params, clientId, opts = {}) {
  const values = params.map(([, v]) => String(v));
  if (opts.token) values.unshift(opts.token);
  const { sig, sigTime, sigVersion } = sign(pathOf(urlPath), values, clientId, opts.tsMs);
  return params.concat([["sig", sig], ["sigTime", sigTime], ["sigVersion", sigVersion]]);
}

// vendor/wink-ai/dist/esm/api.js
var DEFAULT_BASE = "https://vesdk.meitu.com";
var SIGN_ID = "6363893335161044992";
var WEB_CLIENT_ID = "1189857476";
var UA = "okhttp/4.12.0";
function randomGid() {
  return String(Math.floor(1e9 + Math.random() * 9e9));
}
var COMMON = [
  ["version", "3.22.5"],
  ["vesdk_version", "7.11.4"],
  ["client_language", "zh_CN"],
  ["client_os", "14"],
  ["client_model", "Pixel 6"],
  ["client_network", "wifi"],
  ["client_channel_id", "official"],
  ["invoke_from", "1"]
];
var VesdkClient = class {
  constructor(opts = {}) {
    this.base = opts.base || DEFAULT_BASE;
    this.clientId = opts.clientId || WEB_CLIENT_ID;
    this.signId = opts.signId || SIGN_ID;
    this.token = opts.token || null;
    this.gid = opts.gid ? String(opts.gid) : randomGid();
    this.timeout = opts.timeout || 3e4;
  }
  setGid(gid) {
    this.gid = String(gid);
    return this;
  }
  // A Map dedupes keys so a caller param can override a default; the server's
  // signature check breaks on duplicate query parameters.
  _common(extra) {
    const m = /* @__PURE__ */ new Map();
    m.set("client_id", this.clientId);
    for (const [k, v] of COMMON) m.set(k, v);
    if (this.gid) m.set("gid", this.gid);
    m.set("client_timestamp", String(Date.now()));
    for (const [k, v] of extra || []) m.set(k, v);
    return [...m.entries()];
  }
  async _request(method, path8, params) {
    const signed = signedParams(
      "/" + path8.replace(/^\//, ""),
      params,
      this.signId,
      this.token ? { token: this.token } : {}
    );
    const qs = new URLSearchParams(signed).toString();
    const headers = {
      "User-Agent": UA,
      "MT-User-Agent": `mtxx-3.22.5-Pixel 6-android-14 VESDK/7.11.4 ${UA}`,
      "Accept": "application/json"
    };
    if (this.token) headers["Access-Token"] = this.token;
    let url = `${this.base}/${path8.replace(/^\//, "")}`;
    let init = { method, headers };
    if (method === "GET") {
      url += "?" + qs;
    } else {
      headers["Content-Type"] = "application/x-www-form-urlencoded";
      init.body = qs;
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), this.timeout);
    init.signal = ctrl.signal;
    try {
      const res = await fetch(url, init);
      const text = await res.text();
      return { status: res.status, body: text };
    } finally {
      clearTimeout(timer);
    }
  }
  get(path8, params) {
    return this._request("GET", path8, this._common(params));
  }
  post(path8, params) {
    return this._request("POST", path8, this._common(params));
  }
  // Endpoints used here; see docs/05-api-reference.md for the Retrofit declarations.
  qualityInit() {
    return this.get("/meitu_ai/quality_init", []);
  }
  funcList() {
    return this.get("/subscribe/func_list", []);
  }
  onlineSwitch() {
    return this.get("/common/online_switch", []);
  }
  cloudPopupText(aiType) {
    return this.get("/meitu_ai/cloud_popup_text", [["ai_type", String(aiType)]]);
  }
  funcLimitBatchQuery(funcTypes, abCodes = "[]") {
    return this.post("/subscribe/func_limit_batch_query", [["func_types", funcTypes], ["client_ab_codes", abCodes]]);
  }
  query(msgId, invokeFrom = 1) {
    return this.get("/meitu_ai/query", [["msg_id", msgId], ["invoke_from", String(invokeFrom)]]);
  }
  // Poll many tasks at once; `msgIds` is comma separated.
  queryBatch(msgIds) {
    return this.post("/meitu_ai/query_batch", [["msg_ids", [].concat(msgIds).join(",")]]);
  }
  // Cloud task history/queue. `taskType` is the RequestCloudTaskListType value.
  taskList({ taskType = 0, taskTypes = "", cursor = "", withTaskGroup, switchValue } = {}) {
    const p = [["task_type", String(taskType)], ["task_types", taskTypes], ["cursor", cursor]];
    if (withTaskGroup != null) p.push(["with_task_group", String(withTaskGroup)]);
    if (switchValue != null) p.push(["extra_task_list_types_switch", String(switchValue)]);
    return this.get("/meitu_ai/task_list", p);
  }
  // Field semantics: docs/06-delivery.md.
  delivery(fields) {
    return this.post("/meitu_ai/delivery", Object.entries(fields).filter(([, v]) => v != null));
  }
};

// vendor/wink-ai/dist/esm/features.js
var FEATURES = {
  "quality-hd": {
    type: "2",
    media: "photo",
    title: "Quality HD",
    module: "\u753B\u8D28\u4FEE\u590D / \u9AD8\u6E05",
    note: "2x photo upscale; 1024x1536 becomes 2048x3072",
    aliases: ["hd-photo", "photo-hd", "upscale"]
  },
  "super-res": {
    type: "6",
    media: "photo",
    title: "Super resolution (photo)",
    module: "\u5206\u8FA8\u7387\u4FEE\u590D / AI \u8D85\u6E05",
    params: { sr_mode: "1" },
    gears: { "1080p": "1", "2k": "2", "4k": "3", "8k": "4" },
    note: "sr_mode picks the output size: 1080p, 2K, 4K or 8K long edge",
    aliases: ["super", "sr", "upscale-sr"]
  },
  "portrait-enhance": {
    type: "24",
    media: "photo",
    title: "Portrait enhance",
    module: "\u753B\u8D28\u4FEE\u590D / \u4EBA\u50CF\u589E\u5F3A",
    note: "photo route; 720x720 -> 2880x2880 JPEG in test",
    aliases: ["portrait"]
  },
  "color-enhance": {
    type: "15",
    media: "photo",
    title: "Color boost",
    module: "\u8272\u5F69\u589E\u5F3A",
    note: "returns JPEG (mtimageenhancev2_async); type 11 is a video route",
    aliases: ["color-boost", "vivid"]
  },
  "color-unify": {
    type: "211",
    media: "photo",
    title: "Color unify",
    module: "\u8272\u8C03\u7EDF\u4E00",
    note: "needs a reference/base image (type 211 answers \u8BF7\u4E0A\u4F20\u57FA\u51C6\u56FE without one)",
    aliases: ["white-balance", "tone-unify"]
  },
  "night-enhance": {
    type: "20",
    media: "photo",
    title: "Night enhance (medium)",
    module: "\u591C\u666F\u63D0\u5347 / \u4E2D\u6863",
    note: "returns JPEG (mtlowlightimage_async); type 14 is video color enhance",
    aliases: ["night"]
  },
  denoise: {
    type: "10",
    media: "photo",
    title: "Denoise (low)",
    module: "\u566A\u70B9\u6D88\u9664 / \u4F4E\u6863",
    note: "returns JPEG (mtimagedenoise_async); type 8 is a video route",
    aliases: ["noise"]
  },
  "denoise-video": {
    type: "9",
    media: "video",
    title: "Denoise (video)",
    module: "\u566A\u70B9\u6D88\u9664 / \u4F4E\u6863",
    note: "returns MP4 (videodenoise_async)",
    aliases: ["noise-video", "video-denoise"]
  },
  "text-erase": {
    type: "99",
    media: "photo",
    title: "AI text eraser",
    module: "AI\u6D88\u9664 / \u6587\u5B57",
    note: "auto-removes text overlays from photos (verified removes CC overlay)",
    aliases: ["remove-text", "text-eraser", "subtitle-erase", "erase-text"]
  },
  "watermark-erase": {
    type: "95",
    media: "photo",
    title: "AI watermark eraser",
    module: "AI\u6D88\u9664 / \u6C34\u5370",
    note: "auto-removes watermarks from photos (verified removes CC overlay)",
    aliases: ["remove-watermark", "watermark-eraser"]
  },
  "watermark-erase-video": {
    type: "94",
    media: "video",
    title: "AI watermark eraser (video)",
    module: "AI\u6D88\u9664 / \u6C34\u5370",
    note: "AI_ELIMINATE watermark video route; type 5 is super-res video",
    aliases: ["remove-watermark-video", "watermark-eraser-video", "watermark-video"]
  },
  "concert-restore": {
    type: "128",
    media: "photo",
    title: "Concert restore",
    module: "\u753B\u8D28\u4FEE\u590D / \u6F14\u5531\u4F1A\u4FEE\u590D",
    note: "Quality Enhancer Scenario - Concert; 720x720 -> 2048x2048 JPEG",
    aliases: ["concert"]
  },
  "game-repair": {
    type: "91",
    media: "photo",
    title: "Game repair",
    module: "\u753B\u8D28\u4FEE\u590D / \u6E38\u620F\u4FEE\u590D",
    note: "Quality Enhancer Scenario - Game; 720x720 -> 2160x2160 JPEG",
    aliases: ["game", "game-photo"]
  },
  "anime-repair": {
    type: "111",
    media: "photo",
    title: "Anime repair",
    module: "\u753B\u8D28\u4FEE\u590D / \u52A8\u6F2B\u4FEE\u590D(\u56FE\u7247)",
    note: "Quality Enhancer Scenario - Animation; returns PNG (2880x2880 in test)",
    aliases: ["anime", "animation", "anime-photo"]
  },
  "product-repair": {
    type: "72",
    media: "photo",
    title: "Product photo repair",
    module: "\u753B\u8D28\u4FEE\u590D / \u5546\u54C1\u56FE\u4FEE\u590D",
    note: "Quality Enhancer Scenario - Product; 720x720 -> 2560x2560 JPEG",
    aliases: ["product", "product-photo"]
  },
  "text-chart-repair": {
    type: "73",
    media: "photo",
    title: "Text and chart repair",
    module: "\u753B\u8D28\u4FEE\u590D / \u56FE\u8868\u6587\u5B57\u4FEE\u590D",
    note: "Quality Enhancer Scenario - Text; 720x720 -> 2880x2880 JPEG",
    aliases: ["chart-text", "text-repair", "text-chart"]
  },
  "face-hd": {
    type: "137",
    media: "photo",
    title: "Face HD",
    module: "AI\u7F8E\u5BB9 / \u9762\u90E8\u8D85\u6E05",
    note: "returns JPEG; type 90 is a video route (MP4)",
    aliases: ["face-super-res"]
  },
  "head-wrap": {
    type: "91",
    media: "photo",
    title: "Head wrap",
    module: "\u7CBE\u81F4\u4E94\u5B98 / \u5934\u5305\u8138"
  },
  "cinematic-photo": {
    type: "126",
    media: "photo",
    title: "Cinematic restore (photo)",
    module: "\u753B\u8D28\u4FEE\u590D / \u5F71\u89C6\u7EA7-\u56FE\u7247"
  },
  "high-blur-restore": {
    type: "125",
    media: "photo",
    title: "High blur repair (photo)",
    module: "\u753B\u8D28\u4FEE\u590D / \u9AD8\u7CCA\u4FEE\u590D(\u56FE\u7247)",
    note: "restores very blurry photos; ~2.8x output (720 -> 2048)",
    aliases: ["blur-photo", "photo-blur", "high-blur"]
  },
  "de-gray": {
    type: "124",
    media: "photo",
    title: "De-gray color adjust",
    module: "\u8C03\u8272 / \u53BB\u7070",
    note: "2x photo upscale"
  },
  "ai-uhd": {
    type: "55",
    media: "photo",
    title: "AI UHD (photo)",
    module: "\u753B\u8D28\u4FEE\u590D / AI\u8D85\u6E05-\u56FE\u7247",
    params: { classical: "1" },
    note: "2x upscale; the app calls this Quality Enhancer - AI UHD",
    aliases: ["uhd-ai", "uhd-photo"]
  },
  "ai-uhd-video": {
    type: "54",
    media: "video",
    title: "AI UHD (video)",
    module: "\u753B\u8D28\u4FEE\u590D / AI\u8D85\u6E05-\u89C6\u9891",
    params: { classical: "1" },
    note: "~3x upscale; guest imports are capped at 2 s by the server",
    aliases: ["uhd-video", "video-uhd"]
  },
  "anime-repair-video": {
    type: "112",
    media: "video",
    title: "Anime repair (video)",
    module: "\u753B\u8D28\u4FEE\u590D / \u52A8\u6F2B\u4FEE\u590D(\u89C6\u9891)",
    note: "Quality Enhancer Scenario - Animation; 480x480 -> 2160x2160 MP4",
    aliases: ["anime-video", "animation-video"]
  },
  "concert-restore-video": {
    type: "129",
    media: "video",
    title: "Concert restore (video)",
    module: "\u753B\u8D28\u4FEE\u590D / \u6F14\u5531\u4F1A\u4FEE\u590D(\u89C6\u9891)",
    note: "Quality Enhancer Scenario - Concert; 480x480 -> 1440x1440 MP4",
    aliases: ["concert-video"]
  },
  "product-repair-video": {
    type: "154",
    media: "video",
    title: "Product video repair",
    module: "\u5546\u8BE6\u89C6\u9891\u4FEE\u590D / \u5546\u54C1\u89C6\u9891\u4FEE\u590D",
    note: "Quality Enhancer Scenario - Product; 480x480 -> 2160x2160 MP4",
    aliases: ["product-video"]
  },
  "old-photo-restore": {
    type: "174",
    media: "photo",
    title: "Old photo restore",
    module: "\u8001\u7167\u7247 / \u8001\u7167\u7247\u4FEE\u590D",
    aliases: ["old-photo", "restore-old", "old-photo-repair", "de-scratch"]
  },
  "night-enhance-video": {
    type: "19",
    media: "video",
    title: "Night enhance (high)",
    module: "\u591C\u666F\u63D0\u5347 / \u9AD8\u6863",
    note: "returns MP4 (videodenoise_async low-light route)",
    aliases: ["night-video"]
  },
  "super-res-video": {
    type: "5",
    media: "video",
    title: "Super resolution 1080P (video)",
    module: "\u5206\u8FA8\u7387\u4FEE\u590D / 1080P",
    params: { sr_mode: "1" },
    gears: { "1080p": "1" },
    note: "returns MP4 (mtvsrv2_async); 480x480 -> 1080x1080 in test",
    aliases: ["super-video"]
  },
  "frame-interpolation": {
    type: "4",
    media: "video",
    title: "Frame interpolation",
    module: "\u89C6\u9891\u8865\u5E27",
    note: "returns MP4 (slomo_async); 30 fps 45 frames -> 60 fps 89 frames",
    aliases: ["frames", "interpolate"]
  },
  "color-enhance-video": {
    type: "14",
    media: "video",
    title: "Color boost (video)",
    module: "\u8272\u5F69\u589E\u5F3A",
    note: "returns MP4; type 9 is video denoise",
    aliases: ["color-boost-video"]
  },
  "expand-video": {
    type: "36",
    media: "video",
    title: "AI expand (video)",
    module: "AI\u6269\u89C6\u9891",
    aliases: ["outpaint-video", "ai-expand"]
  },
  cutout: {
    type: "44",
    media: "video",
    title: "Video cutout",
    module: "\u89C6\u9891\u62A0\u50CF / \u81EA\u52A8\u62A0\u50CF",
    aliases: ["matting", "bg-remove"]
  }
};
var ALIASES = {};
for (const [key, f] of Object.entries(FEATURES)) {
  for (const a of f.aliases || []) {
    if (ALIASES[a] && ALIASES[a] !== key) {
      throw new Error(`alias "${a}" maps to both ${ALIASES[a]} and ${key}`);
    }
    ALIASES[a] = key;
  }
}
function resolveFeature(name, opts = {}) {
  const key = ALIASES[name] || name;
  const f = FEATURES[key];
  if (!f) throw new Error(`unknown feature "${name}" (known: ${Object.keys(FEATURES).join(", ")})`);
  const params = Object.assign({}, f.params || {});
  if (opts.gear) {
    if (!f.gears) throw new Error(`feature "${key}" has no gears (${opts.gear})`);
    const v = f.gears[opts.gear];
    if (v == null) throw new Error(`unknown gear "${opts.gear}" for "${key}" (${Object.keys(f.gears).join(" | ")})`);
    params.sr_mode = v;
  }
  Object.assign(params, opts.params || {});
  return {
    key,
    type: String(f.type),
    video: f.media === "video",
    media: f.media,
    title: f.title,
    params
  };
}
function applyFeature(opts = {}) {
  if (!opts.feature) return opts;
  const f = resolveFeature(opts.feature, { gear: opts.gear, params: opts.params });
  return Object.assign({}, opts, {
    scenario: "plain",
    type: String(f.type),
    video: f.media === "video",
    params: f.params
  });
}
function featureList() {
  return Object.keys(FEATURES).map((key) => ({ key, ...FEATURES[key] }));
}

// vendor/wink-ai/dist/esm/delivery.js
var OPERATION_TYPE = {
  quality: 1,
  super: 2,
  denoise: 3,
  color: 4,
  night: 5,
  frames: 6,
  shake: 7
};
var LEVEL_POLLING = /* @__PURE__ */ new Map([
  ["quality:1:1", 1],
  ["quality:1:2", 11],
  ["quality:1:3", 13],
  ["quality:1:4", 54],
  ["quality:0:1", 2],
  ["quality:0:2", 12],
  ["quality:0:3", 24],
  ["quality:0:4", 55],
  ["super:1:1", 5],
  ["super:1:2", 5],
  ["super:1:3", 5],
  ["super:0:1", 6],
  ["super:0:2", 6],
  ["super:0:3", 6],
  ["denoise:1:1", 9],
  ["denoise:1:2", 9],
  ["denoise:1:3", 9],
  ["denoise:0:1", 10],
  ["denoise:0:2", 10],
  ["denoise:0:3", 10],
  ["color:1:1", 14],
  ["color:0:1", 15],
  ["night:1:1", 19],
  ["night:1:2", 19],
  ["night:0:1", 20],
  ["night:0:2", 20],
  ["frames:1:1", 4],
  ["shake:1:1", null],
  ["shake:1:2", null],
  ["shake:1:3", null]
]);
function aiRepairParam(kind, level, video, openDegree) {
  const p = {};
  if (kind === "quality" && video && level === 3) {
    if (openDegree != null) p.open_degree = openDegree;
  } else if (kind === "quality" && !video && [1, 2, 3].includes(level)) {
    p.return_ext = 1;
  } else if (kind === "super") {
    p.sr_mode = level === 1 ? 1 : level === 2 ? 2 : 3;
  } else if (kind === "denoise") {
    p.denoise_level = { 1: "low", 2: "median", 3: "high" }[level];
  } else if (kind === "night") {
    p.denoise_level = { 1: "low", 2: "median" }[level];
  }
  return p;
}
function buildOperations(ops, { video = true, openDegree = null, aiRepair = true } = {}) {
  const operationList = [];
  const params = {};
  for (const [kind, level] of ops) {
    operationList.push({ type: OPERATION_TYPE[kind], level });
    const key = LEVEL_POLLING.get(`${kind}:${video ? 1 : 0}:${level}`);
    if (key != null) params[String(key)] = aiRepairParam(kind, level, video, openDegree);
  }
  const out = { ext_params: JSON.stringify({ operationList }) };
  if (aiRepair) out.quality_ai_params = JSON.stringify(params);
  return out;
}
function buildDelivery(scenario, sourceUrl, opts = {}) {
  if (opts.feature) {
    opts = applyFeature(opts);
    scenario = opts.scenario;
  }
  if (scenario === "ai_repair") {
    const video = opts.video !== false;
    const operations = opts.operations || [["quality", opts.level || 1]];
    const { quality_ai_params, ext_params } = buildOperations(
      operations,
      { video, openDegree: opts.openDegree }
    );
    const uhd = operations.some(([kind, level]) => kind === "quality" && Number(level) === 4);
    if (uhd) {
      return {
        type: opts.type || (video ? "54" : "55"),
        source_url: sourceUrl,
        media_info: opts.mediaInfo || "{}",
        j420_trans: opts.j420Trans == null ? "0" : String(opts.j420Trans),
        classical: "1"
      };
    }
    return {
      type: opts.type || (video ? "22" : "23"),
      source_url: sourceUrl,
      media_info: opts.mediaInfo || "{}",
      quality_ai_params,
      ext_params,
      j420_trans: opts.j420Trans == null ? "0" : String(opts.j420Trans)
    };
  }
  if (scenario === "pro") {
    const { ext_params } = buildOperations([["quality", opts.level || 1]], { video: true, aiRepair: false });
    return {
      type: opts.type || "124",
      source_url: sourceUrl,
      media_info: opts.mediaInfo || "{}",
      ext_params,
      j420_trans: opts.j420Trans == null ? "0" : String(opts.j420Trans)
    };
  }
  if (scenario === "plain") {
    if (!opts.type) throw new Error('scenario "plain" needs opts.type (the polling type)');
    const fields = {
      type: String(opts.type),
      source_url: sourceUrl,
      media_info: opts.mediaInfo || "{}",
      j420_trans: opts.j420Trans == null ? "0" : String(opts.j420Trans)
    };
    for (const [k, v] of Object.entries(opts.params || {})) if (v != null) fields[k] = String(v);
    return fields;
  }
  return {
    type: opts.type || "1",
    source_url: sourceUrl,
    media_info: opts.mediaInfo || "{}",
    open_degree: String(opts.openDegree == null ? 0 : opts.openDegree),
    j420_trans: "0"
  };
}

// vendor/wink-ai/dist/esm/upload.js
import crypto2 from "node:crypto";
import fs from "node:fs";
var STRATEGY_HOSTS = [
  "https://strategy.app.meitudata.com/",
  "https://strategy-secondary.app.meituyun.com/"
];
var UPLOAD_SIGN_ID = "6184556760494309377";
var MODULE = "vesdk";
var VIDEO_TYPE = "vesdk-wink-video";
var PHOTO_TYPE = "vesdk-wink-photo";
var VIDEO_EXT = /^.*\.(mp4|mov|m4v|webm|mkv|avi|flv|3gp|3g2|ts|mts|m2ts|wmv|gif)$/i;
var PHOTO_EXT = /^.*\.(jpg|jpeg|png|webp|bmp|heic|heif|tif|tiff|avif)$/i;
function isPhotoFile(file) {
  return !!file && PHOTO_EXT.test(String(file));
}
function isVideoFile(file) {
  return !!file && VIDEO_EXT.test(String(file));
}
function defaultUploadType(file, video) {
  if (video === false) return PHOTO_TYPE;
  if (video === true && !isPhotoFile(file)) return VIDEO_TYPE;
  if (isPhotoFile(file)) return PHOTO_TYPE;
  if (isVideoFile(file)) return VIDEO_TYPE;
  return VIDEO_TYPE;
}
function defaultSuffix(file, type) {
  const m = file && String(file).match(/\.([A-Za-z0-9]+)$/);
  if (m) return m[1].toLowerCase();
  return type === PHOTO_TYPE ? "jpg" : "mp4";
}
function guessMime(file) {
  return /^.*\.(jpg|jpeg)$/i.test(String(file)) ? "image/jpeg" : /^.*\.png$/i.test(String(file)) ? "image/png" : /^.*\.webp$/i.test(String(file)) ? "image/webp" : /^.*\.(mov)$/i.test(String(file)) ? "video/quicktime" : /^.*\.(webm)$/i.test(String(file)) ? "video/webm" : /^.*\.(mp4|m4v)$/i.test(String(file)) ? "video/mp4" : "application/octet-stream";
}
function multipart(fields, fileField, filename, mime, data) {
  const boundary = "----wink" + crypto2.randomBytes(12).toString("hex");
  const parts = [];
  for (const [k, v] of Object.entries(fields)) {
    parts.push(Buffer.from(
      `--${boundary}\r
Content-Disposition: form-data; name="${k}"\r
\r
${v}\r
`
    ));
  }
  parts.push(Buffer.from(
    `--${boundary}\r
Content-Disposition: form-data; name="${fileField}"; filename="${filename}"\r
Content-Type: ${mime}\r
\r
`
  ));
  parts.push(Buffer.isBuffer(data) ? data : Buffer.from(data));
  parts.push(Buffer.from(`\r
--${boundary}--\r
`));
  return { body: Buffer.concat(parts), contentType: `multipart/form-data; boundary=${boundary}` };
}
async function requestPolicy(opts = {}) {
  const type = opts.type || VIDEO_TYPE;
  const file = opts.filename;
  const params = [
    ["app", MODULE],
    ["type", type],
    ["count", "1"],
    ["version", "1.2.0.9"],
    ["app_version", opts.appVersion || "3.22.5"],
    ["support_s3_upload", "true"],
    ["suffix", opts.suffix == null ? defaultSuffix(file, type) : opts.suffix],
    ["platform", "android"]
  ];
  const values = params.map(([, v]) => String(v));
  if (opts.accessToken) values.push(opts.accessToken);
  const { sig, sigTime, sigVersion } = sign("upload/policy", values, UPLOAD_SIGN_ID);
  const qs = new URLSearchParams(params.concat([["sig", sig], ["sigTime", sigTime], ["sigVersion", sigVersion]])).toString();
  const hosts = opts.host ? [opts.host] : STRATEGY_HOSTS;
  let lastErr;
  for (const h of hosts) {
    try {
      const res = await fetch(h + "upload/policy?" + qs, { headers: { "User-Agent": "okhttp/4.12.0" } });
      const text = await res.text();
      const json = JSON.parse(text);
      if (Array.isArray(json) && json[0]) return json[0];
      lastErr = new Error("upload/policy: " + text);
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr || new Error("upload/policy failed");
}
async function uploadBuffer(data, opts = {}) {
  const policy = await requestPolicy(opts);
  const order = policy.order || ["qiniu"];
  const results = [];
  if (order.includes("qiniu") && policy.qiniu && opts.useOss !== true) {
    const qi = policy.qiniu;
    const { body, contentType } = multipart(
      { token: qi.token, key: qi.key },
      "file",
      opts.filename || "video.mp4",
      opts.mime || guessMime(opts.filename),
      data
    );
    const res = await fetch((qi.url || "https://up-qagw.meitudata.com") + "/", {
      method: "POST",
      headers: { "Content-Type": contentType, "User-Agent": "okhttp/4.12.0" },
      body
    });
    const text = await res.text();
    let json;
    try {
      json = JSON.parse(text);
    } catch {
      json = { raw: text };
    }
    if (json.url) return { url: json.url, storage: "qiniu", policy, response: json };
    results.push({ storage: "qiniu", status: res.status, response: json });
    throw new Error("qiniu upload failed: " + JSON.stringify(json).slice(0, 300));
  }
  const oss = policy.oss;
  if (oss && oss.credentials) {
    const date = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:]|\.\d{3}/g, "");
    const dateShort = date.slice(0, 8);
    const host = (oss.url || "https://upload.meitudata.com").replace(/^https?:\/\//, "");
    const key = oss.key;
    const contentMd5 = crypto2.createHash("md5").update(data).digest("base64");
    const scope = `${dateShort}/${oss.region}/oss/aliyun_v4_request`;
    const canonicalHeaders = `content-md5:${contentMd5}
host:${host}
x-oss-date:${date}
x-oss-security-token:${oss.credentials.session_token}
`;
    const signedHeaders = "content-md5;host;x-oss-date;x-oss-security-token";
    const canonicalRequest = [
      "PUT",
      "/" + key,
      "",
      canonicalHeaders,
      signedHeaders,
      crypto2.createHash("sha256").update(data).digest("hex")
    ].join("\n");
    const stringToSign = [
      "OSS4-HMAC-SHA256",
      date,
      scope,
      crypto2.createHash("sha256").update(canonicalRequest).digest("hex")
    ].join("\n");
    const hmac = (k, s) => crypto2.createHmac("sha256", k).update(s).digest();
    const signingKey = hmac(hmac(hmac(hmac("aliyun_v4" + oss.credentials.secret_key, dateShort), oss.region), "oss"), "aliyun_v4_request");
    const signature = crypto2.createHmac("sha256", signingKey).update(stringToSign).digest("hex");
    const authorization = `OSS4-HMAC-SHA256 Credential=${oss.credentials.access_key}/${scope}, Signature=${signature}`;
    const res = await fetch(`https://${host}/${key}`, {
      method: "PUT",
      headers: {
        "Content-MD5": contentMd5,
        "x-oss-date": date,
        "x-oss-security-token": oss.credentials.session_token,
        "x-oss-content-sha256": "UNSIGNED-PAYLOAD",
        "Authorization": authorization
      },
      body: data
    });
    const text = await res.text();
    results.push({ storage: "oss", status: res.status, response: text.slice(0, 300) });
    if (res.ok) return { url: oss.access_url || `https://${host}/${key}`, storage: "oss", policy, response: text };
    throw new Error("oss upload failed: HTTP " + res.status + " " + text.slice(0, 300));
  }
  throw new Error("no upload provider available: " + JSON.stringify(order));
}
async function uploadFile(path8, opts = {}) {
  return uploadBuffer(fs.readFileSync(path8), opts);
}

// vendor/wink-ai/dist/esm/hd.js
import fs2 from "node:fs";

// vendor/wink-ai/dist/esm/gid.js
import crypto3 from "node:crypto";
var APP_KEY_HEX = "844506C7C008CF1B";
var RSA_KEY_B64 = "MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCIG21isWaUasAwETI38MyRC6mSW4iibBzBD08Pco3Kz/4f+bP39zLT7NACtVtQ3C1L20g99r2OStlcPrzWs76GnjR6ypsMNh8SxWI4w72IEuyF4yoaQKHYNmiQDApM8IlkPIdEN8NptVLNkKk5XyVj/cP/KCzRy0Ig4qbak5VFgQIDAQAB";
var APP_KEY_TEST_HEX = "9D035E4CECA879DB";
var RSA_KEY_TEST_B64 = "MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCc3UgZUuqsHpZQ4uburoqlemeDmgwowXdaAhBvmn0UhTfA+bwP4HnCuCgx6FOVDHroq0oyKShNX3/aspk+6tUQXQMG4EN0KGI1gG5TZCPTnup7Xt43jnjYDWAu2SpYcrcxmCm/4/PMcPB+9Rj7uc/4DSStHBbEqV4OnWmmEHscXQIDAQAB";
var APP_KEY = Buffer.from(APP_KEY_HEX, "hex");
var APP_KEY_TEST = Buffer.from(APP_KEY_TEST_HEX, "hex");
var RSA_PUB = crypto3.createPublicKey({
  key: Buffer.from(RSA_KEY_B64, "base64"),
  format: "der",
  type: "spki"
});
var RSA_PUB_TEST = crypto3.createPublicKey({
  key: Buffer.from(RSA_KEY_TEST_B64, "base64"),
  format: "der",
  type: "spki"
});
var ET_VERSION = 1;
var SDK_VERSION = "7.12.11";
function randomHex(n) {
  return crypto3.randomBytes(n).toString("hex");
}
function uuid() {
  return crypto3.randomUUID();
}
function frameHeader(ver, appKey, ts, md5, aesKey, rsaBlob) {
  const b = Buffer.alloc(2 + appKey.length + 8 + md5.length + aesKey.length + rsaBlob.length);
  let o = 0;
  b.writeUInt16BE(ver, o);
  o += 2;
  appKey.copy(b, o);
  o += appKey.length;
  b.writeBigUInt64BE(BigInt(ts), o);
  o += 8;
  md5.copy(b, o);
  o += md5.length;
  aesKey.copy(b, o);
  o += aesKey.length;
  rsaBlob.copy(b, o);
  return b;
}
function buildRequest(deviceInfo, opts = {}) {
  const aesKey = Buffer.from(randomHex(16), "hex");
  const aesIv = Buffer.from(randomHex(16), "hex");
  const json = Buffer.from(JSON.stringify(deviceInfo), "utf8");
  const cipher = crypto3.createCipheriv("aes-128-cbc", aesKey, aesIv);
  const aesBody = Buffer.concat([cipher.update(json), cipher.final()]);
  const ts = Date.now();
  const bodyForSign = Buffer.concat([Buffer.alloc(8), aesBody]);
  bodyForSign.writeBigUInt64BE(BigInt(ts), 0);
  const md5 = crypto3.createHash("md5").update(bodyForSign).digest();
  const rsaBlob = crypto3.publicEncrypt(
    { key: opts.test ? RSA_PUB_TEST : RSA_PUB, padding: crypto3.constants.RSA_PKCS1_PADDING },
    aesKey
  );
  const hdr = frameHeader(ET_VERSION, opts.test ? APP_KEY_TEST : APP_KEY, ts, md5, aesIv, rsaBlob);
  const total = 7 + hdr.length + aesBody.length;
  const head = Buffer.alloc(7);
  head.writeUInt8(4, 0);
  head.writeInt32BE(total, 1);
  head.writeInt16BE(hdr.length, 5);
  return { body: Buffer.concat([head, hdr, aesBody]), aesKey, aesIv };
}
function parseResponse(buf, aesKey, aesIv) {
  if (!buf || buf.length < 8) return { state: -1, raw: buf };
  const total = buf.readInt32BE(0);
  const s = buf.readInt16BE(4);
  const state = buf.readInt16BE(6);
  if (state !== 1 && state !== 2) return { state, raw: buf };
  let off = 8;
  const sig = buf.subarray(off, off + (s - 2));
  off += s - 2;
  const body = buf.subarray(off, off + (total - s - 6));
  let json = null;
  try {
    const d = crypto3.createDecipheriv("aes-128-cbc", aesKey, aesIv);
    json = JSON.parse(Buffer.concat([d.update(body), d.final()]).toString("utf8"));
  } catch (e) {
    json = { _decryptError: String(e), _len: body.length };
  }
  return { state, sig: sig.length, raw: buf, json };
}
function deviceRecord({ model = "Pixel 6", gUuid = null, deviceInitTime = "0" } = {}) {
  return {
    imei: "",
    iccid: "",
    android_id: randomHex(8),
    mac_addr: "",
    advertising_id: "",
    g_uuid: gUuid || guuid(),
    vaid: "",
    oaid: "",
    aaid: "",
    model,
    deviceInitTime
  };
}
function guuid() {
  const u = uuid();
  let c = 4294967295;
  for (const ch of Buffer.from(("tatstm01" + u).toLowerCase(), "utf8")) {
    c ^= ch;
    for (let i = 0; i < 8; i++) c = c >>> 1 ^ 3988292384 & -(c & 1);
  }
  return "a0" + ((c ^ 4294967295) >>> 0).toString(16) + "-" + u;
}
function deviceInfoBlock({ model = "Pixel 6", brand = "Google", osVersion = "14", abis = "arm64-v8a" } = {}) {
  return {
    device_model: model,
    brand,
    os_type: "Android",
    os_version: osVersion,
    carrier: "",
    network: "wifi",
    cpu_processor: "",
    cpu_abis: `[${abis}]`
  };
}
function deviceInfoJson(opts = {}) {
  return {
    gid: opts.gid || "",
    sdk_version: SDK_VERSION,
    // The app sends every key with an empty value, not an empty object.
    old_info: opts.oldInfo || emptyRecord(opts.oldModel || ""),
    current_info: deviceRecord(opts),
    device_info: deviceInfoBlock(opts),
    android_update_count: opts.androidUpdateCount == null ? "" : opts.androidUpdateCount
  };
}
function emptyRecord(model = "") {
  return {
    imei: "",
    iccid: "",
    android_id: "",
    mac_addr: "",
    advertising_id: "",
    g_uuid: "",
    vaid: "",
    oaid: "",
    aaid: "",
    model,
    deviceInitTime: ""
  };
}
function refreshGidPayload(opts = {}) {
  const payload = deviceInfoJson(opts);
  payload.p_ver = 1;
  payload.old_token = opts.oldToken || "";
  return payload;
}
var HOSTS = [
  "https://gondar.meitustat.com",
  "https://gm.meiba.com",
  "https://gm.meitubase.com"
];
async function mintGid(opts = {}) {
  for (const r of await refreshGid(opts)) {
    if (r.json && r.json.gid) {
      const info = r.json.tokenInfo || {};
      return { gid: String(r.json.gid), token: info.token || null, expires: info.expires || null };
    }
  }
  return null;
}
async function refreshGid(opts = {}) {
  return post(refreshGidPayload(opts), "/refresh_gid", opts);
}
async function post(json, path8, opts = {}) {
  const { body, aesKey, aesIv } = buildRequest(json, opts);
  const hosts = opts.hosts || HOSTS;
  const results = [];
  for (const h of hosts) {
    const url = h.replace(/\/$/, "") + path8;
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        // k7h.b() builds the POST with this media type
        body
      });
      const buf = Buffer.from(await res.arrayBuffer());
      const parsed = parseResponse(buf, aesKey, aesIv);
      results.push({ url, status: res.status, ...parsed });
      if (parsed.state === 1 || parsed.state === 2) break;
    } catch (e) {
      results.push({ url, error: String(e) });
    }
  }
  return results;
}

// vendor/wink-ai/dist/esm/hd.js
var sleep = (ms) => new Promise((r) => setTimeout(r, ms));
var PENDING = /* @__PURE__ */ new Set([0, 29901]);
var RETRY_DELAYS_MS = [
  1e3,
  1e3,
  1e3,
  1e3,
  1e3,
  1e3,
  1e3,
  1e3,
  1200,
  1500,
  2e3,
  3e3,
  5e3,
  8e3,
  12e3,
  2e4,
  3e4
];
async function deliverWithRetry(client, fields, opts = {}) {
  const max = opts.retries == null ? RETRY_DELAYS_MS.length : opts.retries;
  let last = null;
  let renewed = false;
  let paced = 0;
  for (let attempt = 0; ; attempt++) {
    const d = await client.delivery(fields);
    let dj;
    try {
      dj = JSON.parse(d.body);
    } catch {
      dj = { meta: { code: -1, error: String(d.body).slice(0, 200) } };
    }
    const code = dj.meta && dj.meta.code;
    if (d.status === 200 && code === 0) return dj;
    last = dj.meta || dj;
    const errText = String(last && last.error || "");
    const durationLimit = code === 1999 && /不超过\d+s|只能导入不超过/.test(errText);
    if (code === 1999 && !durationLimit) {
      if (!renewed && opts.renewGid !== false) {
        renewed = true;
        const minted = await mintGid();
        if (minted) client.setGid(minted.gid);
        else if (opts.rotateGid !== false) client.setGid(randomGid());
        if (opts.onProgress) opts.onProgress({ phase: "gid-renew", code, gid: client.gid });
        continue;
      }
      if (paced < max) {
        const base = RETRY_DELAYS_MS[Math.min(paced, RETRY_DELAYS_MS.length - 1)];
        const wait = Math.round(base * (0.85 + Math.random() * 0.3));
        if (opts.rotateGid !== false) client.setGid(randomGid());
        paced++;
        if (opts.onProgress) opts.onProgress({ phase: "delivery-retry", attempt: paced, code, waitMs: wait, gid: client.gid });
        await sleep(wait);
        continue;
      }
    }
    const hint = code === 1999 ? " (throttled: try later, or --gid <another number>)" : "";
    const err = new Error(`delivery failed: HTTP ${d.status} ${last && last.error || ""}${hint}`);
    err.response = dj;
    throw err;
  }
}
async function processVideo(client, sourceUrl, opts = {}) {
  const scenario = opts.scenario || "ai_repair";
  const fields = opts.fields || buildDelivery(scenario, sourceUrl, opts);
  const dj = await deliverWithRetry(client, fields, opts);
  const msgId = dj.response.msg_id;
  const pollMs = opts.pollMs || 5e3;
  const deadline = Date.now() + (opts.timeoutMs || 9e5);
  let n = 0;
  while (Date.now() < deadline) {
    await sleep(pollMs);
    n++;
    const q = await client.query(msgId);
    const qj = JSON.parse(q.body);
    const r = qj.response || {};
    if (opts.onProgress) opts.onProgress(r, n);
    if (r.media_info_list && r.media_info_list.length && r.error_code === 0) {
      return { msgId, fields, result: r.media_info_list[0], raw: r };
    }
    if (r.error_code && !PENDING.has(r.error_code)) {
      const err = new Error(`task failed: ${r.error_code} ${r.error_msg || ""}`);
      err.response = r;
      throw err;
    }
  }
  throw new Error("timeout waiting for result");
}
async function download(url, outPath) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("download failed: HTTP " + res.status);
  const buf = Buffer.from(await res.arrayBuffer());
  fs2.writeFileSync(outPath, buf);
  return buf.length;
}

// vendor/wink-ai/dist/esm/settings.js
import fs3 from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
var HERE = (() => {
  if (typeof __dirname === "string") return __dirname;
  try {
    return path.dirname(fileURLToPath(import.meta.url));
  } catch {
    return process.cwd();
  }
})();
var DEFAULT_PATH = path.resolve(HERE, "..", "settings.json");
function stripComments(src) {
  let out = "";
  let i = 0;
  let inStr = false;
  let inLineComment = false;
  let inBlockComment = false;
  while (i < src.length) {
    const c = src[i];
    const n = src[i + 1];
    if (inLineComment) {
      if (c === "\n") {
        inLineComment = false;
        out += c;
      }
      i++;
      continue;
    }
    if (inBlockComment) {
      if (c === "*" && n === "/") {
        inBlockComment = false;
        i += 2;
        continue;
      }
      i++;
      continue;
    }
    if (inStr) {
      out += c;
      if (c === "\\") {
        out += n || "";
        i += 2;
        continue;
      }
      if (c === '"') inStr = false;
      i++;
      continue;
    }
    if (c === '"') {
      inStr = true;
      out += c;
      i++;
      continue;
    }
    if (c === "/" && n === "/") {
      inLineComment = true;
      i += 2;
      continue;
    }
    if (c === "/" && n === "*") {
      inBlockComment = true;
      i += 2;
      continue;
    }
    out += c;
    i++;
  }
  return out;
}
function parseJsonc(src) {
  return JSON.parse(stripComments(src).replace(/,(\s*[}\]])/g, "$1"));
}
function loadSettings(file) {
  const p = file || DEFAULT_PATH;
  if (!fs3.existsSync(p)) return { settings: {}, path: p, found: false };
  const raw = fs3.readFileSync(p, "utf8");
  return { settings: parseJsonc(raw), path: p, found: true };
}
var OPERATION_KINDS = ["quality", "super", "denoise", "color", "night", "frames", "shake"];
var LEVEL_RANGE = {
  quality: [1, 4],
  super: [1, 3],
  denoise: [1, 3],
  color: [1, 1],
  night: [1, 2],
  frames: [1, 1],
  shake: [1, 3]
};
var SCENARIOS = ["ai_repair", "pro", "quality_hd", "plain"];
var UPLOAD_TYPES = ["vesdk-wink-video", "vesdk-wink-photo", "vesdk-video", "vesdk-photo"];
var UPLOAD_PROVIDERS = ["qiniu", "oss"];
function parseParams(value) {
  if (value == null || value === "") return void 0;
  if (typeof value === "object" && !Array.isArray(value)) {
    const out2 = {};
    for (const [k, v] of Object.entries(value)) if (v != null) out2[k] = String(v);
    return out2;
  }
  const out = {};
  const items = Array.isArray(value) ? value : String(value).split(",");
  for (const item of items) {
    if (Array.isArray(item)) {
      if (item[0] != null) out[String(item[0]).trim()] = String(item[1] == null ? "" : item[1]);
      continue;
    }
    const raw = String(item);
    const sep = raw.search(/[:=]/);
    if (sep < 0) continue;
    out[raw.slice(0, sep).trim()] = raw.slice(sep + 1).trim();
  }
  return out;
}
function validate(settings) {
  const errors = [];
  if (settings.scenario != null && !SCENARIOS.includes(settings.scenario)) {
    errors.push(`scenario must be one of ${SCENARIOS.join(" | ")}`);
  }
  if (settings.feature != null && String(settings.feature) !== "") {
    try {
      resolveFeature(String(settings.feature), { gear: settings.gear || void 0 });
    } catch (e) {
      errors.push(e.message);
    }
  }
  if (settings.operations != null) {
    if (!Array.isArray(settings.operations)) errors.push("operations must be an array");
    else {
      for (const op of settings.operations) {
        const kind = Array.isArray(op) ? op[0] : op && op.kind;
        const level = Array.isArray(op) ? op[1] : op && op.level;
        if (!OPERATION_KINDS.includes(kind)) {
          errors.push(`operations[].kind must be one of ${OPERATION_KINDS.join(" | ")} (got ${JSON.stringify(kind)})`);
          continue;
        }
        const [lo, hi] = LEVEL_RANGE[kind];
        const lvl = level == null ? 1 : Number(level);
        if (!Number.isInteger(lvl) || lvl < lo || lvl > hi) {
          errors.push(`operations[].level for "${kind}" must be ${lo}..${hi} (got ${JSON.stringify(level)})`);
        }
      }
    }
  }
  if (settings.video != null && typeof settings.video !== "boolean") errors.push("video must be true or false");
  if (settings.open_degree != null && (!Number.isInteger(settings.open_degree) || settings.open_degree < 0 || settings.open_degree > 100)) {
    errors.push("open_degree must be null or 0..100");
  }
  if (settings.upload) {
    if (settings.upload.type && !UPLOAD_TYPES.includes(settings.upload.type)) {
      errors.push(`upload.type must be empty or one of ${UPLOAD_TYPES.join(" | ")}`);
    }
    if (settings.upload.provider && !UPLOAD_PROVIDERS.includes(settings.upload.provider)) {
      errors.push(`upload.provider must be one of ${UPLOAD_PROVIDERS.join(" | ")}`);
    }
  }
  for (const k of ["poll_ms", "timeout_ms", "retries", "j420_trans"]) {
    if (settings[k] != null && !Number.isInteger(Number(settings[k]))) errors.push(`${k} must be an integer`);
  }
  if (settings.gid != null && String(settings.gid) !== "" && !/^\d+$/.test(String(settings.gid))) {
    errors.push(`gid must be a numeric string (got ${JSON.stringify(settings.gid)}) - the server rejects non-numeric ids`);
  }
  return errors;
}
function toOpts(settings) {
  const s = settings || {};
  const up = s.upload || {};
  const opts = {};
  if (s.scenario != null) opts.scenario = s.scenario;
  if (s.feature != null && String(s.feature) !== "") opts.feature = String(s.feature);
  if (s.gear != null && String(s.gear) !== "") opts.gear = String(s.gear);
  if (s.params != null) opts.params = parseParams(s.params);
  if (s.video != null) opts.video = s.video;
  if (Array.isArray(s.operations)) {
    opts.operations = s.operations.map((o) => Array.isArray(o) ? [String(o[0]), Number(o[1] == null ? 1 : o[1])] : [o.kind, Number(o.level == null ? 1 : o.level)]);
  }
  if (s.open_degree != null) opts.openDegree = Number(s.open_degree);
  if (s.type != null) opts.type = String(s.type);
  if (s.media_info != null) opts.mediaInfo = s.media_info;
  if (s.j420_trans != null) opts.j420Trans = String(s.j420_trans);
  if (s.client_id != null) opts.clientId = String(s.client_id);
  if (s.sign_id != null) opts.signId = String(s.sign_id);
  if (s.token != null) opts.token = s.token;
  if (s.gid != null) opts.gid = String(s.gid);
  if (s.gid_auto_rotate != null) opts.rotateGid = s.gid_auto_rotate !== false;
  if (s.poll_ms != null) opts.pollMs = Number(s.poll_ms);
  if (s.timeout_ms != null) opts.timeoutMs = Number(s.timeout_ms);
  if (s.retries != null) opts.retries = Number(s.retries);
  if (up.type) opts.uploadType = up.type;
  if (up.provider != null) opts.uploadProvider = up.provider;
  if (up.app_version != null) opts.appVersion = up.app_version;
  if (up.filename) opts.uploadFilename = up.filename;
  if (up.mime) opts.uploadMime = up.mime;
  if (s.input && s.input.path) opts.inputPath = s.input.path;
  if (s.input && s.input.url) opts.inputUrl = s.input.url;
  if (s.output) {
    if (s.output.download != null) opts.download = s.output.download !== false;
    if (s.output.file) opts.out = s.output.file;
  }
  return opts;
}
var PASSTHROUGH = [
  "base",
  "clientId",
  "signId",
  "token",
  "gid",
  "timeout",
  "scenario",
  "video",
  "level",
  "openDegree",
  "type",
  "mediaInfo",
  "j420Trans",
  "uploadType",
  "uploadProvider",
  "appVersion",
  "uploadFilename",
  "uploadMime",
  "pollMs",
  "timeoutMs",
  "retries",
  "rotateGid",
  "inputPath",
  "inputUrl",
  "download",
  "out",
  "predictElapsed",
  "feature",
  "gear",
  "fields",
  "onProgress",
  "useOss",
  "skipUpload",
  "filename",
  "mime"
];
function normalizeOptions(options = {}) {
  const src = options || {};
  const out = toOpts(src);
  for (const k of PASSTHROUGH) if (src[k] !== void 0) out[k] = src[k];
  if (src.filename != null) out.uploadFilename = String(src.filename);
  if (src.mime != null) out.uploadMime = String(src.mime);
  if (src.params !== void 0) out.params = parseParams(src.params);
  return out;
}

// vendor/wink-ai/dist/esm/progress.js
var STAGES = [
  ["run_hd_success", "hd"],
  ["run_sr_success", "sr"],
  ["run_denoise_success", "denoise"],
  ["run_lowlight_success", "lowlight"],
  ["run_hd_plus_success", "hd_plus"],
  ["run_enhance_success", "enhance"],
  ["run_slomo_success", "slomo"]
];
var DONE = (r) => !!(r && r.media_info_list && r.media_info_list.length && r.error_code === 0);
function snapshot(response, predictElapsed) {
  const r = response || {};
  const biz = r.biz_performance_data || {};
  const dur = r.duration || {};
  const param = r.parameter || {};
  const predict = biz.predict_elapsed || predictElapsed || 0;
  const remaining = biz.remaining_elapsed == null ? null : biz.remaining_elapsed;
  let percent = null;
  if (predict > 0 && remaining != null) {
    percent = Math.max(0, Math.min(100, Math.round((1 - remaining / predict) * 100)));
  }
  const elapsedMs = dur.alg_process_time ? dur.alg_process_time + (dur.waiting_time || 0) : null;
  const stages = STAGES.filter(([key]) => param[key] === true).map(([, label]) => label);
  let state;
  if (r.error_code === 0 && !DONE(r)) state = "running";
  else if (DONE(r)) state = "done";
  else if (r.error_code === 29901) state = "queued";
  else if (r.error_code) state = "failed";
  else state = "unknown";
  return { state, percent, remainingMs: remaining, elapsedMs, predictMs: predict || null, stages, done: DONE(r) };
}
function formatLine(snap, n) {
  const parts = [`poll ${n}`];
  parts.push(snap.state);
  if (snap.percent != null) parts.push(`${snap.percent}%`);
  if (snap.predictMs) {
    parts.push(`eta ${Math.round(snap.predictMs / 1e3)}s`);
  }
  if (snap.remainingMs) parts.push(`left ${Math.round(snap.remainingMs / 1e3)}s`);
  if (snap.elapsedMs) parts.push(`alg ${Math.round(snap.elapsedMs / 1e3)}s`);
  if (snap.stages.length) parts.push(`stages ${snap.stages.join("+")}`);
  return parts.join(" ");
}
async function watch(client, msgId, opts = {}) {
  const pollMs = opts.pollMs || 5e3;
  const deadline = Date.now() + (opts.timeoutMs || 9e5);
  const snapshots = [];
  let n = 0;
  while (Date.now() < deadline) {
    await sleep(pollMs);
    n++;
    const q = await client.query(msgId);
    let body;
    try {
      body = JSON.parse(q.body);
    } catch {
      continue;
    }
    const r = body.response || {};
    const snap = snapshot(r, opts.predictElapsed);
    snapshots.push(snap);
    if (opts.onProgress) opts.onProgress(snap, r, n);
    if (snap.done) {
      return { msgId, result: r.media_info_list[0], raw: r, snapshots };
    }
    if (r.error_code && r.error_code !== 29901 && r.error_code !== 0) {
      const err = new Error(`task failed: ${r.error_code} ${r.error_msg || ""}`);
      err.response = r;
      throw err;
    }
  }
  throw new Error("timeout waiting for result");
}

// vendor/wink-ai/dist/esm/media.js
import fs4 from "node:fs";
function jpegSize(buf) {
  if (buf.length < 4 || buf[0] !== 255 || buf[1] !== 216) return null;
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 255) {
      i++;
      continue;
    }
    const marker = buf[i + 1];
    if (marker === 216 || marker === 1 || marker >= 208 && marker <= 215) {
      i += 2;
      continue;
    }
    const len = buf.readUInt16BE(i + 2);
    const isSof = marker >= 192 && marker <= 207 && marker !== 196 && marker !== 200 && marker !== 204;
    if (isSof) return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    if (marker === 218 || marker === 217) break;
    i += 2 + len;
  }
  return null;
}
function pngSize(buf) {
  if (buf.length < 24 || buf.readUInt32BE(0) !== 2303741511) return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}
function readBoxHeader(buf, pos, end) {
  if (pos + 8 > end) return null;
  let size = buf.readUInt32BE(pos);
  const type = buf.toString("ascii", pos + 4, pos + 8);
  let header = 8;
  if (size === 1) {
    if (pos + 16 > end) return null;
    size = Number(buf.readBigUInt64BE(pos + 8));
    header = 16;
  } else if (size === 0) {
    size = end - pos;
  }
  if (size < header || pos + size > end) return null;
  return { type, start: pos, size, header, end: pos + size };
}
var CONTAINERS = /* @__PURE__ */ new Set(["moov", "trak", "mdia", "minf", "stbl", "edts", "dinf", "udta"]);
function parseMp4(buf) {
  const root = readBoxHeader(buf, 0, Math.min(buf.length, 1 << 30));
  if (!root || root.type !== "ftyp") return null;
  let info = { timescale: 0, duration: 0, tracks: [], video: null };
  function walk2(start, end) {
    let pos = start;
    while (pos + 8 <= end) {
      const b = readBoxHeader(buf, pos, end);
      if (!b) break;
      const body = b.start + b.header;
      const view = buf.subarray(0, b.end);
      if (b.type === "mvhd") {
        const v = view[body];
        if (v === 1) {
          info.timescale = view.readUInt32BE(body + 20);
          info.duration = Number(view.readBigUInt64BE(body + 24));
        } else {
          info.timescale = view.readUInt32BE(body + 12);
          info.duration = view.readUInt32BE(body + 16);
        }
      } else if (b.type === "tkhd") {
        const v = view[body];
        const off = v === 1 ? 88 : 76;
        const width = view.readUInt32BE(body + off) / 65536;
        const height = view.readUInt32BE(body + off + 4) / 65536;
        info.tracks.push({ width: Math.round(width), height: Math.round(height) });
      } else if (b.type === "hdlr") {
        const handler = view.toString("ascii", body + 8, body + 12);
        const tr = info.tracks[info.tracks.length - 1];
        if (tr) tr.handler = handler;
      } else if (b.type === "mdhd") {
        const v = view[body];
        const ts = v === 1 ? view.readUInt32BE(body + 20) : view.readUInt32BE(body + 12);
        const tr = info.tracks[info.tracks.length - 1];
        if (tr) tr.timescale = ts;
      } else if (b.type === "stts") {
        const entries = view.readUInt32BE(body + 4);
        if (entries > 0) {
          const delta = view.readUInt32BE(body + 12);
          const tr = info.tracks[info.tracks.length - 1];
          if (tr && delta > 0) tr.delta = delta;
        }
      } else if (b.type === "stsz") {
        const count = view.readUInt32BE(body + 8);
        const tr = info.tracks[info.tracks.length - 1];
        if (tr) tr.frames = count;
      }
      if (CONTAINERS.has(b.type)) walk2(body, b.end);
      pos = b.end;
    }
  }
  walk2(root.end, buf.length);
  const video = info.tracks.find((t) => t.handler === "vide");
  if (!video) return null;
  const durationMs = info.timescale > 0 ? Math.round(info.duration / info.timescale * 1e3) : 0;
  let fps = 0;
  if (video.timescale > 0 && video.delta > 0) fps = video.timescale / video.delta;
  else if (video.frames > 0 && durationMs > 0) fps = video.frames / (durationMs / 1e3);
  return {
    width: video.width,
    height: video.height,
    duration: durationMs,
    fps: Math.round(fps * 1e3) / 1e3,
    frames: video.frames || 0
  };
}
function sourceBuffer(input) {
  if (Buffer.isBuffer(input)) return input;
  if (input instanceof Uint8Array) return Buffer.from(input.buffer, input.byteOffset, input.byteLength);
  if (input instanceof ArrayBuffer) return Buffer.from(input);
  if (ArrayBuffer.isView(input)) return Buffer.from(input.buffer, input.byteOffset, input.byteLength);
  return fs4.readFileSync(input);
}
function inspectMedia(file) {
  const buf = sourceBuffer(file);
  const sized = jpegSize(buf) || pngSize(buf);
  if (sized) {
    return {
      kind: "photo",
      mime: jpegSize(buf) ? "image/jpeg" : "image/png",
      width: sized.width,
      height: sized.height,
      size: buf.length
    };
  }
  const mp4 = parseMp4(buf);
  if (mp4) {
    return {
      kind: "video",
      mime: "video/mp4",
      width: mp4.width,
      height: mp4.height,
      size: buf.length,
      duration: mp4.duration,
      fps: mp4.fps,
      frames: mp4.frames,
      orientation_tag: 0
    };
  }
  return { kind: null, width: 0, height: 0, size: buf.length };
}
function mediaFields(file, kind) {
  const m = inspectMedia(file);
  const fields = { width: String(m.width), height: String(m.height), size: String(m.size) };
  if (m.kind === "video" || kind === "video") {
    fields.duration = String(m.duration || 0);
    fields.fps = String(m.fps || 0);
    fields.frames = String(m.frames || 0);
    fields.orientation_tag = String(m.orientation_tag || 0);
  }
  return fields;
}

// vendor/wink-ai/dist/esm/winkhd.js
function isBinary(value) {
  return Buffer.isBuffer(value) || value instanceof Uint8Array || value instanceof ArrayBuffer || ArrayBuffer.isView(value);
}
function bufferFilename(info, video) {
  if (info && info.kind === "photo") return info.mime === "image/png" ? "photo.png" : "photo.jpg";
  if (info && info.kind === "video") return "video.mp4";
  return video === false ? "photo.jpg" : "video.mp4";
}
var WinkHD = class {
  /**
   * @param {object} [opts] - flat options (gid, token, scenario, feature, ...)
   *   and/or `settings`: true (load ./settings.json), a path, or an inline
   *   settings object with the same shape as settings.json.
   */
  constructor(opts = {}) {
    let base = {};
    if (opts.settings) {
      const loaded = typeof opts.settings === "object" ? { settings: opts.settings, path: null, found: true } : loadSettings(typeof opts.settings === "string" ? opts.settings : void 0);
      const errors = validate(loaded.settings || {});
      if (errors.length) throw new Error(`settings invalid: ${errors.join("; ")}`);
      base = toOpts(loaded.settings || {});
      this.settingsPath = loaded.path;
      this.settings = loaded.settings;
    }
    const rest = Object.assign({}, opts);
    delete rest.settings;
    this.opts = applyFeature(Object.assign({}, base, normalizeOptions(rest)));
    this.client = new VesdkClient(this.opts);
  }
  get gid() {
    return this.client.gid;
  }
  setGid(gid) {
    this.client.setGid(gid);
    return this;
  }
  // Signing helpers.
  sign(path8, values, tsMs) {
    return sign(path8, values, this.opts.signId || void 0, tsMs);
  }
  signedParams(urlPath, params, extra) {
    return signedParams(urlPath, params, this.opts.signId, extra);
  }
  static sign(path8, values, clientId, tsMs) {
    return sign(path8, values, clientId, tsMs);
  }
  static secretFor(clientId) {
    return secretFor(clientId);
  }
  // Catalog and task queries.
  qualityInit() {
    return this.client.qualityInit().then(unwrap);
  }
  funcList() {
    return this.client.funcList().then(unwrap);
  }
  onlineSwitch() {
    return this.client.onlineSwitch().then(unwrap);
  }
  query(msgId) {
    return this.client.query(msgId).then(unwrap);
  }
  /** POST /meitu_ai/delivery with a raw field object. */
  delivery(fields) {
    return this.client.delivery(fields).then(unwrap);
  }
  /** Build the delivery fields for a source URL without sending anything. */
  buildDelivery(sourceUrl, opts = {}) {
    const o = this._options(opts);
    return buildDelivery(o.scenario || "ai_repair", sourceUrl, o);
  }
  // Upload helpers.
  upload(path8, opts = {}) {
    const o = this._options(opts);
    return uploadFile(path8, Object.assign({}, opts, this._uploadOpts(path8, o)));
  }
  uploadBuffer(data, opts = {}) {
    const o = this._options(opts);
    const info = inspectMedia(data);
    const filename = o.uploadFilename || opts.filename || bufferFilename(info, o.video);
    const mime = o.uploadMime || opts.mime || info && info.mime;
    const uploadOpts = Object.assign({}, opts, this._uploadOpts(filename, o, info));
    uploadOpts.filename = filename;
    if (mime) uploadOpts.mime = mime;
    else delete uploadOpts.mime;
    return uploadBuffer(data, uploadOpts);
  }
  requestPolicy(opts = {}) {
    const o = this._options(opts);
    return requestPolicy(Object.assign({}, opts, this._uploadOpts(opts.filename, o)));
  }
  // Orchestration.
  /**
   * Runs delivery and polls until the result is ready.
   *
   * @param {string} sourceUrl - Media URL the Meitu worker can fetch.
   * @param {object} [opts] - flat options or a settings.json-shaped object.
   * @returns {Promise<{msgId: string, fields: object, result: object, raw: object}>}
   */
  process(sourceUrl, opts = {}) {
    const o = this._options(opts);
    return processVideo(this.client, sourceUrl, o);
  }
  /** Process an already reachable URL and optionally download the result. */
  async hd(sourceUrl, opts = {}) {
    const o = this._options(opts);
    const res = await this.process(sourceUrl, o);
    return this._maybeDownload(res, o);
  }
  /** Upload a local file, then process it. */
  async hdFile(path8, opts = {}) {
    const o = this._options(opts);
    const up = await uploadFile(path8, Object.assign({}, opts, this._uploadOpts(path8, o)));
    const runOpts = Object.assign({}, o, { params: this._mediaParams(path8, o) });
    const res = await processVideo(this.client, up.url, runOpts);
    res.upload = up;
    return this._maybeDownload(res, runOpts);
  }
  /** Upload an in-memory buffer, then process it. */
  async hdBuffer(data, opts = {}) {
    const o = this._options(opts);
    const up = await this.uploadBuffer(data, opts);
    const runOpts = Object.assign({}, o, { params: this._mediaParams(data, o) });
    const res = await processVideo(this.client, up.url, runOpts);
    res.upload = up;
    return this._maybeDownload(res, runOpts);
  }
  /**
   * One-call render. `input` is a local file path, an http(s) URL, a Buffer /
   * Uint8Array, or `{ path }` / `{ url }` / `{ buffer, filename?, mime? }`.
   * `options` uses the same shape as settings.json (scenario, feature, gear,
   * params, operations, upload, output, poll_ms, ...) and may also use the
   * flat camelCase option names.
   *
   *   await hd.render('photo.jpg', { feature: 'color-enhance' });
   *   await hd.render('photo.jpg', { feature: 'super-res', gear: '4k' });
   *   await hd.render({ url }, { scenario: 'plain', type: '99' });
   *   await hd.render(bytes, { feature: 'ai-uhd' });
   */
  async render(input, options = {}) {
    const o = this._options(options);
    let source = input;
    if (isBinary(source)) return this.hdBuffer(source, options);
    if (source == null) {
      if (o.inputPath) source = { path: o.inputPath };
      else if (o.inputUrl) source = { url: o.inputUrl };
    } else if (typeof source === "string") {
      source = /^https?:\/\//i.test(source) ? { url: source } : { path: source };
    }
    if (!source || typeof source !== "object") {
      throw new Error("render expects a file path, URL, Buffer, or { path | url | buffer }");
    }
    if (source.buffer || source.data) {
      const data = source.buffer || source.data;
      if (!isBinary(data)) throw new Error("render source buffer must be a Buffer or Uint8Array");
      const extra = {};
      if (source.filename) extra.uploadFilename = String(source.filename);
      if (source.mime) extra.uploadMime = String(source.mime);
      return this.hdBuffer(data, Object.assign({}, extra, options));
    }
    if (source.path) return this.hdFile(source.path, o);
    if (source.url) return this.hd(source.url, o);
    throw new Error("render source needs path, url, or buffer");
  }
  download(url, outPath) {
    return download(url, outPath);
  }
  /**
   * Polls an existing task and reports progress.
   *
   * @param {string} msgId
   * @param {object} [opts] - pollMs, timeoutMs, predictElapsed, onProgress.
   */
  progress(msgId, opts = {}) {
    const o = this._options(opts);
    return watch(this.client, msgId, Object.assign({
      pollMs: o.pollMs,
      timeoutMs: o.timeoutMs
    }, opts));
  }
  /** Turns a /meitu_ai/query response into a progress snapshot. */
  static snapshot(response, predictElapsed) {
    return snapshot(response, predictElapsed);
  }
  // Internal helpers.
  _options(opts = {}) {
    const merged = Object.assign({}, this.opts, normalizeOptions(opts));
    return applyFeature(merged);
  }
  // Media fields (width/height/size and timing) are read from the local file
  // when a plain/feature delivery runs; explicit params win over measured ones.
  _mediaParams(source, o) {
    const params = Object.assign({}, o.params || {});
    let info = null;
    try {
      info = inspectMedia(source);
    } catch {
      info = null;
    }
    const kind = info && info.kind ? info.kind : o.video ? "video" : "photo";
    const mf = mediaFields(source, kind);
    for (const [k, v] of Object.entries(mf)) if (params[k] == null) params[k] = v;
    return params;
  }
  _uploadOpts(file, o, info) {
    const name = o.uploadFilename || (file ? String(file).split("/").pop() : bufferFilename(info, o.video));
    const mime = o.uploadMime || info && info.mime || void 0;
    const want = info && info.kind === "photo" ? "vesdk-wink-photo" : info && info.kind === "video" ? "vesdk-wink-video" : defaultUploadType(name || file, o.video);
    const kind = (t) => /photo/i.test(String(t)) ? "photo" : "video";
    const type = o.uploadType && kind(o.uploadType) === kind(want) ? o.uploadType : want;
    const opts = {
      type,
      provider: o.uploadProvider,
      appVersion: o.appVersion,
      useOss: o.uploadProvider === "oss",
      filename: name
    };
    if (mime) opts.mime = mime;
    return opts;
  }
  async _maybeDownload(res, o) {
    const want = o.download !== false;
    if (want && o.out && res && res.result && res.result.media_data) {
      const bytes = await download(res.result.media_data, o.out);
      return Object.assign({}, res, { saved: o.out, bytes });
    }
    return res;
  }
};
function unwrap(r) {
  let json;
  try {
    json = JSON.parse(r.body);
  } catch {
    json = r.body;
  }
  return Object.assign({}, r, { json });
}

// src/catalog.js
var PHOTO_EXT2 = [".jpg", ".jpeg", ".png", ".webp", ".bmp"];
var VIDEO_EXT2 = [".mp4", ".mov", ".m4v", ".3gp", ".mkv", ".avi"];
function catalog() {
  return featureList().sort((a, b) => a.key.localeCompare(b.key));
}
function media_kind_of(file) {
  if (isPhotoFile(file)) return "photo";
  if (isVideoFile(file)) return "video";
  const ext = String(file).toLowerCase().match(/\.[a-z0-9]+$/)?.[0] || "";
  if (PHOTO_EXT2.includes(ext)) return "photo";
  if (VIDEO_EXT2.includes(ext)) return "video";
  return null;
}
function features_for(kind) {
  return catalog().filter((f) => !kind || f.media === kind);
}

// src/plan.js
import fs5 from "node:fs";
import path2 from "node:path";

// src/video.js
var CONTAINERS2 = /* @__PURE__ */ new Set([
  "moov",
  "trak",
  "mdia",
  "minf",
  "stbl",
  "edts",
  "dinf",
  "udta",
  "mvex",
  "moof",
  "traf"
]);
function read_boxes(buf, start, end, visit) {
  let pos = start;
  while (pos + 8 <= end) {
    let size = buf.readUInt32BE(pos);
    const type = buf.toString("ascii", pos + 4, pos + 8);
    let header = 8;
    if (size === 1) {
      if (pos + 16 > end) break;
      size = Number(buf.readBigUInt64BE(pos + 8));
      header = 16;
    } else if (size === 0) {
      size = end - pos;
    }
    if (size < header || pos + size > end) break;
    visit(type, pos + header, pos + size);
    pos += size;
  }
}
function probe_timing(buf) {
  const mdhd = /* @__PURE__ */ new Map();
  const trex = /* @__PURE__ */ new Map();
  const totals = /* @__PURE__ */ new Map();
  let movie_timescale = 0;
  const walk2 = (start, end, ctx) => {
    let track_id = ctx.trackId ?? null;
    read_boxes(buf, start, end, (type, body, box_end) => {
      if (type === "mvhd") {
        movie_timescale = buf[body] === 1 ? buf.readUInt32BE(body + 20) : buf.readUInt32BE(body + 12);
      } else if (type === "tkhd") {
        track_id = buf.readUInt32BE(body + (buf[body] === 1 ? 20 : 12));
      } else if (type === "mdhd" && track_id != null) {
        mdhd.set(track_id, buf[body] === 1 ? buf.readUInt32BE(body + 20) : buf.readUInt32BE(body + 12));
      } else if (type === "trex") {
        trex.set(buf.readUInt32BE(body + 4), buf.readUInt32BE(body + 12));
      } else if (type === "tfhd") {
        const flags = buf.readUInt32BE(body) & 16777215;
        const id = buf.readUInt32BE(body + 4);
        track_id = id;
        let pos = body + 8;
        if (flags & 1) pos += 8;
        if (flags & 2) pos += 4;
        const def_dur = flags & 8 ? buf.readUInt32BE(pos) : trex.get(id) || 0;
        const cur = totals.get(id) || { duration: 0, frames: 0, defaultDuration: 0 };
        cur.defaultDuration = def_dur;
        totals.set(id, cur);
      } else if (type === "trun" && track_id != null) {
        const flags = buf.readUInt32BE(body) & 16777215;
        const count = buf.readUInt32BE(body + 4);
        let pos = body + 8;
        if (flags & 1) pos += 4;
        if (flags & 4) pos += 4;
        const cur = totals.get(track_id) || { duration: 0, frames: 0, defaultDuration: 0 };
        for (let i = 0; i < count; i += 1) {
          if (flags & 256) {
            cur.duration += buf.readUInt32BE(pos);
            pos += 4;
          } else cur.duration += cur.defaultDuration || 0;
          if (flags & 512) pos += 4;
          if (flags & 1024) pos += 4;
          if (flags & 2048) pos += 4;
        }
        cur.frames += count;
        totals.set(track_id, cur);
      }
      if (CONTAINERS2.has(type)) walk2(body, box_end, { trackId: track_id });
    });
  };
  walk2(0, buf.length, {});
  let video = null;
  for (const [id, t] of totals.entries()) {
    const ts = mdhd.get(id) || 0;
    if (ts > 0 && t.duration > 0 && (id === 1 || !video)) {
      video = { id, duration: t.duration, frames: t.frames, timescale: ts };
      if (id === 1) break;
    }
  }
  if (!video) return null;
  const duration_ms = Math.round(video.duration / video.timescale * 1e3);
  const fps = duration_ms > 0 ? Math.round(video.frames / (duration_ms / 1e3) * 1e3) / 1e3 : 0;
  return {
    duration: duration_ms,
    fps,
    frames: video.frames,
    timescale: video.timescale,
    movieTimescale: movie_timescale,
    trackId: video.id
  };
}

// src/plan.js
var PREVIEW_URL = "https://example.invalid/source.jpg";
var HD_LEVELS = ["1", "2", "3", "4"];
function default_output(input, tag) {
  const dir = path2.dirname(input);
  const ext = path2.extname(input) || ".jpg";
  const base = path2.basename(input, path2.extname(input));
  return path2.join(dir, `${base}.${tag}${ext}`);
}
function with_timing(info, file) {
  if (!info || info.kind !== "video") return info;
  if (info.duration > 0 && info.fps > 0 && info.frames > 0) return info;
  const timing = probe_timing(fs5.readFileSync(file));
  if (!timing) return info;
  return Object.assign({}, info, {
    duration: info.duration > 0 ? info.duration : timing.duration,
    fps: info.fps > 0 ? info.fps : timing.fps,
    frames: info.frames > 0 ? info.frames : timing.frames,
    timingSource: "moof"
  });
}
function read_facts(input) {
  if (!fs5.existsSync(input)) throw new Error(`file tidak ada: ${input}`);
  const info = inspectMedia(input);
  if (!info || !info.kind) throw new Error(`format tidak dikenali: ${input}`);
  return with_timing(info, input);
}
function facts_fields(facts) {
  const fields = {
    width: String(facts.width || 0),
    height: String(facts.height || 0),
    size: String(facts.size || 0)
  };
  if (facts.kind === "video") {
    fields.duration = String(facts.duration || 0);
    fields.fps = String(facts.fps || 0);
    fields.frames = String(facts.frames || 0);
    fields.orientation_tag = String(facts.orientation_tag || 0);
  }
  return fields;
}
function build_plan({ input, feature, gear, level, out, params }) {
  const facts = read_facts(input);
  const kind = media_kind_of(input);
  if (kind && facts.kind && kind !== facts.kind) {
    throw new Error(`ekstensi ${kind} tapi isi file ${facts.kind}: ${input}`);
  }
  let options;
  let meta;
  if (feature) {
    const resolved = resolveFeature(feature, { gear, params });
    if (resolved.media !== facts.kind) {
      throw new Error(`fitur "${feature}" untuk ${resolved.media}, file ini ${facts.kind}`);
    }
    options = applyFeature({ feature, gear, params });
    meta = {
      key: feature,
      title: resolved.title,
      type: String(resolved.type),
      media: resolved.media,
      gear: gear || null
    };
  } else {
    const lv = String(level ?? "2");
    if (!HD_LEVELS.includes(lv)) throw new Error(`level harus salah satu dari ${HD_LEVELS.join(", ")}`);
    options = { level: lv, scenario: "ai_repair" };
    meta = { key: "hd", title: `HD repair level ${lv}`, type: "hd", media: facts.kind, gear: null };
  }
  const tag = feature ? String(feature).replace(/[^\w.-]+/g, "_") : `hd${level ?? "2"}`;
  const output = out || default_output(input, tag);
  const delivery_params = Object.assign({}, facts_fields(facts), options.params || {});
  options = Object.assign({}, options, { params: delivery_params });
  const delivery_preview = buildDelivery(
    options.scenario || "ai_repair",
    PREVIEW_URL,
    options
  );
  return { input, facts, meta, options, output, outputExplicit: Boolean(out), delivery_preview };
}

// src/runner.js
import fs6 from "node:fs";
import path3 from "node:path";

// src/ui.js
var COLOR = Boolean(process.stdout.isTTY) && !process.env.NO_COLOR;
var style = (code) => (text) => COLOR ? `\x1B[${code}m${text}\x1B[0m` : String(text);
var bold = style("1");
var dim = style("2");
var red = style("31");
var green = style("32");
var yellow = style("33");
var cyan = style("36");
function human_size(bytes) {
  if (!Number.isFinite(bytes)) return "-";
  const units = ["B", "KB", "MB", "GB"];
  let n = bytes;
  let i = 0;
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024;
    i += 1;
  }
  return `${n.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}
function table(headers, rows) {
  const all = [headers, ...rows].map((row) => row.map((cell) => String(cell ?? "")));
  const widths = all[0].map((_, col) => Math.max(...all.map((row) => row[col].length)));
  const line = (row) => row.map((cell, col) => cell.padEnd(widths[col])).join("  ");
  return [line(all[0]), widths.map((w) => "-".repeat(w)).join("  "), ...all.slice(1).map(line)].join("\n");
}

// src/runner.js
function progress_printer({ quiet, json }) {
  if (quiet || json) return void 0;
  return (event, n) => {
    let line;
    if (event && event.phase) {
      line = event.phase === "gid-renew" ? `gid-renew code ${event.code}` : `retry ${event.attempt} code ${event.code} wait ${event.waitMs}ms`;
    } else {
      line = formatLine(snapshot(event), n ?? 0);
    }
    if (process.stdout.isTTY) process.stdout.write(`\r${dim(line.padEnd(78))}`);
    else console.log(dim(line));
  };
}
function pick_output(plan, url) {
  if (plan.outputExplicit) return plan.output;
  const want = path3.extname(plan.output);
  let got = "";
  try {
    got = path3.extname(new URL(url).pathname);
  } catch {
    got = "";
  }
  if (!got || got.toLowerCase() === want.toLowerCase()) return plan.output;
  return plan.output.slice(0, plan.output.length - want.length) + got;
}
var sleep_ms = (ms) => new Promise((r) => setTimeout(r, ms));
async function download_resumable(url, out, { attempts = 5, idleMs = 6e4, log } = {}) {
  const part = `${out}.part`;
  fs6.mkdirSync(path3.dirname(path3.resolve(out)), { recursive: true });
  let lastErr = null;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    const have = fs6.existsSync(part) ? fs6.statSync(part).size : 0;
    const ctrl = new AbortController();
    let idleTimer = null;
    const arm = () => {
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => ctrl.abort(new Error(`tidak ada data ${idleMs}ms`)), idleMs);
    };
    try {
      arm();
      const res = await fetch(url, {
        headers: have > 0 ? { Range: `bytes=${have}-` } : {},
        signal: ctrl.signal
      });
      if (res.status !== 200 && res.status !== 206) {
        throw new Error(`HTTP ${res.status}`);
      }
      let start = have;
      if (have > 0 && res.status !== 206) {
        start = 0;
      }
      const fd = fs6.openSync(part, start > 0 ? "a" : "w");
      try {
        let written = start;
        for await (const chunk of res.body) {
          arm();
          fs6.writeSync(fd, chunk);
          written += chunk.length;
        }
        fs6.fsyncSync(fd);
        clearTimeout(idleTimer);
        fs6.closeSync(fd);
        if (log) log(`unduh selesai ${written} bytes`);
        fs6.renameSync(part, out);
        return written;
      } catch (err) {
        clearTimeout(idleTimer);
        fs6.closeSync(fd);
        throw err;
      }
    } catch (err) {
      if (idleTimer) clearTimeout(idleTimer);
      lastErr = err;
      const now = fs6.existsSync(part) ? fs6.statSync(part).size : 0;
      if (attempt < attempts) {
        if (log) console.log(dim(`  unduh terputus (${err.message}), ${now} byte tersimpan, coba lagi ${attempt + 1}/${attempts}`));
        await sleep_ms(1500 * attempt);
      }
    }
  }
  let lastPlain;
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      fs6.writeFileSync(out, buf);
      if (fs6.existsSync(part)) fs6.rmSync(part, { force: true });
      if (log) log(`unduh selesai (tanpa resume) ${buf.length} bytes`);
      return buf.length;
    } catch (err) {
      lastPlain = err;
      await sleep_ms(1e3 * attempt);
    }
  }
  throw new Error(`${lastErr ? lastErr.message : "gagal"} / ${lastPlain ? lastPlain.message : "gagal"}`);
}
async function run_plan(plan, {
  quiet = false,
  json = false,
  poll_ms,
  timeout_ms,
  download: download2 = true,
  gid,
  download_idle_ms,
  download_attempts
} = {}) {
  const client = gid ? new WinkHD({ gid }) : new WinkHD();
  const options = Object.assign({}, plan.options, {
    download: false,
    onProgress: progress_printer({ quiet, json })
  });
  if (poll_ms) options.pollMs = Number(poll_ms);
  if (timeout_ms) options.timeoutMs = Number(timeout_ms);
  const started = Date.now();
  const res = await client.render(plan.input, options);
  const url = res.result?.media_data || null;
  const intended = url ? pick_output(plan, url) : plan.output;
  let saved = null;
  let bytes = null;
  let downloadError = null;
  if (download2 && url) {
    try {
      bytes = await download_resumable(url, intended, {
        attempts: Number(download_attempts || 5),
        idleMs: Number(download_idle_ms || 6e4),
        log: quiet || json ? void 0 : (m) => console.log(dim("  " + m))
      });
      saved = intended;
    } catch (err) {
      downloadError = err.message;
    }
  }
  if (process.stdout.isTTY && !quiet && !json) process.stdout.write("\n");
  return {
    ok: true,
    input: plan.input,
    feature: plan.meta.key,
    msgId: res.msgId,
    url,
    output: intended,
    saved,
    bytes,
    downloadError,
    elapsedMs: Date.now() - started
  };
}

// src/batch.js
import fs7 from "node:fs";
import path4 from "node:path";
function walk(dir) {
  const files = [];
  for (const entry of fs7.readdirSync(dir, { withFileTypes: true })) {
    const full = path4.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else if (entry.isFile()) files.push(full);
  }
  return files.sort();
}
function collect(dir, kind) {
  return walk(dir).filter((file) => {
    const k = media_kind_of(file);
    return k && (!kind || k === kind);
  });
}
async function run_batch({ dir, feature, kind, out_dir, limit, dry_run, ...run_opts2 }) {
  if (!fs7.existsSync(dir) || !fs7.statSync(dir).isDirectory()) {
    throw new Error(`bukan direktori: ${dir}`);
  }
  if (out_dir) fs7.mkdirSync(out_dir, { recursive: true });
  const files = collect(dir, kind).slice(0, limit ? Number(limit) : void 0);
  const results = [];
  for (const [i, file] of files.entries()) {
    console.log(`[${i + 1}/${files.length}] ${file}`);
    try {
      const out = out_dir ? path4.join(out_dir, path4.basename(file)) : void 0;
      const plan = build_plan({ input: file, feature, out });
      if (dry_run) {
        results.push({ file, ok: true, dryRun: true, output: plan.output });
        continue;
      }
      results.push(await run_plan(plan, run_opts2));
    } catch (err) {
      console.log(`  gagal: ${err.message}`);
      results.push({ file, ok: false, error: err.message });
    }
  }
  return results;
}

// src/uhd.js
import fs8 from "node:fs";
import os from "node:os";
import path5 from "node:path";
import { spawnSync } from "node:child_process";
var DEFAULT_CHUNK_SECONDS = 1.9;
var DEFAULT_JOBS = 3;
function ffmpeg_bin() {
  return process.env.FFMPEG || "ffmpeg";
}
function ffmpeg_available() {
  const r = spawnSync(ffmpeg_bin(), ["-version"], { stdio: "ignore" });
  return r.status === 0;
}
function plan_chunks(duration_ms, max_seconds = DEFAULT_CHUNK_SECONDS) {
  const total = duration_ms / 1e3;
  if (!(total > 0)) return [];
  const max = Math.max(0.5, Number(max_seconds));
  const n = Math.max(1, Math.ceil(total / max));
  const each = total / n;
  const chunks = [];
  for (let i = 0; i < n; i += 1) {
    const start = i * each;
    const end = i === n - 1 ? total : (i + 1) * each;
    chunks.push({ index: i, start, end, duration: end - start });
  }
  return chunks;
}
function run_ffmpeg(args) {
  const r = spawnSync(ffmpeg_bin(), args, { encoding: "utf8" });
  if (r.status !== 0) {
    const tail = (r.stderr || r.error?.message || "").trim().split("\n").slice(-3).join(" | ");
    throw new Error(`ffmpeg gagal (${r.status}): ${tail}`);
  }
}
function split_video(input, chunks, dir) {
  const files = [];
  for (const c of chunks) {
    const file = path5.join(dir, `chunk_${String(c.index).padStart(3, "0")}.mp4`);
    run_ffmpeg([
      "-y",
      "-loglevel",
      "error",
      "-ss",
      c.start.toFixed(3),
      "-i",
      input,
      "-t",
      c.duration.toFixed(3),
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      "18",
      "-c:a",
      "aac",
      "-b:a",
      "128k",
      "-movflags",
      "+faststart",
      file
    ]);
    files.push(file);
  }
  return files;
}
function concat_video(files, out) {
  const list = path5.join(path5.dirname(files[0]), "concat.txt");
  fs8.writeFileSync(list, files.map((f) => `file '${path5.resolve(f).replace(/\\/g, "/")}'`).join("\n"));
  fs8.mkdirSync(path5.dirname(path5.resolve(out)), { recursive: true });
  run_ffmpeg([
    "-y",
    "-loglevel",
    "error",
    "-f",
    "concat",
    "-safe",
    "0",
    "-i",
    list,
    "-c",
    "copy",
    "-movflags",
    "+faststart",
    out
  ]);
  return out;
}
async function pool(items, limit, worker) {
  const results = new Array(items.length);
  let next = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const i = next;
      next += 1;
      results[i] = await worker(items[i], i);
    }
  });
  await Promise.all(runners);
  return results;
}
function default_uhd_output(input) {
  const dir = path5.dirname(input);
  const ext = path5.extname(input) || ".mp4";
  return path5.join(dir, `${path5.basename(input, path5.extname(input))}.aiuhd${ext}`);
}
async function run_uhd(input, {
  chunk = DEFAULT_CHUNK_SECONDS,
  jobs = DEFAULT_JOBS,
  out,
  keep_temp = false,
  dry_run = false,
  ...run_opts2
} = {}) {
  if (!ffmpeg_available()) {
    throw new Error(`ffmpeg tidak ditemukan (set FFMPEG=/path/ke/ffmpeg): ${ffmpeg_bin()}`);
  }
  const facts = read_facts(input);
  if (facts.kind !== "video") throw new Error(`ai-uhd-video hanya untuk video: ${input}`);
  if (!(facts.duration > 0)) throw new Error(`durasi video tidak terbaca: ${input}`);
  const chunks = plan_chunks(facts.duration, chunk);
  const output = out || default_uhd_output(input);
  if (dry_run) {
    return {
      dryRun: true,
      input,
      output,
      durationMs: facts.duration,
      chunks: chunks.map((c) => ({ index: c.index, start: c.start, end: c.end, duration: c.duration }))
    };
  }
  const temp = fs8.mkdtempSync(path5.join(os.tmpdir(), "wink-uhd-"));
  console.log(`split ${input} (${(facts.duration / 1e3).toFixed(1)}s) -> ${chunks.length} chunk @ ${chunks[0].duration.toFixed(2)}s`);
  const parts = split_video(input, chunks, temp);
  const results = await pool(parts, Math.max(1, Number(jobs) || 1), async (part, i) => {
    const c = chunks[i];
    const part_out = path5.join(temp, `up_${String(i).padStart(3, "0")}.mp4`);
    console.log(`${yellow(`[chunk ${i + 1}/${parts.length}]`)} ${c.start.toFixed(2)}s-${c.end.toFixed(2)}s ${dim(path5.basename(part))}`);
    try {
      const plan = build_plan({ input: part, feature: "ai-uhd-video", out: part_out });
      const res = await run_plan(plan, Object.assign({}, run_opts2, { json: false, quiet: true }));
      if (!res.saved) {
        console.log(`${yellow(`[chunk ${i + 1}/${parts.length}]`)} GAGAL unduh: ${res.downloadError}`);
        return { ok: false, error: res.downloadError, url: res.url, i };
      }
      console.log(`${yellow(`[chunk ${i + 1}/${parts.length}]`)} OK ${res.saved} (${Math.round(res.elapsedMs / 1e3)}s)`);
      return { ok: true, saved: res.saved, i };
    } catch (err) {
      console.log(`${yellow(`[chunk ${i + 1}/${parts.length}]`)} GAGAL: ${err.message}`);
      return { ok: false, error: err.message, i };
    }
  });
  const failed = results.filter((r) => !r.ok);
  if (failed.length) {
    const kept = temp;
    throw new Error(`${failed.length}/${results.length} chunk gagal; file sementara disimpan di ${kept}`);
  }
  const merged = concat_video(results.map((r) => r.saved), output);
  const bytes = fs8.statSync(merged).size;
  if (!keep_temp) fs8.rmSync(temp, { recursive: true, force: true });
  else console.log(`temp: ${temp}`);
  return { ok: true, input, output: merged, bytes, chunks: chunks.length, results };
}

// src/selftest.js
import fs9 from "node:fs";
import os2 from "node:os";
import path6 from "node:path";

// src/args.js
var BOOLEAN = /* @__PURE__ */ new Set(["json", "dry-run", "help", "yes", "verbose", "no-download", "keep-temp"]);
function parse_args(argv) {
  const positionals = [];
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--") {
      positionals.push(...argv.slice(i + 1));
      break;
    }
    if (!arg.startsWith("--")) {
      positionals.push(arg);
      continue;
    }
    const eq = arg.indexOf("=");
    const key = (eq === -1 ? arg.slice(2) : arg.slice(2, eq)).trim();
    if (!key) throw new Error(`flag kosong: ${arg}`);
    let value;
    if (eq !== -1) {
      value = arg.slice(eq + 1);
    } else if (BOOLEAN.has(key) || argv[i + 1] && argv[i + 1].startsWith("--")) {
      value = true;
    } else {
      value = argv[i + 1];
      i += 1;
    }
    if (value === void 0) throw new Error(`flag --${key} butuh nilai`);
    if (flags[key] === void 0) flags[key] = value;
    else if (Array.isArray(flags[key])) flags[key].push(value);
    else flags[key] = [flags[key], value];
  }
  return { positionals, flags };
}

// src/selftest.js
var PNG_1X1 = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64"
);
function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}
function check(name, fn) {
  try {
    fn();
    console.log(`${green("PASS")} ${name}`);
    return true;
  } catch (err) {
    console.log(`${red("FAIL")} ${name}: ${err.message}`);
    return false;
  }
}
function selftest() {
  const checks = [];
  checks.push(check("katalog berisi banyak fitur", () => {
    assert(catalog().length >= 20, `hanya ${catalog().length} fitur`);
  }));
  checks.push(check('alias "super" resolve ke super-res', () => {
    const f = resolveFeature("super");
    assert(f.key === "super-res" && f.type === "6", `dapat ${f.key}/${f.type}`);
  }));
  checks.push(check("gear 4k super-res -> sr_mode 3", () => {
    const f = resolveFeature("super-res", { gear: "4k" });
    assert(f.params.sr_mode === "3", `sr_mode ${f.params.sr_mode}`);
  }));
  checks.push(check("inspectMedia membaca PNG dari buffer", () => {
    const info = inspectMedia(PNG_1X1);
    assert(info && info.width === 1 && info.height === 1, "dimensi salah");
    assert(info.kind === "photo", `kind ${info.kind}`);
  }));
  checks.push(check("mediaFields foto tidak menambah field durasi", () => {
    const fields = mediaFields(PNG_1X1, "photo");
    assert(!("duration" in fields) && !("fps" in fields), JSON.stringify(fields));
  }));
  checks.push(check("media_kind_of memetakan ekstensi", () => {
    assert(media_kind_of("a.mp4") === "video", "mp4");
    assert(media_kind_of("a.jpg") === "photo", "jpg");
    assert(media_kind_of("a.txt") === null, "txt");
  }));
  checks.push(check("parse_args membaca flag dan posisi", () => {
    const { positionals, flags } = parse_args(["run", "super-res", "x.jpg", "--gear", "4k", "--dry-run"]);
    assert(positionals.join(",") === "run,super-res,x.jpg", positionals.join(","));
    assert(flags.gear === "4k" && flags["dry-run"] === true, JSON.stringify(flags));
  }));
  checks.push(check("default_output menaruh tag sebelum ekstensi", () => {
    const out = default_output(path6.join("a", "b.png"), "hd2");
    assert(out.endsWith("b.hd2.png"), out);
  }));
  checks.push(check("build_plan berjalan tanpa jaringan", () => {
    const dir = fs9.mkdtempSync(path6.join(os2.tmpdir(), "wink-selftest-"));
    try {
      const file = path6.join(dir, "x.png");
      fs9.writeFileSync(file, PNG_1X1);
      const plan = build_plan({ input: file, feature: "quality-hd" });
      assert(plan.meta.media === "photo", plan.meta.media);
      assert(plan.output.endsWith("x.quality-hd.png"), plan.output);
      assert(plan.delivery_preview && typeof plan.delivery_preview === "object", "preview kosong");
    } finally {
      fs9.rmSync(dir, { recursive: true, force: true });
    }
  }));
  checks.push(check("build_plan menolak fitur video untuk foto", () => {
    const dir = fs9.mkdtempSync(path6.join(os2.tmpdir(), "wink-selftest-"));
    try {
      const file = path6.join(dir, "x.png");
      fs9.writeFileSync(file, PNG_1X1);
      let threw = false;
      try {
        build_plan({ input: file, feature: "denoise-video" });
      } catch {
        threw = true;
      }
      assert(threw, "seharusnya melempar error");
    } finally {
      fs9.rmSync(dir, { recursive: true, force: true });
    }
  }));
  checks.push(check("table menyusun kolom", () => {
    const out = table(["a", "bb"], [["1", "2"]]);
    assert(out.split("\n").length === 3, out);
  }));
  checks.push(check("probe_timing membaca moof/trun fMP4", () => {
    const box = (type, ...parts) => {
      const body = Buffer.concat(parts);
      const head = Buffer.alloc(8);
      head.writeUInt32BE(8 + body.length, 0);
      head.write(type, 4, "ascii");
      return Buffer.concat([head, body]);
    };
    const u32 = (...v) => {
      const b = Buffer.alloc(v.length * 4);
      v.forEach((x, i) => b.writeUInt32BE(x >>> 0, i * 4));
      return b;
    };
    const ftyp = box("ftyp", Buffer.from("isom"), u32(512));
    const moov = box(
      "moov",
      box("mvhd", u32(0, 0, 0, 1e3, 0)),
      box("trak", box("tkhd", u32(0, 0, 0, 1)), box("mdia", box("mdhd", u32(0, 0, 0, 1e3, 0)))),
      box("mvex", box("trex", u32(0, 1, 1, 40, 0, 0)))
    );
    const moof = box(
      "moof",
      box("mfhd", u32(0, 1)),
      box("traf", box("tfhd", u32(8, 1, 40)), box("trun", u32(0, 25)))
    );
    const t = probe_timing(Buffer.concat([ftyp, moov, moof]));
    assert(t && t.duration === 1e3 && t.frames === 25 && t.fps === 25, JSON.stringify(t));
  }));
  return checks.every(Boolean);
}

// src/cli.js
var HELP = `wink - seluruh katalog fitur AI Wink tanpa akun atau VIP

pemakaian:
  wink list [--media photo|video] [--json]
  wink info <file...>
  wink run <feature> <file...> [--gear 4k] [--out path] [--dry-run] [--json]
  wink hd <file...> [--level 1-4] [--out path] [--dry-run]
  wink uhd <file...> [--chunk 1.9] [--jobs 3] [--out path] [--dry-run]
  wink batch <dir> --feature <nama> [--out dir] [--limit n] [--dry-run] [--report file]
  wink selftest

opsi umum:
  --poll-ms N      interval polling
  --timeout-ms N   batas tunggu per tugas
  --no-download    jangan unduh hasil, tampilkan URL saja
  --download-attempts N   percobaan unduh ulang (default 5, resume otomatis)
  --download-idle-ms N    batas diam saat unduh sebelum dianggap macet (default 60000)
  --gid ID         pakai device id tamu tertentu
  --json           keluaran mesin

contoh:
  wink list --media photo
  wink run super-res foto.jpg --gear 4k --out hasil.jpg
  wink hd klip.mp4 --level 2
  wink uhd klip.mp4 --out klip-1440p.mp4
  wink batch ./video --feature denoise-video --out ./bersih`;
function run_opts(flags) {
  return {
    quiet: Boolean(flags.quiet),
    json: Boolean(flags.json),
    poll_ms: flags["poll-ms"],
    timeout_ms: flags["timeout-ms"],
    download: !flags["no-download"],
    download_idle_ms: flags["download-idle-ms"],
    download_attempts: flags["download-attempts"],
    gid: flags.gid
  };
}
function target_path(out, input, multiple) {
  if (!out) return void 0;
  if (!multiple) return out;
  fs10.mkdirSync(out, { recursive: true });
  return path7.join(out, path7.basename(input));
}
function print_plan(plan, as_json) {
  if (as_json) {
    console.log(JSON.stringify(plan, null, 2));
    return;
  }
  const f = plan.facts || {};
  console.log(bold(`${plan.meta.title} (${plan.meta.key}, tipe ${plan.meta.type}, ${plan.meta.media})`));
  console.log(`  input  : ${plan.input}`);
  console.log(`  media  : ${f.kind} ${f.width || "?"}x${f.height || "?"} ${f.mime || ""}`.trimEnd());
  console.log(`  output : ${plan.output}`);
  console.log(`  opsi   : ${JSON.stringify(plan.options)}`);
  console.log(dim(`  preview: ${JSON.stringify(plan.delivery_preview)}`));
}
function report(res) {
  const size = res.bytes ? human_size(res.bytes) : "-";
  const secs = Math.round(res.elapsedMs / 1e3);
  if (res.saved) {
    console.log(`${green("OK")} ${res.feature} -> ${res.saved} (${size}, ${secs}s)`);
    return;
  }
  console.log(`${green("OK")} ${res.feature} -> ${res.url || "(tanpa url)"} (${secs}s)`);
  if (res.downloadError) {
    console.log(yellow(`  unduh gagal: ${res.downloadError}`));
    console.log(dim(`  simpan manual: curl -L -o "${res.output}" "${res.url}"`));
  } else if (!res.saved) {
    console.log(dim(`  belum diunduh, simpan manual: curl -L -o "${res.output}" "${res.url}"`));
  }
}
function cmd_list(flags) {
  const list = features_for(flags.media);
  if (flags.json) {
    console.log(JSON.stringify(list, null, 2));
    return 0;
  }
  const rows = list.map((f) => [
    f.key,
    f.media,
    f.title,
    f.gears ? Object.keys(f.gears).join("/") : "-"
  ]);
  console.log(table(["feature", "media", "judul", "gear"], rows));
  console.log(dim(`${list.length} fitur. pakai: wink run <feature> <file>`));
  return 0;
}
function cmd_info(files, flags) {
  if (!files.length) throw new Error("pakai: info <file...>");
  const rows = files.map((file) => {
    const f = read_facts(file);
    return [
      file,
      f.kind,
      `${f.width || "?"}x${f.height || "?"}`,
      f.mime || "-",
      f.duration != null ? `${(f.duration / 1e3).toFixed(1)}s` : "-"
    ];
  });
  if (flags.json) {
    console.log(JSON.stringify(rows, null, 2));
    return 0;
  }
  console.log(table(["file", "jenis", "ukuran", "mime", "durasi"], rows));
  return 0;
}
async function cmd_run(rest, flags) {
  const [feature, ...files] = rest;
  if (!feature || !files.length) {
    throw new Error("pakai: run <feature> <file...> [--gear 4k] [--out path] [--dry-run]");
  }
  const multiple = files.length > 1;
  const results = [];
  for (const file of files) {
    const plan = build_plan({
      input: file,
      feature,
      gear: flags.gear,
      params: flags.params,
      out: target_path(flags.out, file, multiple)
    });
    if (flags["dry-run"]) {
      print_plan(plan, Boolean(flags.json));
      continue;
    }
    if (!flags.json) print_plan(plan, false);
    const res = await run_plan(plan, run_opts(flags));
    results.push(res);
    if (!flags.json) report(res);
  }
  if (flags.json && results.length) console.log(JSON.stringify(results, null, 2));
  return 0;
}
async function cmd_hd(rest, flags) {
  const files = rest;
  if (!files.length) throw new Error(`pakai: hd <file...> [--level ${HD_LEVELS.join("|")}] [--out path] [--dry-run]`);
  const multiple = files.length > 1;
  const results = [];
  for (const file of files) {
    const plan = build_plan({
      input: file,
      level: flags.level,
      out: target_path(flags.out, file, multiple)
    });
    if (flags["dry-run"]) {
      print_plan(plan, Boolean(flags.json));
      continue;
    }
    if (!flags.json) print_plan(plan, false);
    const res = await run_plan(plan, run_opts(flags));
    results.push(res);
    if (!flags.json) report(res);
  }
  if (flags.json && results.length) console.log(JSON.stringify(results, null, 2));
  return 0;
}
async function cmd_uhd(rest, flags) {
  if (!rest.length) {
    throw new Error("pakai: uhd <video...> [--chunk 1.9] [--jobs 3] [--out path] [--dry-run]");
  }
  const multiple = rest.length > 1;
  const results = [];
  for (const file of rest) {
    const out = flags.out ? target_path(flags.out, file, multiple) : void 0;
    const res = await run_uhd(file, Object.assign({
      chunk: Number(flags.chunk || DEFAULT_CHUNK_SECONDS),
      jobs: Number(flags.jobs || DEFAULT_JOBS),
      out,
      dry_run: Boolean(flags["dry-run"]),
      keep_temp: Boolean(flags["keep-temp"])
    }, run_opts(flags)));
    if (flags["dry-run"]) {
      if (flags.json) console.log(JSON.stringify(res, null, 2));
      else {
        console.log(bold(`${file} -> ${res.output} (${(res.durationMs / 1e3).toFixed(1)}s, ${res.chunks.length} chunk)`));
        for (const c of res.chunks) {
          console.log(`  #${c.index + 1} ${c.start.toFixed(2)}s-${c.end.toFixed(2)}s  (${c.duration.toFixed(2)}s)`);
        }
      }
      continue;
    }
    results.push(res);
    if (!flags.json) {
      console.log(`${green("OK")} uhd -> ${res.output} (${human_size(res.bytes)}, ${res.chunks} chunk)`);
    }
  }
  if (flags.json && results.length) console.log(JSON.stringify(results, null, 2));
  return 0;
}
async function cmd_batch(rest, flags) {
  const [dir] = rest;
  if (!dir || !flags.feature) {
    throw new Error("pakai: batch <dir> --feature <nama> [--out dir] [--limit n] [--dry-run] [--report file]");
  }
  const results = await run_batch({
    dir,
    feature: flags.feature,
    kind: flags.media,
    out_dir: flags.out,
    limit: flags.limit,
    dry_run: Boolean(flags["dry-run"]),
    ...run_opts(flags)
  });
  const ok = results.filter((r) => r.ok).length;
  console.log(`${ok}/${results.length} selesai`);
  if (flags.report) {
    fs10.writeFileSync(flags.report, JSON.stringify(results, null, 2));
    console.log(`laporan: ${flags.report}`);
  }
  return results.every((r) => r.ok) ? 0 : 1;
}
async function main(argv) {
  const { positionals, flags } = parse_args(argv);
  const [command, ...rest] = positionals;
  if (!command || command === "help" || flags.help) {
    console.log(HELP);
    return 0;
  }
  switch (command) {
    case "list":
      return cmd_list(flags);
    case "info":
      return cmd_info(rest, flags);
    case "run":
      return cmd_run(rest, flags);
    case "hd":
      return cmd_hd(rest, flags);
    case "uhd":
      return cmd_uhd(rest, flags);
    case "batch":
      return cmd_batch(rest, flags);
    case "selftest":
      return selftest() ? 0 : 1;
    default:
      throw new Error(`perintah tidak dikenal: ${command} (coba: wink help)`);
  }
}
var is_main = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (is_main) {
  main(process.argv.slice(2)).then((code) => {
    process.exitCode = code;
  }).catch((err) => {
    console.error(red("error: ") + (process.env.WINK_DEBUG ? err.stack : err.message));
    process.exitCode = 1;
  });
}
export {
  HELP,
  cmd_batch,
  cmd_hd,
  cmd_info,
  cmd_list,
  cmd_run,
  cmd_uhd,
  main,
  report,
  target_path
};
