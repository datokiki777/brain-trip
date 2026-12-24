// ტექსტების ამოღება მიმდინარე ენიდან: BT.t('key', {n: 3})
BT.setLang = code => {
  BT.L = BT.lang[code] || BT.lang[BT.config.defaultLang];
  document.documentElement.lang = BT.L.code;
};
BT.t = (key, vars = {}) =>
  (BT.L.ui[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
