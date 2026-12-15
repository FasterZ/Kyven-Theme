"use strict";
(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[661],{

/***/ 9661
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ SoftwarePage)
});

// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(7810);
// EXTERNAL MODULE: ./resources/scripts/api/http.ts
var http = __webpack_require__(4134);
// EXTERNAL MODULE: ./resources/scripts/components/elements/Can.tsx
var Can = __webpack_require__(7418);
// EXTERNAL MODULE: ./resources/scripts/components/elements/dialog/index.ts + 7 modules
var dialog = __webpack_require__(7995);
// EXTERNAL MODULE: ./resources/scripts/components/server/minecraft/shared.tsx
var shared = __webpack_require__(8459);
;// ./resources/scripts/components/server/minecraft/MinecraftEggChanger.tsx





function MinecraftEggChanger() {
  const s = (0,shared/* useServer */.ZR)(),
    base = (0,shared/* apiBase */.av)(s.id),
    {
      data
    } = (0,shared/* useData */.Ez)(base + '/eggs');
  const [egg, setEgg] = (0,react.useState)(0),
    [open, setOpen] = (0,react.useState)(false),
    [name, setName] = (0,react.useState)(''),
    [busy, setBusy] = (0,react.useState)(false),
    [error, setError] = (0,react.useState)('');
  if (!data) return null;
  return /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: ['startup.update', 'settings.reinstall', 'file.delete']
  }, /*#__PURE__*/react.createElement("section", {
    className: 'bh-panel mc-detail-block'
  }, /*#__PURE__*/react.createElement("h3", null, "Minecraft Egg changer"), /*#__PURE__*/react.createElement("p", {
    className: 'mc-notice'
  }, "Changing the Egg here resets the server. ALL current files, worlds, player data, plugins, mods and configuration will be deleted. Make a backup first. Server must be stopped."), /*#__PURE__*/react.createElement("div", {
    className: 'mcu-egg-grid'
  }, data.eggs.map(e => /*#__PURE__*/react.createElement("button", {
    key: e.id,
    className: `bh-button ${egg === e.id ? 'bh-primary' : ''}`,
    onClick: () => setEgg(e.id)
  }, /*#__PURE__*/react.createElement("img", {
    src: e.icon,
    width: 24,
    height: 24,
    alt: ''
  }), e.name))), /*#__PURE__*/react.createElement("button", {
    className: 'bh-button',
    disabled: !egg || busy,
    onClick: () => {
      setName('');
      setOpen(true);
    }
  }, "Change Egg & reset data"), error && /*#__PURE__*/react.createElement("p", {
    className: 'bh-error'
  }, error)), /*#__PURE__*/react.createElement(dialog/* Dialog */.lG.Confirm, {
    open: open,
    onClose: () => setOpen(false),
    title: 'Delete all server data and change Egg?',
    confirm: 'Delete data & install Egg',
    onConfirmed: () => {
      if (name !== s.name) {
        setError('Type the exact server name to confirm.');
        return;
      }
      setBusy(true);
      setError('');
      http/* default */.Ay.post(base + '/eggs/reset', {
        egg_id: egg,
        confirm_name: name,
        delete_all_data: true
      }, {
        timeout: 180000
      }).then(() => window.location.reload()).catch(e => setError((0,http/* httpErrorToHuman */.Tn)(e))).finally(() => setBusy(false));
      setOpen(false);
    }
  }, /*#__PURE__*/react.createElement("p", null, "This permanently deletes all current server files. This cannot be undone without your own backup."), /*#__PURE__*/react.createElement("p", null, "Enter ", /*#__PURE__*/react.createElement("strong", null, s.name), " to confirm:"), /*#__PURE__*/react.createElement("input", {
    value: name,
    onChange: e => setName(e.target.value),
    "aria-label": 'Confirm exact server name'
  })));
}
// EXTERNAL MODULE: ./resources/scripts/api/server/getServer.ts
var getServer = __webpack_require__(9681);
// EXTERNAL MODULE: ./resources/scripts/state/server/index.ts + 5 modules
var state_server = __webpack_require__(9748);
// EXTERNAL MODULE: ./node_modules/swr/esm/index.js + 9 modules
var esm = __webpack_require__(6642);
// EXTERNAL MODULE: ./resources/scripts/components/runtime/useInstalledSoftware.ts
var useInstalledSoftware = __webpack_require__(5101);
// EXTERNAL MODULE: ./node_modules/@fortawesome/react-fontawesome/index.es.js + 1 modules
var index_es = __webpack_require__(4457);
// EXTERNAL MODULE: ./node_modules/@fortawesome/free-solid-svg-icons/index.es.js
var free_solid_svg_icons_index_es = __webpack_require__(7648);
;// ./resources/scripts/components/server/minecraft/SoftwarePage.tsx











const choices = [{
  id: 'paper',
  name: 'Paper',
  tag: 'Java · Plugins',
  description: 'A performance-focused Minecraft Java server.',
  icon: free_solid_svg_icons_index_es/* faFeatherAlt */.etu
}, {
  id: 'purpur',
  name: 'Purpur',
  tag: 'Java · Customizable',
  description: 'A configurable Minecraft server built on Paper.',
  icon: free_solid_svg_icons_index_es/* faLeaf */.YHM
}, {
  id: 'vanilla',
  name: 'Vanilla',
  tag: 'Java · Official',
  description: 'The original server from Mojang. Release builds.',
  icon: free_solid_svg_icons_index_es/* faCube */.br3
}, {
  id: 'fabric',
  name: 'Fabric',
  tag: 'Java · Mods',
  description: 'A lightweight loader for Fabric server mods.',
  icon: free_solid_svg_icons_index_es/* faLayerGroup */.qIE
}];
const SoftwarePanel = () => {
  var _choices$find;
  const setServer = state_server/* ServerContext */.P.useStoreActions(actions => actions.server.setServer);
  const server = (0,shared/* useServer */.ZR)();
  const base = (0,shared/* apiBase */.av)(server.id);
  const [software, setSoftware] = (0,react.useState)('paper');
  const [version, setVersion] = (0,react.useState)('');
  const [pending, setPending] = (0,react.useState)(false);
  const [message, setMessage] = (0,react.useState)('');
  const [failure, setFailure] = (0,react.useState)('');
  const {
    data,
    error
  } = (0,shared/* useData */.Ez)(`${base}/software/versions?software=${software}`);
  (0,react.useEffect)(() => {
    setVersion('');
    setMessage('');
    setFailure('');
  }, [software]);
  const download = () => {
    if (!version || pending) return;
    if (!window.confirm(`Install ${software} ${version} as /server.jar? The server must be stopped. Any existing server.jar will be backed up.`)) return;
    setPending(true);
    setFailure('');
    setMessage('');
    http/* default */.Ay.post(`${base}/software/download`, {
      software,
      version
    }, {
      timeout: 240000
    }).then(async _ref => {
      let {
        data
      } = _ref;
      setMessage(`Installed ${software} ${data.version} at /server.jar. Startup now uses server.jar.${data.backup ? ` Previous jar backup: ${data.backup}.` : ''} Start the server to run this version.`);
      const [updated] = await (0,getServer/* default */.A)(server.id);
      setServer(updated);
      await (0,esm/* mutate */.Tk)((0,useInstalledSoftware/* installedSoftwareKey */.d)(server.id));
      window.dispatchEvent(new Event('minecraft-software-installed'));
    }).catch(e => setFailure((0,http/* httpErrorToHuman */.Tn)(e))).finally(() => setPending(false));
  };
  return /*#__PURE__*/react.createElement("div", {
    className: 'mc-page'
  }, /*#__PURE__*/react.createElement(shared/* PageHeading */.Av, {
    title: 'Software',
    description: 'Download server software directly into this server.'
  }), /*#__PURE__*/react.createElement("div", {
    className: 'mc-software-grid'
  }, choices.map(c => /*#__PURE__*/react.createElement("button", {
    key: c.id,
    className: `bh-panel mc-software-card ${software === c.id ? 'selected' : ''}`,
    onClick: () => setSoftware(c.id),
    disabled: pending
  }, /*#__PURE__*/react.createElement("div", {
    className: 'mc-software-icon'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: c.icon
  })), /*#__PURE__*/react.createElement("span", {
    className: 'mc-chip'
  }, c.tag), /*#__PURE__*/react.createElement("h2", null, c.name), /*#__PURE__*/react.createElement("p", null, c.description), /*#__PURE__*/react.createElement("span", {
    className: 'mc-select-label'
  }, software === c.id ? 'Selected' : 'Choose software')))), /*#__PURE__*/react.createElement("section", {
    className: 'bh-panel mc-download-panel'
  }, /*#__PURE__*/react.createElement("div", null, /*#__PURE__*/react.createElement("h2", null, (_choices$find = choices.find(s => s.id === software)) === null || _choices$find === void 0 ? void 0 : _choices$find.name, " download"), /*#__PURE__*/react.createElement("p", null, "Stop your server, then choose a Minecraft version. Installs to /server.jar and updates the startup jar automatically.")), /*#__PURE__*/react.createElement(shared/* LoadError */.Xb, {
    error: error
  }), !data && !error ? /*#__PURE__*/react.createElement(shared/* Empty */.Sv, null, "Loading official versions\u2026") : /*#__PURE__*/react.createElement("div", {
    className: 'mc-download-controls'
  }, /*#__PURE__*/react.createElement("label", null, "Minecraft version", /*#__PURE__*/react.createElement("select", {
    value: version,
    onChange: e => setVersion(e.target.value),
    disabled: pending
  }, /*#__PURE__*/react.createElement("option", {
    value: ''
  }, "Select a version"), data === null || data === void 0 ? void 0 : data.versions.map(v => /*#__PURE__*/react.createElement("option", {
    key: v,
    value: v
  }, v)))), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'file.create'
  }, /*#__PURE__*/react.createElement("button", {
    className: 'bh-button bh-primary',
    disabled: !version || pending,
    onClick: download
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faDownload */.cbP
  }), pending ? 'Installing server.jar…' : 'Install software'))), /*#__PURE__*/react.createElement("p", {
    className: 'mc-notice'
  }, "Switching Java server families may also require a matching Egg and Java version. Worlds and plugins are preserved. Existing server.jar is backed up before replacement.")), failure && /*#__PURE__*/react.createElement("div", {
    className: 'bh-error',
    role: 'alert'
  }, failure), message && /*#__PURE__*/react.createElement("div", {
    className: 'mc-success',
    role: 'status'
  }, message), /*#__PURE__*/react.createElement(MinecraftEggChanger, null));
};
/* harmony default export */ const SoftwarePage = (() => /*#__PURE__*/react.createElement(shared/* FeatureGate */.WT, null, /*#__PURE__*/react.createElement(SoftwarePanel, null)));

/***/ },

/***/ 8459
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Av: () => (/* binding */ PageHeading),
/* harmony export */   Ez: () => (/* binding */ useData),
/* harmony export */   Pf: () => (/* binding */ label),
/* harmony export */   Sv: () => (/* binding */ Empty),
/* harmony export */   WT: () => (/* binding */ FeatureGate),
/* harmony export */   Xb: () => (/* binding */ LoadError),
/* harmony export */   ZR: () => (/* binding */ useServer),
/* harmony export */   av: () => (/* binding */ apiBase)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7810);
/* harmony import */ var _state_server__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(9748);
/* harmony import */ var _components_runtime_profile__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(8958);
/* harmony import */ var _api_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(4134);
/* harmony import */ var swr__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(6642);





const useServer = () => _state_server__WEBPACK_IMPORTED_MODULE_1__/* .ServerContext */ .P.useStoreState(s => s.server.data);
const apiBase = id => `/api/client/servers/${id}/minecraft`;
const useData = function (url) {
  let refreshInterval = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
  return (0,swr__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Ay)(url, () => _api_http__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .Ay.get(url).then(r => r.data), {
    refreshInterval,
    revalidateOnFocus: false
  });
};
const FeatureGate = _ref => {
  let {
    plugins = false,
    options = false,
    mods = false,
    children
  } = _ref;
  const f = (0,_components_runtime_profile__WEBPACK_IMPORTED_MODULE_2__/* .minecraftFeatures */ .v)(useServer());
  return (mods ? f.mods : plugins ? f.plugins : options ? f.options : f.minecraft) ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, children) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-empty'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h2", null, "Unavailable for this server"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, plugins ? 'Plugins are available only for Paper and Spigot Eggs.' : 'This page is available only for Minecraft servers.'));
};
const PageHeading = _ref2 => {
  let {
    title,
    description,
    children
  } = _ref2;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("header", {
    className: 'mc-heading'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'bh-eyebrow'
  }, "Minecraft workspace"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h1", null, title), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, description)), children);
};
const LoadError = _ref3 => {
  let {
    error
  } = _ref3;
  return error ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    role: 'alert',
    className: 'bh-error'
  }, (0,_api_http__WEBPACK_IMPORTED_MODULE_3__/* .httpErrorToHuman */ .Tn)(error)) : null;
};
const Empty = _ref4 => {
  let {
    children
  } = _ref4;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-empty'
  }, children);
};
const label = id => id.replace(/^minecraft:/, '').replace(/_/g, ' ');

/***/ }

}]);