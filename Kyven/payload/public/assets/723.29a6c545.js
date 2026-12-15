"use strict";
(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[723],{

/***/ 3723
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4457);
/* harmony import */ var _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7648);
/* harmony import */ var _components_elements_dialog__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7995);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7810);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(7275);
/* harmony import */ var _api_http__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(4134);
/* harmony import */ var _shared__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(8459);
/* harmony import */ var _components_runtime_profile__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(8958);








const Packs = () => {
  var _status$completed;
  const s = (0,_shared__WEBPACK_IMPORTED_MODULE_6__/* .useServer */ .ZR)(),
    base = (0,_shared__WEBPACK_IMPORTED_MODULE_6__/* .apiBase */ .av)(s.id);
  const [game, setGame] = (0,react__WEBPACK_IMPORTED_MODULE_3__.useState)((0,_components_runtime_profile__WEBPACK_IMPORTED_MODULE_7__/* .runtimeProfile */ .k)(s).version || ''),
    [draft, setDraft] = (0,react__WEBPACK_IMPORTED_MODULE_3__.useState)(''),
    [query, setQuery] = (0,react__WEBPACK_IMPORTED_MODULE_3__.useState)(''),
    [job, setJob] = (0,react__WEBPACK_IMPORTED_MODULE_3__.useState)(() => {
      try {
        return localStorage.getItem(s.uuid + ':pack-job') || '';
      } catch {
        return '';
      }
    }),
    [busy, setBusy] = (0,react__WEBPACK_IMPORTED_MODULE_3__.useState)(false),
    [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_3__.useState)(''),
    [applyOpen, setApplyOpen] = (0,react__WEBPACK_IMPORTED_MODULE_3__.useState)(false),
    [confirmName, setConfirmName] = (0,react__WEBPACK_IMPORTED_MODULE_3__.useState)(''),
    [engine, setEngine] = (0,react__WEBPACK_IMPORTED_MODULE_3__.useState)(false);
  const {
      data: games
    } = (0,_shared__WEBPACK_IMPORTED_MODULE_6__/* .useData */ .Ez)(base + '/game-versions'),
    {
      data,
      error: searchError
    } = (0,_shared__WEBPACK_IMPORTED_MODULE_6__/* .useData */ .Ez)(game ? base + `/modpacks?game_version=${encodeURIComponent(game)}&query=${encodeURIComponent(query)}` : null),
    {
      data: status,
      error: jobError
    } = (0,_shared__WEBPACK_IMPORTED_MODULE_6__/* .useData */ .Ez)(job ? base + '/modpacks/jobs/' + job : null, 2000);
  const active = busy || status && !['ready', 'failed', 'applied'].includes(status.status);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("div", {
    className: 'mc-page'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_shared__WEBPACK_IMPORTED_MODULE_6__/* .PageHeading */ .Av, {
    title: 'Modpacks Manager',
    description: `Compatible ${(0,_components_runtime_profile__WEBPACK_IMPORTED_MODULE_7__/* .minecraftFeatures */ .v)(s).modLoader} server packs from Modrinth.`
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("section", {
    className: 'bh-panel mc-detail-block'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("label", null, "Minecraft version", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("select", {
    value: game,
    onChange: e => setGame(e.target.value),
    disabled: active
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("option", {
    value: ''
  }, "Choose actual server version"), ((games === null || games === void 0 ? void 0 : games.versions) || []).map(v => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("option", {
    key: v
  }, v)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("form", {
    className: 'mc-search-row',
    onSubmit: e => {
      e.preventDefault();
      setQuery(draft);
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("label", {
    className: 'mc-search'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_0__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_1__/* .faSearch */ .MjD
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("input", {
    value: draft,
    onChange: e => setDraft(e.target.value),
    placeholder: 'Search server modpacks…'
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("button", {
    className: 'bh-button'
  }, "Search")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("p", {
    className: 'mc-notice'
  }, "Preparation downloads server-compatible files and overrides into a NEW folder. Existing worlds and files remain unchanged. Match the loader version shown in the pack requirements before applying its files.")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_shared__WEBPACK_IMPORTED_MODULE_6__/* .LoadError */ .Xb, {
    error: searchError || jobError
  }), error && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("p", {
    className: 'bh-error'
  }, error), status && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("section", {
    className: 'bh-panel mc-detail-block'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("h3", null, "Preparation: ", status.status), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("p", null, (_status$completed = status.completed) !== null && _status$completed !== void 0 ? _status$completed : 0, status.total != null ? ` / ${status.total}` : '', " verified downloads"), status.error && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("p", {
    className: 'bh-error'
  }, status.error), status.path && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(react__WEBPACK_IMPORTED_MODULE_3__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("p", null, "Files ready: ", status.path), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("p", null, "Required engine: ", JSON.stringify(status.dependencies)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_4__/* .Link */ .N_, {
    className: 'bh-button',
    to: `/server/${s.id}/files#${encodeURIComponent(status.path)}`
  }, "Open prepared server pack"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("p", {
    className: 'mc-muted'
  }, "Apply replaces included folders such as mods/config. Existing matching files are moved into a backup folder. The running engine is not changed; configure the exact required loader version first."), status.status === 'ready' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("button", {
    className: 'bh-button bh-primary',
    onClick: () => {
      setConfirmName('');
      setEngine(false);
      setApplyOpen(true);
    }
  }, "Apply prepared pack"), status.backup && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("p", null, "Previous files backup: ", status.backup))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_components_elements_dialog__WEBPACK_IMPORTED_MODULE_2__/* .Dialog */ .lG.Confirm, {
    open: applyOpen,
    onClose: () => setApplyOpen(false),
    title: 'Apply pack files?',
    confirm: 'Apply with backup',
    onConfirmed: () => {
      if (confirmName !== s.name || !engine) {
        setError('Confirm the exact server name and required engine version first.');
        return;
      }
      setBusy(true);
      _api_http__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .Ay.post(base + '/modpacks/jobs/' + job + '/apply', {
        confirm_name: confirmName,
        engine_confirmed: engine
      }, {
        timeout: 180000
      }).then(() => {
        setApplyOpen(false);
      }).catch(e => setError((0,_api_http__WEBPACK_IMPORTED_MODULE_5__/* .httpErrorToHuman */ .Tn)(e))).finally(() => setBusy(false));
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("p", null, "Stop the server first. Included folders will be replaced, and existing matching files will be moved to a backup folder."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("p", null, "Required engine: ", JSON.stringify(status === null || status === void 0 ? void 0 : status.dependencies)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("input", {
    value: confirmName,
    onChange: e => setConfirmName(e.target.value),
    placeholder: s.name,
    "aria-label": 'Confirm exact server name'
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("label", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("input", {
    type: 'checkbox',
    checked: engine,
    onChange: e => setEngine(e.target.checked)
  }), " I configured the exact Minecraft and loader versions shown above.")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("div", {
    className: 'mc-plugin-grid'
  }, ((data === null || data === void 0 ? void 0 : data.items) || []).map(p => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("section", {
    className: 'bh-panel mc-detail-block',
    key: p.id
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("h3", null, p.title), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("p", null, p.description), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("button", {
    className: 'bh-button bh-primary',
    disabled: active,
    onClick: () => {
      setBusy(true);
      setError('');
      _api_http__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .Ay.post(base + '/modpacks/prepare', {
        project: p.id,
        game_version: game
      }).then(_ref => {
        let {
          data
        } = _ref;
        setJob(data.job);
        try {
          localStorage.setItem(s.uuid + ':pack-job', data.job);
        } catch {}
      }).catch(e => setError((0,_api_http__WEBPACK_IMPORTED_MODULE_5__/* .httpErrorToHuman */ .Tn)(e))).finally(() => setBusy(false));
    }
  }, "Prepare latest compatible release")))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (() => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_shared__WEBPACK_IMPORTED_MODULE_6__/* .FeatureGate */ .WT, {
  mods: true
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(Packs, null)));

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