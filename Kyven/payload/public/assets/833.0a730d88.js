"use strict";
(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[833],{

/***/ 8833
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8175);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7810);
/* harmony import */ var _fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(4457);
/* harmony import */ var _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7648);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(7275);
/* harmony import */ var _api_http__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(4134);
/* harmony import */ var _components_elements_Can__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(7418);
/* harmony import */ var _shared__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(8459);

function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,_babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }







const numberFields = [{
  key: 'max-players',
  title: 'Player slots',
  min: 1,
  max: 100000
}, {
  key: 'spawn-protection',
  title: 'Spawn protection',
  min: 0,
  max: 100000
}, {
  key: 'view-distance',
  title: 'View distance',
  min: 2,
  max: 32
}, {
  key: 'simulation-distance',
  title: 'Simulation distance',
  min: 2,
  max: 32
}];
const toggles = [{
  key: 'white-list',
  title: 'Whitelist',
  hint: 'Only allow players on the whitelist.'
}, {
  key: 'online-mode',
  title: 'Verified accounts',
  hint: 'Require authenticated Minecraft accounts.'
}, {
  key: 'allow-flight',
  title: 'Allow flight',
  hint: 'Allow players to fly without being kicked.'
}, {
  key: 'force-gamemode',
  title: 'Force gamemode',
  hint: 'Apply the default gamemode on join.'
}, {
  key: 'require-resource-pack',
  title: 'Require resource pack',
  hint: 'Require players to accept the resource pack.'
}, {
  key: 'pvp',
  title: 'Player combat',
  hint: 'Allow players to damage other players.'
}];
const OptionsPanel = () => {
  const server = (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .useServer */ .ZR)();
  const url = (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .apiBase */ .av)(server.id) + '/options';
  const {
    data,
    error,
    mutate
  } = (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .useData */ .Ez)(url);
  const [draft, setDraft] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
  const [pending, setPending] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const [failure, setFailure] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
  const [message, setMessage] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
  const values = draft || (data === null || data === void 0 ? void 0 : data.options) || {};
  const changes = Object.fromEntries(Object.entries(values).filter(_ref => {
    let [k, v] = _ref;
    return (data === null || data === void 0 ? void 0 : data.options[k]) !== v;
  }));
  const change = (key, v) => {
    setDraft(_objectSpread(_objectSpread({}, values), {}, {
      [key]: v
    }));
    setMessage('');
  };
  const save = e => {
    e.preventDefault();
    if (!data || pending || !Object.keys(changes).length) return;
    setPending(true);
    setFailure('');
    setMessage('');
    _api_http__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .Ay.put(url, {
      revision: data.revision,
      options: changes
    }).then(_ref2 => {
      let {
        data: result
      } = _ref2;
      mutate(result, false);
      setDraft(null);
      setMessage(`Options saved. Restart the server to apply them. Previous file backed up as ${result.backup}.`);
    }).catch(e => setFailure((0,_api_http__WEBPACK_IMPORTED_MODULE_5__/* .httpErrorToHuman */ .Tn)(e))).finally(() => setPending(false));
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: 'mc-page mc-options-page'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_shared__WEBPACK_IMPORTED_MODULE_7__/* .PageHeading */ .Av, {
    title: 'Server Properties',
    description: 'Configure gameplay, access rules and your server message.'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_4__/* .Link */ .N_, {
    className: 'bh-button',
    to: `/server/${server.id}/files/edit#/server.properties`
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_2__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_3__/* .faExternalLinkAlt */ .AaJ
  }), "Open file")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_shared__WEBPACK_IMPORTED_MODULE_7__/* .LoadError */ .Xb, {
    error: error
  }), failure && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: 'bh-error',
    role: 'alert'
  }, failure), message && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: 'mc-success',
    role: 'status'
  }, message), !data && !error ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_shared__WEBPACK_IMPORTED_MODULE_7__/* .Empty */ .Sv, null, "Loading server options\u2026") : data && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("form", {
    onSubmit: save
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("section", {
    className: 'bh-panel mc-options-section'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: 'bh-panel-heading'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_2__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_3__/* .faSlidersH */ .wQq
  }), "Server properties"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
    className: 'bh-caption'
  }, "Restart needed after saving")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: 'mc-options-grid'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h3", {
    className: 'mc-properties-group'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_2__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_3__/* .faGamepad */ .Rbk
  }), "Gameplay"), numberFields.map(f => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("label", {
    className: 'mc-option-cell',
    key: f.key
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", null, f.title), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("input", {
    type: 'number',
    min: f.min,
    max: f.max,
    value: Number(values[f.key]),
    disabled: pending,
    onChange: e => change(f.key, Number(e.target.value)),
    required: true
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("small", null, f.key))), [{
    key: 'gamemode',
    title: 'Gamemode',
    values: ['survival', 'creative', 'adventure', 'spectator']
  }, {
    key: 'difficulty',
    title: 'Difficulty',
    values: ['peaceful', 'easy', 'normal', 'hard']
  }].map(f => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("label", {
    className: 'mc-option-cell',
    key: f.key
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", null, f.title), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("select", {
    value: String(values[f.key]),
    disabled: pending,
    onChange: e => change(f.key, e.target.value)
  }, f.values.map(v => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("option", {
    key: v,
    value: v
  }, v.charAt(0).toUpperCase() + v.slice(1)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("small", null, f.key))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h3", {
    className: 'mc-properties-group'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_2__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_3__/* .faShieldAlt */ .imB
  }), "Access & rules"), toggles.map(f => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: 'mc-option-cell mc-option-toggle',
    key: f.key
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("label", {
    title: f.hint
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", null, f.title), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("input", {
    type: 'checkbox',
    checked: !!values[f.key],
    disabled: pending,
    onChange: e => change(f.key, e.target.checked)
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("i", {
    "aria-hidden": 'true'
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    className: 'mc-property-hint'
  }, f.hint), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("small", null, f.key, "=", String(values[f.key])))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h3", {
    className: 'mc-properties-group'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_2__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_3__/* .faPalette */ .fyG
  }), "Server message & resource pack"), [{
    key: 'motd',
    title: 'Server message',
    placeholder: 'A Minecraft Server',
    max: 500
  }, {
    key: 'resource-pack',
    title: 'Resource pack URL',
    placeholder: 'https://example.com/resource-pack.zip',
    max: 2048
  }, {
    key: 'resource-pack-prompt',
    title: 'Resource pack prompt',
    placeholder: 'Optional message shown to players',
    max: 256
  }].map(f => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("label", {
    className: 'mc-option-cell mc-option-wide',
    key: f.key
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", null, f.title), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("input", {
    type: 'text',
    value: String(values[f.key]),
    placeholder: f.placeholder,
    maxLength: f.max,
    disabled: pending,
    onChange: e => change(f.key, e.target.value)
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("small", null, f.key))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: 'mc-options-actions'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", null, Object.keys(changes).length ? `${Object.keys(changes).length} unsaved changes` : 'No unsaved changes'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    type: 'button',
    className: 'bh-button',
    disabled: pending,
    onClick: () => {
      setDraft(null);
      setMessage('');
      setFailure('');
      mutate();
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_2__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_3__/* .faSyncAlt */ .OtC
  }), "Reload"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Can__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A, {
    action: 'file.update'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    type: 'submit',
    className: 'bh-button bh-primary',
    disabled: pending || !Object.keys(changes).length
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_2__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_3__/* .faSave */ .hSh
  }), pending ? 'Saving…' : 'Save changes')))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (() => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_shared__WEBPACK_IMPORTED_MODULE_7__/* .FeatureGate */ .WT, {
  options: true
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(OptionsPanel, null)));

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