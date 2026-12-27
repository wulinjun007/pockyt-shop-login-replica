/* Pockyt Shop login page — local front-end replica.
 *
 * Everything in this file runs entirely in the browser. Credentials and codes
 * typed into the forms are only kept in memory for local validation and are
 * never sent to a server. Third-party sign-in and e-mail delivery are
 * represented by local demo dialogs.
 */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------ */
  /* Static assets                                                             */
  /* ------------------------------------------------------------------------ */

  var LOGO = "static/images/assets/pockyt-shop.svg";
  var ICONS = {
    globe: "static/images/assets/icons/globe.svg",
    eyeOff: "static/images/assets/icons/eye-off.svg",
    eyeOn: "static/images/assets/icons/eye-on.svg",
    clear: "static/images/assets/icons/clear.svg",
    powered: "static/images/assets/icons/powered.svg"
  };
  var OAUTH_ICONS = {
    wechat: "static/images/assets/icons/oauth-wechat.svg",
    alipay: "static/images/assets/icons/oauth-alipay.svg",
    google: "static/images/assets/icons/oauth-google.svg",
    apple: "static/images/assets/icons/oauth-apple.svg"
  };
  var DESKTOP_OAUTH_ORDER = ["wechat", "alipay", "google", "apple"];
  var MOBILE_OAUTH_ORDER = ["google", "apple", "wechat", "alipay"];

  /* ------------------------------------------------------------------------ */
  /* Copy                                                                      */
  /* ------------------------------------------------------------------------ */

  var PWD_RULE_ZH =
    "10～32 个字符，需包含大写字母、小写字母、数字与半角符号(!@#$%^&*()_+-=[]{};':\\|,.<>?/.)";
  var PWD_RULE_EN =
    "10–32 characters, with uppercase, lowercase, number and half-width symbol(!@#$%^&*()_+-=[]{};':\\|,.<>?/.)";

  var I18N = {
    zh: {
      htmlLang: "zh-CN",
      titles: { login: "登录", register: "注册 PockytShop 账号" },
      header: { login: "登录 / 注册", searchPh: "搜索礼卡名称，全部地区" },
      brand: {
        title1: "全球礼品卡",
        title2: "即时到账",
        sub: "正品保障 · 超值折扣 · 快速发货 · 轻松查询"
      },
      login: {
        cardTitle: "登录",
        emailPh: "账号邮箱",
        pwdPhDesktop: "登录密码",
        pwdPhMobile: "密码",
        btn: "登录",
        loggingIn: "登录中…",
        forgot: "忘记密码？",
        noAccountReg: "还没有账号？注册",
        noAccountGoReg: "还没有账号？去注册",
        otherWays: "其他方式登录",
        oauth: "第三方授权登录",
        oauthWechat: "微信扫码",
        oauthAlipay: "支付宝",
        oauthGoogle: "Google",
        oauthApple: "Apple",
        agreePrefix: "登录即表示同意",
        terms: "《条款和条件》",
        privacy: "《隐私政策》",
        agreeAnd: "与",
        emailRequired: "请输入账号邮箱",
        emailInvalid: "请输入有效的邮箱地址",
        pwdRequired: "请输入登录密码"
      },
      footer: {
        benefits: ["安全保障", "超值折扣", "快速发货", "轻松查询"],
        cols: [
          { title: "购物", links: ["卡包", "我的收藏", "Pockyt 余额", "账号与安全"] },
          { title: "帮助", links: ["联系客服", "常见问题", "防诈骗提醒"] },
          { title: "条款", links: ["条款和条件", "隐私政策", "退款政策"] }
        ],
        followTitle: "关注我们",
        apps: ["支付宝小程序", "微信公众号", "小红书"],
        site: "shop.pockyt.io",
        poweredBy: "Powered by",
        poweredName: "Pockyt",
        copyright: "© 2026 Pockyt 保留所有权利。",
        disclaimer: "请通过官方渠道购买，谨防仿冒站点"
      },
      forgot: {
        title: "重设密码",
        subTitle: "验证邮箱后即可设置新密码",
        emailPh: "Pockyt 账号邮箱",
        newPwd: "新密码",
        confirmPwd: "确认新密码",
        pwdRule: PWD_RULE_ZH,
        emailCodePh: "6 位验证码",
        getCode: "获取验证码",
        resendCountdown: "{n}s",
        btnSubmit: "重设密码",
        emailRequired: "请输入账号邮箱",
        emailInvalid: "请输入有效的邮箱地址",
        pwdRequired: "请输入新密码",
        pwdRuleInvalid: "密码不符合规则",
        pwdMismatch: "两次输入的密码不一致",
        codeRequired: "请输入 6 位验证码",
        getCodeFirst: "请先获取邮箱验证码",
        success: "密码已重设，请用新密码登录"
      },
      register: {
        title: "注册 PockytShop 账号",
        subTitle: "填写姓名与邮箱，注册成功后即可购卡",
        verifyTitle: "邮箱验证",
        lastName: "姓氏",
        firstName: "名字",
        emailPh: "you@example.com",
        pwdPh: "设置密码",
        pwdConfirmPh: "确认密码",
        pwdRule: PWD_RULE_ZH,
        agreePrefix: "我已阅读并同意",
        terms: "《条款和条件》",
        privacy: "《隐私政策》",
        agreeAnd: "与",
        btnNext: "下一步 · 获取验证码",
        btnFinish: "完成注册并继续",
        loading: "加载中…",
        backLogin: "返回登录",
        backEdit: "返回修改",
        codePh: "6 位验证码",
        resend: "重新发送",
        resendCountdown: "{n}s",
        codeSentTo: "验证码已发送至 {email}",
        lastNameRequired: "请填写姓氏",
        firstNameRequired: "请填写名字",
        emailRequired: "请输入邮箱地址",
        emailInvalid: "请输入有效的邮箱地址",
        pwdRequired: "请输入密码",
        pwdRuleInvalid: "密码不符合规则",
        pwdMismatch: "两次输入的密码不一致",
        agreeCheck: "请先阅读并同意条款",
        getCodeFirst: "请先获取邮箱验证码",
        codeRequired: "请输入 6 位验证码",
        success: "注册完成"
      },
      docs: {
        terms: {
          title: "条款和条件",
          updated: "最后更新：2026 年 6 月 1 日（演示文本）",
          html:
            "<h3>演示说明</h3><p>本页面是用于界面与交互研究的前端复刻演示，并非 Pockyt 官方站点，也不代表 Pockyt 提供任何服务或承诺。</p>" +
            "<h3>服务范围</h3><p>本地演示仅展示登录、注册、找回密码及第三方登录入口的界面与前端校验流程，不会创建真实账号、订单或支付。</p>" +
            "<h3>账号与数据</h3><p>你在输入框中填写的内容只保存在当前浏览器内存中，不会被发送到任何服务器，也不会写入本地存储。</p>" +
            "<h3>使用规范</h3><ul><li>请勿将本演示用于冒充官方站点或收集他人信息。</li><li>如需购买礼品卡，请通过 Pockyt 官方渠道并核实网址。</li></ul>"
        },
        privacy: {
          title: "隐私政策",
          updated: "最后更新：2026 年 6 月 1 日（演示文本）",
          html:
            "<h3>信息收集</h3><p>本演示不收集、不传输、不存储任何个人信息。登录、注册、找回密码表单中的内容仅用于页面内的即时校验。</p>" +
            "<h3>本地存储</h3><p>浏览器仅使用 localStorage 记住你选择的界面语言，其中不包含账号或密码信息。</p>" +
            "<h3>第三方服务</h3><p>演示不会请求第三方登录、客服或统计服务。点击第三方登录入口只会打开本地说明弹窗。</p>" +
            "<h3>联系与删除</h3><p>清除浏览器站点数据即可移除本地保存的语言偏好。</p>"
        },
        refund: {
          title: "退款政策",
          updated: "演示文本",
          html:
            "<h3>演示说明</h3><p>以下内容仅为界面演示文本，不构成任何商家的退款政策或法律承诺。</p>" +
            "<h3>礼品卡性质</h3><p>数字礼品卡通常属于一经发放即不可撤销的商品。实际退款与换货规则以购买渠道的正式条款为准。</p>" +
            "<h3>未收到卡片</h3><p>如在真实购买中遇到未发货或卡片异常，请保留订单号并通过官方客服渠道处理。</p>"
        },
        scam: {
          title: "防诈骗提醒",
          html:
            "<h3>防诈骗提醒</h3><ul><li>只通过官方渠道购买礼品卡，仔细核对网址与收款方。</li><li>任何人以“解冻账户”“验证身份”“刷单返利”等理由要求你购买礼品卡并发送卡密，都是高风险诈骗信号。</li><li>不要向他人透露礼品卡卡号、密码、验证码或订单截图。</li><li>本演示不会索要密码、验证码或支付信息。</li></ul>"
        },
        faq: {
          title: "常见问题",
          html:
            "<h3>这是官方站点吗？</h3><p>不是。这是本地前端复刻演示，与 Pockyt 官方无关。</p>" +
            "<h3>登录会发送我的账号吗？</h3><p>不会。所有输入仅用于本地页面校验，不会离开当前浏览器。</p>" +
            "<h3>第三方登录为什么打不开？</h3><p>演示环境未接入任何第三方登录服务，点击后会展示本地说明和装饰二维码。</p>" +
            "<h3>支持哪些屏幕尺寸？</h3><p>桌面端（≥768px）使用宽屏登录页，移动端（&lt;768px）使用移动登录页，并会随窗口宽度切换。</p>"
        }
      },
      demo: {
        codeSent: "验证码已发送（本地演示验证码：123456）",
        oauthSub: "本地复刻演示环境未接入真实第三方登录，二维码仅作展示。",
        qrHint: "请使用对应 App 扫码（演示二维码，不可扫描）",
        oauthTitles: {
          wechat: "微信扫码登录",
          alipay: "支付宝登录",
          google: "Google 登录",
          apple: "Apple 登录"
        },
        close: "关闭",
        loginSuccess: "登录成功（本地演示，账号信息未离开当前浏览器）",
        registerSuccess: "注册完成（本地演示，未创建真实账号）",
        featureSoon: "「{name}」页面未包含在本次本地复刻中。",
        contactSoon: "联系客服功能在本地演示中未接入。",
        searchSoon: "搜索页面未包含在本次本地复刻中。",
        homeSoon: "本地复刻仅包含登录与注册页面，首页未包含。",
        back: "当前已在登录页。"
      }
    },

    en: {
      htmlLang: "en",
      titles: { login: "Sign In", register: "Create your PockytShop account" },
      header: { login: "Sign In / Sign Up", searchPh: "Search card names, all regions" },
      brand: {
        title1: "Global gift cards",
        title2: "Delivered instantly",
        sub: "Authentic cards · Great rates · Fast delivery · Easy tracking"
      },
      login: {
        cardTitle: "Sign in",
        emailPh: "Account email",
        pwdPhDesktop: "Sign-in password",
        pwdPhMobile: "Password",
        btn: "Sign in",
        loggingIn: "Signing in…",
        forgot: "Forgot password?",
        noAccountReg: "Don't have an account? Sign up",
        noAccountGoReg: "Don't have an account? Sign up",
        otherWays: "Other ways to sign in",
        oauth: "Sign in with a third party",
        oauthWechat: "WeChat QR",
        oauthAlipay: "Alipay",
        oauthGoogle: "Google",
        oauthApple: "Apple",
        agreePrefix: "By signing in you agree to the",
        terms: "Terms & Conditions",
        privacy: "Privacy Policy",
        agreeAnd: "and",
        emailRequired: "Please enter your account email",
        emailInvalid: "Please enter a valid email address",
        pwdRequired: "Please enter your password"
      },
      footer: {
        benefits: ["Secure", "Great rates", "Instant delivery", "Easy lookup"],
        cols: [
          { title: "Shop", links: ["Wallet", "My Favorites", "Pockyt Balance", "Account & Security"] },
          { title: "Help", links: ["Contact support", "FAQ", "Scam alert"] },
          { title: "Terms", links: ["Terms & Conditions", "Privacy Policy", "Refund policy"] }
        ],
        followTitle: "Follow us",
        apps: ["Alipay mini program", "WeChat official account", "Xiaohongshu"],
        site: "shop.pockyt.io",
        poweredBy: "Powered by",
        poweredName: "Pockyt",
        copyright: "© 2026 Pockyt. All rights reserved.",
        disclaimer: "Please buy through official channels and beware of counterfeit sites"
      },
      forgot: {
        title: "Reset password",
        subTitle: "Verify your email to set a new password",
        emailPh: "Pockyt account email",
        newPwd: "New password",
        confirmPwd: "Confirm new password",
        pwdRule: PWD_RULE_EN,
        emailCodePh: "Email verification code",
        getCode: "Get code",
        resendCountdown: "{n}s",
        btnSubmit: "Reset password",
        emailRequired: "Please enter your account email",
        emailInvalid: "Please enter a valid email address",
        pwdRequired: "Please enter the new password",
        pwdRuleInvalid: "Password does not meet the requirements",
        pwdMismatch: "Passwords do not match",
        codeRequired: "Please enter the 6-digit code",
        getCodeFirst: "Please get the email verification code first",
        success: "Password reset. Please log in with the new password."
      },
      register: {
        title: "Create your PockytShop account",
        subTitle: "Enter your name and email to create your account",
        verifyTitle: "Mailbox Verification",
        lastName: "Last name",
        firstName: "First name",
        emailPh: "you@example.com",
        pwdPh: "Password",
        pwdConfirmPh: "Confirm password",
        pwdRule: PWD_RULE_EN,
        agreePrefix: "I have read and agree to the",
        terms: "Terms & Conditions",
        privacy: "Privacy Policy",
        agreeAnd: "and",
        btnNext: "Next · Get verification code",
        btnFinish: "Finish sign-up & continue",
        loading: "Loading…",
        backLogin: "Back to sign-in",
        backEdit: "Go back & edit",
        codePh: "6-digit code",
        resend: "Resend",
        resendCountdown: "{n}s",
        codeSentTo: "Verification code sent to {email}",
        lastNameRequired: "Please enter your last name",
        firstNameRequired: "Please enter your first name",
        emailRequired: "Please enter your email",
        emailInvalid: "Please enter a valid email address",
        pwdRequired: "Please enter your password",
        pwdRuleInvalid: "Password does not meet the requirements",
        pwdMismatch: "Passwords do not match",
        agreeCheck: "Please read and agree to the terms first",
        getCodeFirst: "Please get the email verification code first",
        codeRequired: "Please enter the 6-digit code",
        success: "Account created."
      },
      docs: {
        terms: {
          title: "Terms & Conditions",
          updated: "Last updated: June 1, 2026 (demo text)",
          html:
            "<h3>About this demo</h3><p>This page is a front-end replica built for interface and interaction research. It is not an official Pockyt site and does not represent any service or commitment from Pockyt.</p>" +
            "<h3>Scope</h3><p>This local demo only presents the interface and client-side validation for sign-in, sign-up, password reset and third-party sign-in entry points. It does not create real accounts, orders or payments.</p>" +
            "<h3>Accounts and data</h3><p>Anything typed into the form fields stays in the memory of this browser tab. It is never sent to a server or written to local storage.</p>" +
            "<h3>Fair use</h3><ul><li>Do not use this demo to impersonate an official site or collect information from others.</li><li>To buy gift cards, use Pockyt's official channels and verify the address first.</li></ul>"
        },
        privacy: {
          title: "Privacy Policy",
          updated: "Last updated: June 1, 2026 (demo text)",
          html:
            "<h3>Information we collect</h3><p>This demo does not collect, transmit or store personal information. Form values are used only for in-page validation.</p>" +
            "<h3>Local storage</h3><p>The browser only uses localStorage to remember your interface language, and never stores account names or passwords there.</p>" +
            "<h3>Third-party services</h3><p>The demo does not call third-party sign-in, support or analytics services. Choosing a third-party sign-in option only opens a local information dialog.</p>" +
            "<h3>Removing data</h3><p>Clear this site's browser data to remove the saved language preference.</p>"
        },
        refund: {
          title: "Refund policy",
          updated: "Demo text",
          html:
            "<h3>About this demo</h3><p>The text below is interface placeholder copy. It is not a merchant's refund policy or a legal commitment.</p>" +
            "<h3>Gift card nature</h3><p>Digital gift cards are generally non-refundable once issued. The actual refund and exchange rules are governed by the official terms of the purchase channel.</p>" +
            "<h3>Missing cards</h3><p>If a real purchase is not delivered or the card is faulty, keep the order number and contact the official support channel.</p>"
        },
        scam: {
          title: "Scam alert",
          html:
            "<h3>Scam alert</h3><ul><li>Buy gift cards only through official channels and double-check the address and recipient.</li><li>Anyone asking you to buy gift cards and send them the codes to “unlock an account”, “verify identity” or “earn rewards” is using a high-risk scam pattern.</li><li>Never share gift card numbers, PINs, verification codes or order screenshots.</li><li>This demo will never ask for your password, verification code or payment details.</li></ul>"
        },
        faq: {
          title: "FAQ",
          html:
            "<h3>Is this the official site?</h3><p>No. This is a local front-end replica for study and is not affiliated with Pockyt.</p>" +
            "<h3>Does signing in send my account details?</h3><p>No. Every input is validated locally and never leaves this browser tab.</p>" +
            "<h3>Why don't third-party sign-in buttons open the provider?</h3><p>The demo is not connected to any third-party sign-in service. Choosing one opens a local notice with a decorative QR code.</p>" +
            "<h3>Which screen sizes are supported?</h3><p>Desktop widths (768px and up) use the wide sign-in layout; narrower widths use the mobile layout. The layout switches when the window is resized.</p>"
        }
      },
      demo: {
        codeSent: "Verification code sent (local demo code: 123456)",
        oauthSub: "This local replica is not connected to third-party sign-in. The QR code is decorative.",
        qrHint: "Scan with the matching app (demo code — not scannable)",
        oauthTitles: {
          wechat: "Sign in with WeChat",
          alipay: "Sign in with Alipay",
          google: "Sign in with Google",
          apple: "Sign in with Apple"
        },
        close: "Close",
        loginSuccess: "Signed in (local demo — your credentials never leave this browser)",
        registerSuccess: "Account created (local demo — no real account was created)",
        featureSoon: "The “{name}” page is not part of this local replica.",
        contactSoon: "Customer support is not connected in this local demo.",
        searchSoon: "The search page is not part of this local replica.",
        homeSoon: "This local replica only includes the sign-in and sign-up pages.",
        back: "You're already on the sign-in page."
      }
    }
  };

  var FOOTER_LINK_KEYS = [
    ["wallet", "favorites", "balance", "account"],
    ["contact", "faq", "scam"],
    ["terms", "privacy", "refund"]
  ];
  var FOOTER_LINK_TYPES = {
    wallet: { type: "toast", page: true },
    favorites: { type: "toast", page: true },
    balance: { type: "toast", page: true },
    account: { type: "toast", page: true },
    contact: { type: "toast", key: "contactSoon" },
    faq: { type: "doc", doc: "faq" },
    scam: { type: "doc", doc: "scam" },
    terms: { type: "doc", doc: "terms" },
    privacy: { type: "doc", doc: "privacy" },
    refund: { type: "doc", doc: "refund" }
  };

  /* ------------------------------------------------------------------------ */
  /* State                                                                     */
  /* ------------------------------------------------------------------------ */

  function readStoredLang() {
    try {
      var value = window.localStorage.getItem("pk_demo_lang");
      return value === "en" ? "en" : "zh";
    } catch (err) {
      return "zh";
    }
  }

  function storeLang(lang) {
    try {
      window.localStorage.setItem("pk_demo_lang", lang);
    } catch (err) {
      /* Storage can be unavailable in private or file:// contexts. */
    }
  }

  function makeLoginState() {
    return {
      email: "",
      password: "",
      showPwd: false,
      errors: {},
      loading: false
    };
  }

  function makeForgotState() {
    return {
      email: "",
      pwd: "",
      pwd2: "",
      code: "",
      showPwd: false,
      showPwd2: false,
      errors: {},
      loading: false,
      sent: false,
      countdown: 0
    };
  }

  function makeRegisterState() {
    return {
      step: 1,
      last: "",
      first: "",
      email: "",
      pwd: "",
      pwd2: "",
      code: "",
      agree: false,
      showPwd: false,
      showPwd2: false,
      errors: {},
      loading: false,
      sent: false,
      countdown: 0
    };
  }

  function parseRoute() {
    var hash = window.location.hash || "";
    if (hash.indexOf("#/pages/register") === 0) return "register";
    if (hash.indexOf("#/pages/login") === 0) return "login";
    return "login";
  }

  var state = {
    lang: readStoredLang(),
    isDesktop: window.innerWidth >= 768,
    route: parseRoute(),
    modal: null, // null | { type: "forgot" } | { type: "doc", doc } | { type: "qr", provider }
    login: makeLoginState(),
    forgot: makeForgotState(),
    register: makeRegisterState()
  };

  var countdownTimer = null;
  var toastTimer = null;

  function T() {
    return I18N[state.lang];
  }

  /* ------------------------------------------------------------------------ */
  /* Small helpers                                                             */
  /* ------------------------------------------------------------------------ */

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
  }

  function isValidPassword(value) {
    var v = String(value || "");
    return (
      v.length >= 10 &&
      v.length <= 32 &&
      /[A-Z]/.test(v) &&
      /[a-z]/.test(v) &&
      /[0-9]/.test(v) &&
      /[!@#$%^&*()_+\-=\[\]{};':\\|,.<>?/]/.test(v)
    );
  }

  function replacePlaceholders(template, values) {
    return String(template).replace(/\{(\w+)\}/g, function (match, key) {
      return Object.prototype.hasOwnProperty.call(values, key) ? values[key] : match;
    });
  }

  function showToast(text, duration) {
    var el = document.getElementById("pk-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "pk-toast";
      el.className = "pk-toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = text;
    // Restart the entrance transition even when a toast is already visible.
    el.classList.remove("pk-toast--show");
    void el.offsetWidth;
    el.classList.add("pk-toast--show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      el.classList.remove("pk-toast--show");
    }, typeof duration === "number" ? duration : 2800);
  }

  /* ------------------------------------------------------------------------ */
  /* HTML builders — shared chrome                                             */
  /* ------------------------------------------------------------------------ */

  function headerHTML(t) {
    return (
      '<taro-view-core class="hd">' +
      '<taro-view-core class="hd__top pk-container">' +
      '<taro-view-core class="hd__logo" data-action="logo" role="button" tabindex="0" aria-label="Pockyt Shop">' +
      '<taro-image-core class="hd__logo-img" aria-label="Pockyt Shop"><img class="taro-img__mode-aspectfit" src="' +
      LOGO +
      '" alt=""></taro-image-core>' +
      "</taro-view-core>" +
      '<taro-view-core class="hd__center">' +
      '<taro-view-core class="sb" data-action="focus-search">' +
      '<taro-view-core class="sb__icon"></taro-view-core>' +
      '<taro-input-core class="sb__input"><input class="weui-input" type="search" placeholder="' +
      esc(t.header.searchPh) +
      '" maxlength="64" aria-label="' +
      esc(t.header.searchPh) +
      '" autocomplete="off"></taro-input-core>' +
      "</taro-view-core>" +
      "</taro-view-core>" +
      '<taro-view-core class="hd__right">' +
      '<taro-view-core class="hd__lang" data-action="toggle-lang" role="button" tabindex="0" aria-label="Switch language">' +
      '<taro-image-core class="hd__lang-ico"><img class="taro-img__mode-aspectfit" src="' +
      ICONS.globe +
      '" alt=""></taro-image-core>' +
      '<taro-text-core class="hd__lang-t">' +
      (state.lang === "zh" ? "中" : "EN") +
      "</taro-text-core>" +
      "</taro-view-core>" +
      '<taro-view-core class="hd__login" data-action="go-login" role="button" tabindex="0">' +
      esc(t.header.login) +
      "</taro-view-core>" +
      "</taro-view-core>" +
      "</taro-view-core>" +
      "</taro-view-core>"
    );
  }

  function authIconHTML(provider, className) {
    return (
      '<taro-image-core class="' +
      className +
      '"><img class="taro-img__mode-aspectfit" src="' +
      OAUTH_ICONS[provider] +
      '" alt=""></taro-image-core>'
    );
  }

  function footerHTML(t) {
    var f = t.footer;
    var cols = f.cols
      .map(function (col, ci) {
        return (
          '<taro-view-core class="ft__col"><taro-text-core class="ft__col-title">' +
          esc(col.title) +
          "</taro-text-core>" +
          col.links
            .map(function (label, li) {
              return (
                '<taro-text-core class="ft__link" data-action="footer-link" data-key="' +
                FOOTER_LINK_KEYS[ci][li] +
                '" role="button" tabindex="0">' +
                esc(label) +
                "</taro-text-core>"
              );
            })
            .join("") +
          "</taro-view-core>"
        );
      })
      .join("");

    var qrFiles = ["miniAlipay.png", "wechat.png", "redbook.jpg"];
    var apps = f.apps
      .map(function (label, i) {
        return (
          '<taro-view-core class="ft__app">' +
          '<taro-view-core class="ft__qr"><taro-image-core class="ft__qr-img"><img class="taro-img__mode-aspectfit" src="static/images/assets/' +
          qrFiles[i] +
          '" alt="' +
          esc(label) +
          '"></taro-image-core></taro-view-core>' +
          '<taro-text-core class="ft__app-label">' +
          esc(label) +
          "</taro-text-core>" +
          "</taro-view-core>"
        );
      })
      .join("");

    return (
      '<taro-view-core class="ft">' +
      '<taro-view-core class="pk-container ft__top">' +
      '<taro-view-core class="ft__brand">' +
      '<taro-view-core class="ft__brand-head"><taro-image-core class="ft__logo" aria-label="Pockyt Shop"><img class="taro-img__mode-aspectfit" src="' +
      LOGO +
      '" alt=""></taro-image-core></taro-view-core>' +
      '<taro-view-core class="ft__benefits">' +
      f.benefits
        .map(function (b) {
          return '<taro-text-core class="ft__benefit">' + esc(b) + "</taro-text-core>";
        })
        .join("") +
      "</taro-view-core>" +
      '<taro-text-core class="ft__site" data-action="open-site" role="link" tabindex="0">' +
      esc(f.site) +
      "</taro-text-core>" +
      "</taro-view-core>" +
      cols +
      '<taro-view-core class="ft__col">' +
      '<taro-text-core class="ft__col-title">' +
      esc(f.followTitle) +
      "</taro-text-core>" +
      '<taro-view-core class="ft__apps">' +
      apps +
      "</taro-view-core>" +
      "</taro-view-core>" +
      "</taro-view-core>" +
      '<taro-view-core class="ft__bar">' +
      '<taro-view-core class="pk-container ft__copy">' +
      '<taro-view-core class="ft__powered">' +
      "<taro-text-core>" +
      esc(f.poweredBy) +
      "</taro-text-core>" +
      '<a class="ft__powered-link" href="https://pockyt.io/" target="_blank" rel="noopener noreferrer">' +
      '<taro-image-core class=""><img class="taro-img__mode-aspectfit" src="' +
      ICONS.powered +
      '" alt=""></taro-image-core>' +
      '<taro-text-core class="ft__powered-name">' +
      esc(f.poweredName) +
      "</taro-text-core>" +
      "</a>" +
      "</taro-view-core>" +
      "<taro-text-core>" +
      esc(f.copyright) +
      "</taro-text-core>" +
      '<taro-text-core class="ft__disclaimer">' +
      esc(f.disclaimer) +
      "</taro-text-core>" +
      "</taro-view-core>" +
      "</taro-view-core>" +
      "</taro-view-core>"
    );
  }

  /* ------------------------------------------------------------------------ */
  /* HTML builders — inputs                                                    */
  /* ------------------------------------------------------------------------ */

  function inputWrapHTML(o) {
    var value = o.value == null ? "" : String(o.value);
    var wrapClass = "pk-input pk-input--medium" + (o.error ? " pk-input--error" : "");
    var attrs = [
      'id="' + esc(o.id) + '"',
      'class="weui-input"',
      'type="' + esc(o.type || "text") + '"',
      'placeholder="' + esc(o.placeholder || "") + '"',
      'aria-label="' + esc(o.placeholder || "") + '"',
      'autocomplete="off"',
      'autocapitalize="off"',
      'spellcheck="false"'
    ];
    if (o.maxlength) attrs.push('maxlength="' + esc(o.maxlength) + '"');
    if (o.inputmode) attrs.push('inputmode="' + esc(o.inputmode) + '"');
    if (o.clearable) attrs.push('data-clearable="1"');
    if (value !== "") attrs.push('value="' + esc(value) + '"');

    var clearBtn = "";
    if (o.clearable && value !== "") {
      clearBtn =
        '<taro-view-core class="pk-input__clear" data-action="clear-input" data-target="' +
        esc(o.id) +
        '" role="button" tabindex="0" aria-label="Clear"><taro-image-core class="pk-input__clear-ico"><img class="taro-img__mode-aspectfit" src="' +
        ICONS.clear +
        '" alt=""></taro-image-core></taro-view-core>';
    }

    var eyeBtn = "";
    if (o.eye) {
      eyeBtn =
        '<taro-view-core class="pk-input__eye" data-action="toggle-password" data-target="' +
        esc(o.id) +
        '" role="button" tabindex="0" aria-label="Show or hide password"><taro-image-core class="pk-input__eye-ico"><img class="taro-img__mode-aspectfit" src="' +
        (o.show ? ICONS.eyeOn : ICONS.eyeOff) +
        '" alt=""></taro-image-core></taro-view-core>';
    }

    var err =
      o.error && o.errorText !== false
        ? '<taro-view-core class="pk-input__err-msg"><taro-text-core>' +
          esc(o.error) +
          "</taro-text-core></taro-view-core>"
        : "";

    return (
      '<taro-view-core class="pk-input-wrap">' +
      '<taro-view-core class="' +
      wrapClass +
      '">' +
      '<taro-input-core class="pk-input__inner" placeholder-class="pk-input__ph"><input ' +
      attrs.join(" ") +
      "></taro-input-core>" +
      clearBtn +
      eyeBtn +
      "</taro-view-core>" +
      err +
      "</taro-view-core>"
    );
  }

  /* ------------------------------------------------------------------------ */
  /* HTML builders — login page                                                */
  /* ------------------------------------------------------------------------ */

  function loginFormHTML(t, desktop) {
    var l = state.login;
    var emailInput = inputWrapHTML({
      id: "login-email",
      type: "text",
      placeholder: t.login.emailPh,
      value: l.email,
      error: l.errors.email,
      clearable: true
    });
    var pwdInput = inputWrapHTML({
      id: "login-password",
      type: l.showPwd ? "text" : "password",
      placeholder: desktop ? t.login.pwdPhDesktop : t.login.pwdPhMobile,
      value: l.password,
      error: l.errors.password,
      eye: true,
      show: l.showPwd
    });
    return { emailInput: emailInput, pwdInput: pwdInput };
  }

  function oauthButtonsHTML(t, order, desktop) {
    return order
      .map(function (provider) {
        var labelKey = {
          wechat: "oauthWechat",
          alipay: "oauthAlipay",
          google: "oauthGoogle",
          apple: "oauthApple"
        }[provider];
        if (desktop) {
          return (
            '<taro-view-core class="lgw__oauth" data-action="open-oauth" data-provider="' +
            provider +
            '" role="button" tabindex="0" aria-label="' +
            esc(t.login[labelKey]) +
            '">' +
            authIconHTML(provider, "lgw__oauth-brand") +
            '<taro-text-core class="lgw__oauth-label">' +
            esc(t.login[labelKey]) +
            "</taro-text-core>" +
            "</taro-view-core>"
          );
        }
        return (
          '<taro-view-core class="lg__oauth" data-action="open-oauth" data-provider="' +
          provider +
          '" role="button" tabindex="0" aria-label="' +
          esc(t.login[labelKey]) +
          '">' +
          authIconHTML(provider, "lg__oauth-brand") +
          "</taro-view-core>"
        );
      })
      .join("");
  }

  function loginDesktopHTML() {
    var t = T();
    var l = state.login;
    var inputs = loginFormHTML(t, true);
    return (
      '<taro-view-core class="ph-login">' +
      '<taro-view-core class="pk-shell lgw">' +
      '<taro-view-core class="lgw__bg"></taro-view-core>' +
      headerHTML(t) +
      '<taro-view-core class="lgw__body pk-container pk-shell__body">' +
      '<taro-view-core class="lgw__brand">' +
      '<taro-view-core class="lgw__t">' +
      esc(t.brand.title1) +
      "<br>" +
      esc(t.brand.title2) +
      "</taro-view-core>" +
      '<taro-view-core class="lgw__sub">' +
      esc(t.brand.sub) +
      "</taro-view-core>" +
      '<taro-view-core class="lgw__art">' +
      '<taro-image-core class="lgw__float lgw__float--a"><img class="taro-img__mode-aspectfit" src="static/images/assets/login/card-amazon.png" alt=""></taro-image-core>' +
      '<taro-image-core class="lgw__float lgw__float--b"><img class="taro-img__mode-aspectfit" src="static/images/assets/login/card-xbox.png" alt=""></taro-image-core>' +
      '<taro-image-core class="lgw__float lgw__float--c"><img class="taro-img__mode-aspectfit" src="static/images/assets/login/card-apple.png" alt=""></taro-image-core>' +
      "</taro-view-core>" +
      "</taro-view-core>" +
      '<taro-view-core class="lgw__card">' +
      '<taro-view-core class="lgw__card-title">' +
      esc(t.login.cardTitle) +
      "</taro-view-core>" +
      '<taro-view-core class="lgw__form">' +
      inputs.emailInput +
      inputs.pwdInput +
      "</taro-view-core>" +
      '<taro-view-core class="lgw__cf-widget"></taro-view-core>' +
      '<taro-view-core class="lgw__btn' +
      (l.loading ? " lgw__btn--off" : "") +
      '" data-action="login-submit" role="button" tabindex="0"><taro-text-core>' +
      esc(l.loading ? t.login.loggingIn : t.login.btn) +
      "</taro-text-core></taro-view-core>" +
      '<taro-view-core class="lgw__links">' +
      '<taro-text-core class="lgw__link" data-action="open-forgot" role="button" tabindex="0">' +
      esc(t.login.forgot) +
      "</taro-text-core>" +
      '<taro-text-core class="lgw__link lgw__link--reg" data-action="go-register" role="button" tabindex="0">' +
      esc(t.login.noAccountReg) +
      "</taro-text-core>" +
      "</taro-view-core>" +
      '<taro-view-core class="lgw__divider"><taro-text-core>' +
      esc(t.login.otherWays) +
      "</taro-text-core></taro-view-core>" +
      '<taro-view-core class="lgw__oauths">' +
      oauthButtonsHTML(t, DESKTOP_OAUTH_ORDER, true) +
      "</taro-view-core>" +
      "</taro-view-core>" +
      "</taro-view-core>" +
      footerHTML(t) +
      "</taro-view-core>" +
      "</taro-view-core>"
    );
  }

  function loginMobileHTML() {
    var t = T();
    var l = state.login;
    var inputs = loginFormHTML(t, false);
    return (
      '<taro-view-core class="ph-login">' +
      '<taro-view-core class="lg">' +
      '<taro-view-core class="pk-mnav pk-mnav--bare">' +
      '<taro-view-core class="pk-mnav__back" data-action="mobile-back" role="button" tabindex="0" aria-label="Back"><taro-view-core class="pk-mnav__arrow" aria-hidden="true"></taro-view-core></taro-view-core>' +
      '<taro-text-core class="pk-mnav__title">' +
      esc(t.login.cardTitle) +
      "</taro-text-core>" +
      '<taro-view-core class="pk-mnav__sp" style="width: 64px;"></taro-view-core>' +
      "</taro-view-core>" +
      '<taro-view-core class="lg__card">' +
      '<taro-view-core style="display: flex; flex-direction: column; gap: 12px; margin-top: 18px;">' +
      inputs.emailInput +
      inputs.pwdInput +
      "</taro-view-core>" +
      '<taro-view-core class="lg__cf-widget"></taro-view-core>' +
      '<taro-view-core class="lg__btn' +
      (l.loading ? " lg__btn--off" : "") +
      '" data-action="login-submit" role="button" tabindex="0"><taro-text-core>' +
      esc(l.loading ? t.login.loggingIn : t.login.btn) +
      "</taro-text-core></taro-view-core>" +
      '<taro-view-core class="lg__terms">' +
      "<taro-text-core>" +
      esc(t.login.agreePrefix) +
      "</taro-text-core>" +
      '<taro-text-core class="lg__terms-link" data-action="open-doc" data-doc="terms" role="button" tabindex="0">' +
      esc(t.login.terms) +
      "</taro-text-core>" +
      "<taro-text-core>" +
      esc(t.login.agreeAnd) +
      "</taro-text-core>" +
      '<taro-text-core class="lg__terms-link" data-action="open-doc" data-doc="privacy" role="button" tabindex="0">' +
      esc(t.login.privacy) +
      "</taro-text-core>" +
      "</taro-view-core>" +
      '<taro-view-core class="lg__links">' +
      '<taro-text-core class="lg__link" data-action="go-register" role="button" tabindex="0">' +
      esc(t.login.noAccountGoReg) +
      "</taro-text-core>" +
      '<taro-text-core class="lg__link lg__link--reg" data-action="open-forgot" role="button" tabindex="0">' +
      esc(t.login.forgot) +
      "</taro-text-core>" +
      "</taro-view-core>" +
      '<taro-view-core class="lg__divider"><taro-text-core>' +
      esc(t.login.oauth) +
      "</taro-text-core></taro-view-core>" +
      '<taro-view-core class="lg__oauths">' +
      oauthButtonsHTML(t, MOBILE_OAUTH_ORDER, false) +
      "</taro-view-core>" +
      "</taro-view-core>" +
      "</taro-view-core>" +
      "</taro-view-core>"
    );
  }

  /* ------------------------------------------------------------------------ */
  /* HTML builders — register page                                             */
  /* ------------------------------------------------------------------------ */

  function isRegisterReady() {
    var r = state.register;
    return (
      !!r.last.trim() &&
      !!r.first.trim() &&
      isValidEmail(r.email) &&
      isValidPassword(r.pwd) &&
      r.pwd === r.pwd2 &&
      r.agree === true
    );
  }

  function registerCardHTML(t) {
    var r = state.register;
    if (r.step === 2) {
      return (
        '<taro-view-core class="rg__card rg__verify-card">' +
        '<taro-view-core class="rg__title">' +
        esc(t.register.verifyTitle) +
        "</taro-view-core>" +
        '<taro-text-core class="rg__sent">' +
        esc(
          replacePlaceholders(t.register.codeSentTo, {
            email: r.email.trim()
          })
        ) +
        "</taro-text-core>" +
        '<taro-view-core class="rg__code-row">' +
        '<taro-view-core class="rg__code-input">' +
        inputWrapHTML({
          id: "reg-code",
          type: "text",
          placeholder: t.register.codePh,
          value: r.code,
          maxlength: 6,
          inputmode: "numeric"
        }) +
        "</taro-view-core>" +
        '<taro-view-core class="rg__resend' +
        (r.countdown > 0 ? " rg__resend--off" : "") +
        '" data-action="reg-resend" data-role="reg-resend" role="button" tabindex="0"><taro-text-core>' +
        esc(
          r.countdown > 0
            ? replacePlaceholders(t.register.resendCountdown, { n: r.countdown })
            : t.register.resend
        ) +
        "</taro-text-core></taro-view-core>" +
        "</taro-view-core>" +
        (r.errors.code
          ? '<taro-view-core class="rg__rule rg__rule--err">' +
            esc(r.errors.code) +
            "</taro-view-core>"
          : "") +
        '<taro-view-core class="rg__btn' +
        (r.loading ? " rg__btn--off" : "") +
        '" data-action="reg-finish" role="button" tabindex="0"><taro-text-core>' +
        esc(r.loading ? t.register.loading : t.register.btnFinish) +
        "</taro-text-core></taro-view-core>" +
        '<taro-view-core class="rg__back-link" data-action="reg-back-edit" role="button" tabindex="0">' +
        esc(t.register.backEdit) +
        "</taro-view-core>" +
        "</taro-view-core>"
      );
    }

    var ready = isRegisterReady();
    return (
      '<taro-view-core class="rg__card">' +
      '<taro-view-core class="rg__title">' +
      esc(t.register.title) +
      "</taro-view-core>" +
      '<taro-view-core class="rg__sub">' +
      esc(t.register.subTitle) +
      "</taro-view-core>" +
      '<taro-view-core class="rg__row2">' +
      '<taro-view-core class="rg__row2-item">' +
      inputWrapHTML({
        id: "reg-last",
        type: "text",
        placeholder: t.register.lastName,
        value: r.last,
        error: r.errors.last
      }) +
      "</taro-view-core>" +
      '<taro-view-core class="rg__row2-item">' +
      inputWrapHTML({
        id: "reg-first",
        type: "text",
        placeholder: t.register.firstName,
        value: r.first,
        error: r.errors.first
      }) +
      "</taro-view-core>" +
      "</taro-view-core>" +
      '<taro-view-core class="rg__field">' +
      inputWrapHTML({
        id: "reg-email",
        type: "text",
        placeholder: t.register.emailPh,
        value: r.email,
        error: r.errors.email
      }) +
      "</taro-view-core>" +
      '<taro-view-core class="rg__field">' +
      inputWrapHTML({
        id: "reg-pwd",
        type: r.showPwd ? "text" : "password",
        placeholder: t.register.pwdPh,
        value: r.pwd,
        error: r.errors.pwd,
        eye: true,
        show: r.showPwd
      }) +
      "</taro-view-core>" +
      '<taro-view-core class="rg__field">' +
      inputWrapHTML({
        id: "reg-pwd2",
        type: r.showPwd2 ? "text" : "password",
        placeholder: t.register.pwdConfirmPh,
        value: r.pwd2,
        error: r.errors.pwd2,
        eye: true,
        show: r.showPwd2
      }) +
      "</taro-view-core>" +
      '<taro-view-core class="rg__rule">' +
      esc(t.register.pwdRule) +
      "</taro-view-core>" +
      '<taro-view-core class="rg__agree" data-action="toggle-agree" role="checkbox" aria-checked="' +
      (r.agree ? "true" : "false") +
      '" tabindex="0">' +
      '<taro-view-core class="rg__agree-box' +
      (r.agree ? " rg__agree-box--on" : "") +
      '">' +
      (r.agree ? "✓" : "") +
      "</taro-view-core>" +
      '<taro-text-core class="rg__agree-text"><taro-text-core>' +
      esc(t.register.agreePrefix) +
      '</taro-text-core><taro-text-core class="rg__agree-link" data-action="open-doc" data-doc="terms" role="button" tabindex="0">' +
      esc(t.register.terms) +
      "</taro-text-core><taro-text-core>" +
      esc(t.register.agreeAnd) +
      '</taro-text-core><taro-text-core class="rg__agree-link" data-action="open-doc" data-doc="privacy" role="button" tabindex="0">' +
      esc(t.register.privacy) +
      "</taro-text-core></taro-text-core>" +
      "</taro-view-core>" +
      (r.errors.agree
        ? '<taro-view-core class="rg__rule rg__rule--err">' +
          esc(r.errors.agree) +
          "</taro-view-core>"
        : "") +
      '<taro-view-core class="rg__cf-widget"></taro-view-core>' +
      '<taro-view-core class="rg__btn' +
      (ready ? "" : " rg__btn--pending") +
      (r.loading ? " rg__btn--off" : "") +
      '" data-action="reg-next" role="button" tabindex="0"><taro-text-core>' +
      esc(r.loading ? t.register.loading : t.register.btnNext) +
      "</taro-text-core></taro-view-core>" +
      "</taro-view-core>"
    );
  }

  function registerDesktopHTML() {
    var t = T();
    return (
      '<taro-view-core class="ph-login">' +
      '<taro-view-core class="pk-shell">' +
      '<taro-view-core class="pk-top">' +
      headerHTML(t) +
      "</taro-view-core>" +
      '<taro-view-core class="pk-container">' +
      '<taro-view-core class="pk-back pk-back--desktop" data-action="go-login" role="button" tabindex="0">‹ ' +
      esc(t.register.backLogin) +
      "</taro-view-core>" +
      "</taro-view-core>" +
      '<taro-view-core class="rg pk-shell__body">' +
      registerCardHTML(t) +
      "</taro-view-core>" +
      footerHTML(t) +
      "</taro-view-core>" +
      "</taro-view-core>"
    );
  }

  function registerMobileHTML() {
    var t = T();
    var title = state.register.step === 2 ? t.register.verifyTitle : t.register.title;
    return (
      '<taro-view-core class="ph-login">' +
      '<taro-view-core class="lg rg-mobile">' +
      '<taro-view-core class="pk-mnav pk-mnav--bare">' +
      '<taro-view-core class="pk-mnav__back" data-action="mobile-back" role="button" tabindex="0" aria-label="Back"><taro-view-core class="pk-mnav__arrow" aria-hidden="true"></taro-view-core></taro-view-core>' +
      '<taro-text-core class="pk-mnav__title">' +
      esc(title) +
      "</taro-text-core>" +
      '<taro-view-core class="pk-mnav__sp" style="width: 64px;"></taro-view-core>' +
      "</taro-view-core>" +
      '<taro-view-core class="rg pk-shell__body">' +
      registerCardHTML(t) +
      "</taro-view-core>" +
      "</taro-view-core>" +
      "</taro-view-core>"
    );
  }

  /* ------------------------------------------------------------------------ */
  /* HTML builders — modals                                                    */
  /* ------------------------------------------------------------------------ */

  function forgotModalHTML() {
    var t = T();
    var f = state.forgot;
    var web = state.isDesktop;
    var resendLabel =
      f.countdown > 0
        ? replacePlaceholders(t.forgot.resendCountdown, { n: f.countdown })
        : t.forgot.getCode;

    return (
      '<taro-view-core class="rpm' +
      (web ? " rpm--web" : "") +
      '" data-modal="forgot" role="dialog" aria-modal="true" aria-label="' +
      esc(t.forgot.title) +
      '">' +
      '<taro-view-core class="rpm__mask" data-action="close-modal"></taro-view-core>' +
      '<taro-view-core class="rpm__panel">' +
      '<taro-view-core class="rpm__close" data-action="close-modal" role="button" tabindex="0" aria-label="Close"><taro-text-core class="rpm__close-x">×</taro-text-core></taro-view-core>' +
      '<taro-text-core class="rpm__title">' +
      esc(t.forgot.title) +
      "</taro-text-core>" +
      '<taro-text-core class="rpm__sub">' +
      esc(t.forgot.subTitle) +
      "</taro-text-core>" +
      '<taro-view-core class="rpm__field rpm__field--email">' +
      inputWrapHTML({
        id: "forgot-email",
        type: "text",
        placeholder: t.forgot.emailPh,
        value: f.email,
        error: f.errors.email
      }) +
      "</taro-view-core>" +
      '<taro-view-core class="rpm__field">' +
      inputWrapHTML({
        id: "forgot-pwd",
        type: f.showPwd ? "text" : "password",
        placeholder: t.forgot.newPwd,
        value: f.pwd,
        error: f.errors.pwd,
        eye: true,
        show: f.showPwd
      }) +
      "</taro-view-core>" +
      '<taro-view-core class="rpm__field">' +
      inputWrapHTML({
        id: "forgot-pwd2",
        type: f.showPwd2 ? "text" : "password",
        placeholder: t.forgot.confirmPwd,
        value: f.pwd2,
        error: f.errors.pwd2,
        eye: true,
        show: f.showPwd2
      }) +
      "</taro-view-core>" +
      '<taro-view-core class="rpm__rule">' +
      esc(t.forgot.pwdRule) +
      "</taro-view-core>" +
      '<taro-view-core class="rpm__code-row">' +
      '<taro-view-core class="rpm__code-input">' +
      inputWrapHTML({
        id: "forgot-code",
        type: "text",
        placeholder: t.forgot.emailCodePh,
        value: f.code,
        maxlength: 6,
        inputmode: "numeric"
      }) +
      "</taro-view-core>" +
      '<taro-view-core class="rpm__resend' +
      (f.countdown > 0 ? " rpm__resend--off" : "") +
      '" data-action="forgot-send-code" data-role="forgot-resend" role="button" tabindex="0"><taro-text-core>' +
      esc(resendLabel) +
      "</taro-text-core></taro-view-core>" +
      "</taro-view-core>" +
      (f.errors.code
        ? '<taro-view-core class="rpm__rule rpm__rule--err">' +
          esc(f.errors.code) +
          "</taro-view-core>"
        : "") +
      '<taro-view-core class="rpm__cf-widget"></taro-view-core>' +
      '<taro-view-core class="rpm__btn' +
      (f.loading ? " rpm__btn--off" : "") +
      '" data-action="forgot-submit" role="button" tabindex="0"><taro-text-core>' +
      esc(t.forgot.btnSubmit) +
      "</taro-text-core></taro-view-core>" +
      "</taro-view-core>" +
      "</taro-view-core>"
    );
  }

  function docModalHTML() {
    var t = T();
    var doc = t.docs[state.modal.doc] || t.docs.terms;
    return (
      '<taro-view-core class="lgm doc-modal" data-modal="doc" role="dialog" aria-modal="true" aria-label="' +
      esc(doc.title) +
      '">' +
      '<taro-view-core class="lgm__mask" data-action="close-modal"></taro-view-core>' +
      '<taro-view-core class="lgm__card">' +
      '<taro-view-core class="lgm__head">' +
      '<taro-text-core class="lgm__title">' +
      esc(doc.title) +
      "</taro-text-core>" +
      '<taro-view-core class="lgm__close" data-action="close-modal" role="button" tabindex="0" aria-label="Close"><taro-image-core class="lgm__close-ico"><img class="taro-img__mode-aspectfit" src="' +
      ICONS.clear +
      '" alt=""></taro-image-core></taro-view-core>' +
      "</taro-view-core>" +
      (doc.updated
        ? '<taro-view-core class="doc-updated">' + esc(doc.updated) + "</taro-view-core>"
        : "") +
      '<taro-view-core class="doc-body">' +
      doc.html +
      "</taro-view-core>" +
      "</taro-view-core>" +
      "</taro-view-core>"
    );
  }

  function fakeQrSvg(seedText) {
    var n = 25;
    var grid = [];
    var y;
    var x;
    for (y = 0; y < n; y++) {
      grid[y] = [];
      for (x = 0; x < n; x++) grid[y][x] = 0;
    }

    var seed = 2166136261;
    for (var i = 0; i < seedText.length; i++) {
      seed ^= seedText.charCodeAt(i);
      seed = Math.imul(seed, 16777619);
    }
    function rand() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    }

    function placeFinder(ox, oy) {
      for (var dy = -1; dy <= 7; dy++) {
        for (var dx = -1; dx <= 7; dx++) {
          var xx = ox + dx;
          var yy = oy + dy;
          if (xx < 0 || yy < 0 || xx >= n || yy >= n) continue;
          if (dx === -1 || dy === -1 || dx === 7 || dy === 7) {
            grid[yy][xx] = 0;
            continue;
          }
          var border = dx === 0 || dx === 6 || dy === 0 || dy === 6;
          var core = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
          grid[yy][xx] = border || core ? 1 : 0;
        }
      }
    }

    placeFinder(0, 0);
    placeFinder(n - 7, 0);
    placeFinder(0, n - 7);

    for (y = 0; y < n; y++) {
      for (x = 0; x < n; x++) {
        var inFinder =
          (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
        if (inFinder) continue;
        if (x === 6 || y === 6) {
          grid[y][x] = (x + y) % 2 === 0 ? 1 : 0;
          continue;
        }
        grid[y][x] = rand() > 0.53 ? 1 : 0;
      }
    }

    var d = "";
    for (y = 0; y < n; y++) {
      for (x = 0; x < n; x++) {
        if (grid[y][x]) d += "M" + x + " " + y + "h1v1h-1z";
      }
    }
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
      n +
      " " +
      n +
      '" shape-rendering="crispEdges" role="img" aria-label="Demo QR code"><rect width="' +
      n +
      '" height="' +
      n +
      '" fill="#fff"/><path d="' +
      d +
      '" fill="#101820"/></svg>'
    );
  }

  function qrModalHTML() {
    var t = T();
    var provider = state.modal.provider || "wechat";
    var title = t.demo.oauthTitles[provider] || t.demo.oauthTitles.wechat;
    return (
      '<taro-view-core class="qm demo-qr" data-modal="qr" role="dialog" aria-modal="true" aria-label="' +
      esc(title) +
      '">' +
      '<taro-view-core class="qm__mask" data-action="close-modal"></taro-view-core>' +
      '<taro-view-core class="qm__panel">' +
      '<taro-text-core class="qm__title">' +
      esc(title) +
      "</taro-text-core>" +
      '<taro-text-core class="qm__sub">' +
      esc(t.demo.oauthSub) +
      "</taro-text-core>" +
      '<taro-view-core class="qm__qr">' +
      fakeQrSvg(provider) +
      "</taro-view-core>" +
      '<taro-text-core class="qm__qr-hint">' +
      esc(t.demo.qrHint) +
      "</taro-text-core>" +
      '<taro-text-core class="qm__close" data-action="close-modal" role="button" tabindex="0">' +
      esc(t.demo.close) +
      "</taro-text-core>" +
      "</taro-view-core>" +
      "</taro-view-core>"
    );
  }

  function modalHTML() {
    if (!state.modal) return "";
    if (state.modal.type === "forgot") return forgotModalHTML();
    if (state.modal.type === "doc") return docModalHTML();
    if (state.modal.type === "qr") return qrModalHTML();
    return "";
  }

  /* ------------------------------------------------------------------------ */
  /* Render                                                                    */
  /* ------------------------------------------------------------------------ */

  function updateDocumentTitle() {
    var t = T();
    if (state.route === "register") {
      document.title =
        state.register.step === 2 ? t.register.verifyTitle : t.titles.register;
    } else {
      document.title = t.titles.login;
    }
    document.documentElement.lang = t.htmlLang;
  }

  function render(options) {
    options = options || {};
    var page = document.getElementById("page");
    if (!page) return;

    var active = document.activeElement;
    var activeId =
      options.focusId !== undefined
        ? options.focusId
        : active && active.id && page.contains(active)
        ? active.id
        : null;
    var scrollTop = options.resetScroll ? 0 : page.scrollTop;

    var html;
    if (state.route === "register") {
      html = state.isDesktop ? registerDesktopHTML() : registerMobileHTML();
    } else {
      html = state.isDesktop ? loginDesktopHTML() : loginMobileHTML();
    }
    html += modalHTML();

    page.innerHTML = html;
    updateDocumentTitle();
    page.scrollTop = scrollTop;

    if (activeId) {
      var next = document.getElementById(activeId);
      if (next && typeof next.focus === "function") {
        try {
          next.focus({ preventScroll: true });
          if (typeof next.setSelectionRange === "function" && next.type !== "search") {
            var len = next.value.length;
            next.setSelectionRange(len, len);
          }
        } catch (err) {
          /* Focus restoration is best-effort only. */
        }
      }
    }

    ensureCountdownTimer();
  }

  /* ------------------------------------------------------------------------ */
  /* Countdowns                                                                */
  /* ------------------------------------------------------------------------ */

  function ensureCountdownTimer() {
    var active =
      (state.modal && state.modal.type === "forgot" && state.forgot.countdown > 0) ||
      (state.route === "register" &&
        state.register.step === 2 &&
        state.register.countdown > 0);
    if (!active || countdownTimer) return;

    countdownTimer = window.setInterval(function () {
      if (state.forgot.countdown > 0) state.forgot.countdown -= 1;
      if (state.register.countdown > 0) state.register.countdown -= 1;
      updateCountdownUI();
      if (state.forgot.countdown <= 0 && state.register.countdown <= 0) {
        window.clearInterval(countdownTimer);
        countdownTimer = null;
      }
    }, 1000);
  }

  function updateCountdownUI() {
    var t = T();

    if (state.modal && state.modal.type === "forgot") {
      var forgotBtn = document.querySelector('[data-role="forgot-resend"]');
      if (forgotBtn) {
        var f = state.forgot;
        forgotBtn.classList.toggle("rpm__resend--off", f.countdown > 0);
        var label = forgotBtn.querySelector("taro-text-core");
        if (label) {
          label.textContent =
            f.countdown > 0
              ? replacePlaceholders(t.forgot.resendCountdown, { n: f.countdown })
              : t.forgot.getCode;
        }
      }
    }

    if (state.route === "register" && state.register.step === 2) {
      var regBtn = document.querySelector('[data-role="reg-resend"]');
      if (regBtn) {
        var r = state.register;
        regBtn.classList.toggle("rg__resend--off", r.countdown > 0);
        var regLabel = regBtn.querySelector("taro-text-core");
        if (regLabel) {
          regLabel.textContent =
            r.countdown > 0
              ? replacePlaceholders(t.register.resendCountdown, { n: r.countdown })
              : t.register.resend;
        }
      }
    }
  }

  function stopCountdown() {
    if (countdownTimer) {
      window.clearInterval(countdownTimer);
      countdownTimer = null;
    }
  }

  /* ------------------------------------------------------------------------ */
  /* In-place input helpers                                                    */
  /* ------------------------------------------------------------------------ */

  var ERROR_KEYS = {
    "login-email": ["login", "email"],
    "login-password": ["login", "password"],
    "forgot-email": ["forgot", "email"],
    "forgot-pwd": ["forgot", "pwd"],
    "forgot-pwd2": ["forgot", "pwd2"],
    "forgot-code": ["forgot", "code"],
    "reg-last": ["register", "last"],
    "reg-first": ["register", "first"],
    "reg-email": ["register", "email"],
    "reg-pwd": ["register", "pwd"],
    "reg-pwd2": ["register", "pwd2"],
    "reg-code": ["register", "code"]
  };

  var FIELD_KEYS = {
    "login-email": ["login", "email"],
    "login-password": ["login", "password"],
    "forgot-email": ["forgot", "email"],
    "forgot-pwd": ["forgot", "pwd"],
    "forgot-pwd2": ["forgot", "pwd2"],
    "forgot-code": ["forgot", "code"],
    "reg-last": ["register", "last"],
    "reg-first": ["register", "first"],
    "reg-email": ["register", "email"],
    "reg-pwd": ["register", "pwd"],
    "reg-pwd2": ["register", "pwd2"],
    "reg-code": ["register", "code"]
  };

  function clearFieldError(input) {
    var spec = ERROR_KEYS[input.id];
    if (spec) delete state[spec[0]].errors[spec[1]];
    var wrap = input.closest(".pk-input");
    if (wrap) wrap.classList.remove("pk-input--error");
    var outer = input.closest(".pk-input-wrap");
    if (outer) {
      var msg = outer.querySelector(".pk-input__err-msg");
      if (msg) msg.remove();
    }
    if (input.id.startsWith("reg-")) {
      var regErrors = document.querySelector(".rg__rule--err");
      if (regErrors) regErrors.remove();
      delete state.register.errors.agree;
    }
  }

  function syncClearButton(input) {
    if (input.dataset.clearable !== "1") return;
    var wrap = input.closest(".pk-input");
    if (!wrap) return;
    var existing = wrap.querySelector(".pk-input__clear");
    var hasValue = input.value.length > 0;
    if (hasValue && !existing) {
      var btn = document.createElement("taro-view-core");
      btn.className = "pk-input__clear";
      btn.dataset.action = "clear-input";
      btn.dataset.target = input.id;
      btn.setAttribute("role", "button");
      btn.setAttribute("tabindex", "0");
      btn.setAttribute("aria-label", "Clear");
      btn.innerHTML =
        '<taro-image-core class="pk-input__clear-ico"><img class="taro-img__mode-aspectfit" src="' +
        ICONS.clear +
        '" alt=""></taro-image-core>';
      var eye = wrap.querySelector(".pk-input__eye");
      wrap.insertBefore(btn, eye || null);
    } else if (!hasValue && existing) {
      existing.remove();
    }
  }

  function updateRegisterButtonState() {
    var btn = document.querySelector('[data-action="reg-next"]');
    if (!btn) return;
    btn.classList.toggle("rg__btn--pending", !isRegisterReady());
  }

  /* ------------------------------------------------------------------------ */
  /* Actions — navigation & modals                                             */
  /* ------------------------------------------------------------------------ */

  function navigate(route) {
    var hash = route === "register" ? "#/pages/register/index" : "#/pages/login/index";
    try {
      window.sessionStorage.setItem("pk_demo_nav", "1");
    } catch (err) {
      /* ignore */
    }
    if (state.route === route && window.location.hash === hash) {
      state.modal = null;
      render({ resetScroll: true });
      return;
    }
    if (window.location.hash === hash) {
      onRouteChange();
      return;
    }
    window.location.hash = hash;
  }

  function onRouteChange() {
    state.route = parseRoute();
    state.modal = null;
    stopCountdown();
    state.login.errors = {};
    state.login.loading = false;
    if (state.route === "register") {
      state.register = makeRegisterState();
    } else {
      state.forgot = makeForgotState();
    }
    render({ resetScroll: true });
  }

  function closeModal() {
    if (!state.modal) return;
    if (state.modal.type === "forgot") {
      stopCountdown();
      state.forgot = makeForgotState();
    }
    state.modal = null;
    render();
  }

  function openForgotModal() {
    stopCountdown();
    state.forgot = makeForgotState();
    state.modal = { type: "forgot" };
    render();
  }

  function openDocModal(doc) {
    state.modal = { type: "doc", doc: doc };
    render();
  }

  function openOauthModal(provider) {
    state.modal = { type: "qr", provider: provider };
    render();
  }

  /* ------------------------------------------------------------------------ */
  /* Actions — login                                                           */
  /* ------------------------------------------------------------------------ */

  function handleLoginSubmit() {
    var l = state.login;
    if (l.loading) return;
    var t = T();
    var email = l.email.trim();
    var errors = {};
    if (!email) errors.email = t.login.emailRequired;
    else if (!isValidEmail(email)) errors.email = t.login.emailInvalid;
    if (!l.password) errors.password = t.login.pwdRequired;
    l.errors = errors;

    if (Object.keys(errors).length) {
      render();
      return;
    }

    l.loading = true;
    render();

    window.setTimeout(function () {
      if (state.route !== "login") return;
      state.login.loading = false;
      render();
      showToast(T().demo.loginSuccess);
    }, 800);
  }

  /* ------------------------------------------------------------------------ */
  /* Actions — forgot password                                                 */
  /* ------------------------------------------------------------------------ */

  function handleForgotSendCode() {
    var f = state.forgot;
    if (f.countdown > 0) return;
    var t = T();
    var errors = {};
    var email = f.email.trim();
    if (!email) errors.email = t.forgot.emailRequired;
    else if (!isValidEmail(email)) errors.email = t.forgot.emailInvalid;
    if (Object.keys(errors).length) {
      f.errors = Object.assign({}, f.errors, errors);
      render();
      return;
    }
    f.errors = {};
    f.sent = true;
    f.countdown = 60;
    render();
    showToast(t.demo.codeSent);
  }

  function handleForgotSubmit() {
    var f = state.forgot;
    if (f.loading) return;
    var t = T();
    var errors = {};
    var email = f.email.trim();

    if (!email) errors.email = t.forgot.emailRequired;
    else if (!isValidEmail(email)) errors.email = t.forgot.emailInvalid;

    if (!f.pwd) errors.pwd = t.forgot.pwdRequired;
    else if (!isValidPassword(f.pwd)) errors.pwd = t.forgot.pwdRuleInvalid;

    if (f.pwd !== f.pwd2) errors.pwd2 = t.forgot.pwdMismatch;

    if (!f.sent) errors.code = t.forgot.getCodeFirst;
    else if (!/^\d{6}$/.test(f.code.trim())) errors.code = t.forgot.codeRequired;

    f.errors = errors;
    if (Object.keys(errors).length) {
      render();
      return;
    }

    f.loading = true;
    render();

    window.setTimeout(function () {
      if (!state.modal || state.modal.type !== "forgot") return;
      stopCountdown();
      state.forgot = makeForgotState();
      state.modal = null;
      render();
      showToast(T().forgot.success);
    }, 700);
  }

  /* ------------------------------------------------------------------------ */
  /* Actions — register                                                        */
  /* ------------------------------------------------------------------------ */

  function handleRegisterNext() {
    var r = state.register;
    if (r.loading) return;
    var t = T();
    var errors = {};

    if (!r.last.trim()) errors.last = t.register.lastNameRequired;
    if (!r.first.trim()) errors.first = t.register.firstNameRequired;
    if (!r.email.trim()) errors.email = t.register.emailRequired;
    else if (!isValidEmail(r.email)) errors.email = t.register.emailInvalid;

    if (!r.pwd) errors.pwd = t.register.pwdRequired;
    else if (!isValidPassword(r.pwd)) errors.pwd = t.register.pwdRuleInvalid;
    if (r.pwd !== r.pwd2) errors.pwd2 = t.register.pwdMismatch;
    if (!r.agree) errors.agree = t.register.agreeCheck;

    r.errors = errors;
    if (Object.keys(errors).length) {
      render();
      return;
    }

    r.loading = true;
    render();

    window.setTimeout(function () {
      if (state.route !== "register" || state.register.step !== 1) return;
      state.register.loading = false;
      state.register.step = 2;
      state.register.sent = true;
      state.register.code = "";
      state.register.countdown = 60;
      state.register.errors = {};
      render();
      showToast(T().demo.codeSent);
    }, 650);
  }

  function handleRegResend() {
    var r = state.register;
    if (r.countdown > 0) return;
    r.sent = true;
    r.countdown = 60;
    r.errors = {};
    render();
    showToast(T().demo.codeSent);
  }

  function handleRegFinish() {
    var r = state.register;
    if (r.loading) return;
    var t = T();
    var errors = {};
    if (!r.sent) errors.code = t.register.getCodeFirst;
    else if (!/^\d{6}$/.test(r.code.trim())) errors.code = t.register.codeRequired;
    r.errors = errors;
    if (Object.keys(errors).length) {
      render();
      return;
    }

    r.loading = true;
    render();

    window.setTimeout(function () {
      if (state.route !== "register" || state.register.step !== 2) return;
      stopCountdown();
      state.register = makeRegisterState();
      showToast(T().demo.registerSuccess);
      navigate("login");
    }, 650);
  }

  /* ------------------------------------------------------------------------ */
  /* Actions — shared                                                          */
  /* ------------------------------------------------------------------------ */

  function toggleLanguage() {
    state.lang = state.lang === "zh" ? "en" : "zh";
    storeLang(state.lang);
    render();
  }

  function togglePassword(inputId) {
    var input = document.getElementById(inputId);
    if (!input) return;
    var wrap = input.closest(".pk-input");
    var eye = wrap ? wrap.querySelector(".pk-input__eye") : null;
    var nextType = input.type === "password" ? "text" : "password";
    input.type = nextType;
    if (eye) {
      var img = eye.querySelector("img");
      if (img) img.src = nextType === "text" ? ICONS.eyeOn : ICONS.eyeOff;
    }
    if (inputId === "login-password") state.login.showPwd = nextType === "text";
    else if (inputId === "forgot-pwd") state.forgot.showPwd = nextType === "text";
    else if (inputId === "forgot-pwd2") state.forgot.showPwd2 = nextType === "text";
    else if (inputId === "reg-pwd") state.register.showPwd = nextType === "text";
    else if (inputId === "reg-pwd2") state.register.showPwd2 = nextType === "text";
  }

  function handleFooterLink(key, label) {
    if (!key) return;
    var info = FOOTER_LINK_TYPES[key];
    if (!info) return;
    var t = T();
    if (info.type === "doc") {
      openDocModal(info.doc);
    } else if (info.page) {
      showToast(replacePlaceholders(t.demo.featureSoon, { name: label }));
    } else if (info.key) {
      showToast(t.demo[info.key]);
    }
  }

  function toggleAgree(actionEl) {
    state.register.agree = !state.register.agree;
    if (state.register.errors.agree) delete state.register.errors.agree;
    var box = actionEl.querySelector(".rg__agree-box");
    if (box) {
      box.classList.toggle("rg__agree-box--on", state.register.agree);
      box.textContent = state.register.agree ? "✓" : "";
    }
    actionEl.setAttribute("aria-checked", state.register.agree ? "true" : "false");
    var err = actionEl.parentNode ? actionEl.parentNode.querySelector(".rg__rule--err") : null;
    if (err) err.remove();
    updateRegisterButtonState();
  }

  /* ------------------------------------------------------------------------ */
  /* Event handling                                                            */
  /* ------------------------------------------------------------------------ */

  function handleAction(actionEl) {
    var action = actionEl.dataset.action;
    switch (action) {
      case "toggle-lang":
        toggleLanguage();
        break;
      case "logo":
        if (state.route === "login") showToast(T().demo.homeSoon);
        else navigate("login");
        break;
      case "go-login":
        navigate("login");
        break;
      case "go-register":
        navigate("register");
        break;
      case "open-forgot":
        openForgotModal();
        break;
      case "login-submit":
        handleLoginSubmit();
        break;
      case "toggle-password":
        togglePassword(actionEl.dataset.target);
        break;
      case "clear-input":
        var target = document.getElementById(actionEl.dataset.target);
        if (target) {
          target.value = "";
          clearFieldError(target);
          var spec = FIELD_KEYS[target.id];
          if (spec) state[spec[0]][spec[1]] = "";
          if (target.id === "login-email") state.login.errors.email = "";
          syncClearButton(target);
          target.focus({ preventScroll: true });
        }
        break;
      case "open-oauth":
        openOauthModal(actionEl.dataset.provider);
        break;
      case "open-doc":
        openDocModal(actionEl.dataset.doc);
        break;
      case "close-modal":
        closeModal();
        break;
      case "forgot-send-code":
        handleForgotSendCode();
        break;
      case "forgot-submit":
        handleForgotSubmit();
        break;
      case "toggle-agree":
        toggleAgree(actionEl);
        break;
      case "reg-next":
        handleRegisterNext();
        break;
      case "reg-resend":
        handleRegResend();
        break;
      case "reg-finish":
        handleRegFinish();
        break;
      case "reg-back-edit":
        state.register.step = 1;
        state.register.errors = {};
        state.register.loading = false;
        state.register.code = "";
        stopCountdown();
        state.register.countdown = 0;
        render();
        break;
      case "footer-link":
        handleFooterLink(actionEl.dataset.key, actionEl.textContent);
        break;
      case "open-site":
        window.open("https://shop.pockyt.io/", "_blank", "noopener,noreferrer");
        break;
      case "focus-search":
        var search = actionEl.querySelector("input");
        if (search) search.focus();
        break;
      case "mobile-back":
        if (state.route === "register") {
          navigate("login");
        } else {
          var cameFromApp = false;
          try {
            cameFromApp = window.sessionStorage.getItem("pk_demo_nav") === "1";
          } catch (err) {
            cameFromApp = false;
          }
          if (cameFromApp && window.history.length > 1) {
            window.history.back();
          } else {
            showToast(T().demo.back);
          }
        }
        break;
      default:
        break;
    }
  }

  function bindEvents() {
    document.addEventListener("click", function (event) {
      var actionEl = event.target.closest ? event.target.closest("[data-action]") : null;
      if (!actionEl) return;
      if (!document.getElementById("page").contains(actionEl)) return;
      handleAction(actionEl);
    });

    document.addEventListener("input", function (event) {
      var input = event.target;
      if (!input || input.tagName !== "INPUT") return;
      var spec = FIELD_KEYS[input.id];
      if (!spec) return;
      state[spec[0]][spec[1]] = input.value;
      clearFieldError(input);
      syncClearButton(input);
      if (input.id.indexOf("reg-") === 0) updateRegisterButtonState();
    });

    document.addEventListener("focusin", function (event) {
      var input = event.target;
      if (!input || input.tagName !== "INPUT") return;
      var wrap = input.closest(".pk-input");
      if (wrap) wrap.classList.add("pk-input--focus");
    });

    document.addEventListener("focusout", function (event) {
      var input = event.target;
      if (!input || input.tagName !== "INPUT") return;
      var wrap = input.closest(".pk-input");
      if (wrap) wrap.classList.remove("pk-input--focus");
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && state.modal) {
        event.preventDefault();
        closeModal();
        return;
      }

      var target = event.target;
      if (target && target.tagName === "INPUT") {
        if (target.classList.contains("weui-input") && target.type === "search") {
          if (event.key === "Enter") {
            event.preventDefault();
            showToast(T().demo.searchSoon);
          }
          return;
        }
        if (event.key === "Enter") {
          if (target.id === "login-email" || target.id === "login-password") {
            event.preventDefault();
            handleLoginSubmit();
          } else if (target.id.indexOf("forgot-") === 0) {
            event.preventDefault();
            if (target.id === "forgot-code" && !state.forgot.sent) handleForgotSendCode();
            else handleForgotSubmit();
          } else if (target.id.indexOf("reg-") === 0) {
            event.preventDefault();
            if (state.register.step === 1) handleRegisterNext();
            else handleRegFinish();
          }
        }
        return;
      }

      var actionEl = target && target.closest ? target.closest('[role="button"], [role="checkbox"], [role="link"]') : null;
      if (actionEl && actionEl.dataset.action && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        handleAction(actionEl);
      }
    });

    window.addEventListener("hashchange", onRouteChange);

    window.addEventListener("resize", function () {
      var nextDesktop = window.innerWidth >= 768;
      if (nextDesktop !== state.isDesktop) {
        state.isDesktop = nextDesktop;
        state.modal = null;
        stopCountdown();
        render();
      }
    });
  }

  /* ------------------------------------------------------------------------ */
  /* Boot                                                                      */
  /* ------------------------------------------------------------------------ */

  function boot() {
    var route = parseRoute();
    var expectedHash = route === "register" ? "#/pages/register/index" : "#/pages/login/index";
    if (!window.location.hash || window.location.hash.indexOf("#/pages/") !== 0) {
      try {
        window.history.replaceState(null, "", window.location.pathname + window.location.search + expectedHash);
      } catch (err) {
        window.location.hash = expectedHash;
      }
    }
    state.route = route;
    bindEvents();
    render({ resetScroll: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
