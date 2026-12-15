"use strict";
(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[384],{

/***/ 8384
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8175);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7810);
/* harmony import */ var _fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(4457);
/* harmony import */ var _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7648);
/* harmony import */ var _api_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(4134);
/* harmony import */ var _components_elements_Can__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(7418);
/* harmony import */ var _components_elements_dialog__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(7995);
/* harmony import */ var _state_server__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(9748);
/* harmony import */ var swr__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(6642);
/* harmony import */ var _minecraft_shared__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(8459);

function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,_babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }









/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (() => {
  var _data$record;
  const server = _state_server__WEBPACK_IMPORTED_MODULE_7__/* .ServerContext */ .P.useStoreState(state => state.server.data);
  const url = `/api/client/servers/${server.id}/kyven/subdomain`;
  const {
    data,
    error,
    mutate
  } = (0,swr__WEBPACK_IMPORTED_MODULE_8__/* ["default"] */ .Ay)(url, () => _api_http__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Ay.get(url).then(response => response.data));
  const [label, setLabel] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
  const [pending, setPending] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const [failure, setFailure] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
  const [message, setMessage] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
  const [confirmDelete, setConfirmDelete] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const create = event => {
    event.preventDefault();
    if (pending || !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)) return;
    setPending(true);
    setFailure('');
    setMessage('');
    _api_http__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Ay.post(url, {
      label
    }).then(_ref => {
      let {
        data: result
      } = _ref;
      mutate(_objectSpread(_objectSpread({}, data), {}, {
        record: result.record
      }), false);
      setLabel('');
      setMessage('DNS records created. DNS changes can take time to propagate.');
    }).catch(e => setFailure((0,_api_http__WEBPACK_IMPORTED_MODULE_4__/* .httpErrorToHuman */ .Tn)(e))).finally(() => setPending(false));
  };
  const remove = () => {
    if (!(data === null || data === void 0 ? void 0 : data.record) || pending) return;
    setPending(true);
    setFailure('');
    setMessage('');
    _api_http__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Ay.delete(`${url}/${data.record.id}`).then(() => {
      mutate(_objectSpread(_objectSpread({}, data), {}, {
        record: null
      }), false);
      setConfirmDelete(false);
      setMessage('The managed DNS records were removed.');
    }).catch(e => setFailure((0,_api_http__WEBPACK_IMPORTED_MODULE_4__/* .httpErrorToHuman */ .Tn)(e))).finally(() => setPending(false));
  };
  const copy = async () => {
    if (!(data === null || data === void 0 ? void 0 : data.record)) return;
    try {
      await navigator.clipboard.writeText(data.record.hostname);
      setMessage('Hostname copied.');
    } catch {
      setFailure('Clipboard access is unavailable. Select and copy the hostname manually.');
    }
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: 'mc-page'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_minecraft_shared__WEBPACK_IMPORTED_MODULE_9__/* .PageHeading */ .Av, {
    title: 'Subdomain Manager',
    description: 'Create a Cloudflare-backed game hostname for this server.'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: 'bh-button',
    type: 'button',
    onClick: () => mutate()
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_2__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_3__/* .faSyncAlt */ .OtC
  }), "Refresh")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_minecraft_shared__WEBPACK_IMPORTED_MODULE_9__/* .LoadError */ .Xb, {
    error: error
  }), failure && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    className: 'bh-error',
    role: 'alert'
  }, failure), message && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    className: 'mc-success',
    role: 'status'
  }, message), !data && !error ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_minecraft_shared__WEBPACK_IMPORTED_MODULE_9__/* .Empty */ .Sv, null, "Loading subdomain settings\u2026") : data && !data.enabled ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("section", {
    className: 'bh-panel mc-detail-block'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h2", null, "Subdomains are not enabled"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    className: 'mc-muted'
  }, "Ask a panel administrator to enable Cloudflare DNS and configure the managed domain.")) : data && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("section", {
    className: 'bh-panel mc-detail-block mc-subdomain-card'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: 'mc-subdomain-heading'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
    className: 'mc-overview-icon'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_2__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_3__/* .faGlobe */ .Bwz
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h2", null, "Managed domain"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    className: 'mc-muted'
  }, data.domain))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", null, "Kyven creates DNS-only records for the server's primary allocation. A Minecraft SRV record is added automatically when the allocation uses a non-default port."), data.record ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: 'mc-subdomain-record'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("small", null, "Server address"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("strong", null, data.record.hostname), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", null, "Target ", data.record.target, " \xB7 Port ", data.record.port, data.record.port !== 25565 ? ' · SRV configured' : '')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: 'mc-subdomain-actions'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: 'bh-button',
    type: 'button',
    onClick: copy
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_2__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_3__/* .faCopy */ .jPR
  }), "Copy address"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Can__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A, {
    action: 'allocation.update'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: 'bh-button mc-rcon-danger',
    type: 'button',
    disabled: pending,
    onClick: () => setConfirmDelete(true)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_2__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_3__/* .faTrash */ .yLS
  }), "Remove")))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Can__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A, {
    action: 'allocation.create'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("form", {
    className: 'mc-subdomain-create',
    onSubmit: create
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("label", null, "Choose a subdomain", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("input", {
    value: label,
    onChange: event => setLabel(event.target.value.toLowerCase()),
    placeholder: 'my-server',
    pattern: '[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?',
    maxLength: 63,
    autoComplete: 'off',
    required: true
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("small", null, label ? `${label}.${data.domain}` : `your-name.${data.domain}`, " \xB7 lowercase letters, numbers, and interior hyphens")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: 'bh-button bh-primary',
    type: 'submit',
    disabled: pending || !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_2__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_3__/* .faPlus */ .QLR
  }), pending ? 'Creating…' : 'Create subdomain')))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    className: 'mc-notice'
  }, "Only DNS records created by Kyven are managed here. Existing records are never overwritten. Removing this hostname does not change your server's allocation.")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_dialog__WEBPACK_IMPORTED_MODULE_6__/* .Dialog */ .lG.Confirm, {
    open: confirmDelete,
    onClose: () => setConfirmDelete(false),
    title: 'Remove this subdomain?',
    confirm: pending ? 'Removing…' : 'Remove DNS records',
    onConfirmed: remove
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", null, "Kyven will delete its Cloudflare game and SRV records for ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("strong", null, data === null || data === void 0 ? void 0 : (_data$record = data.record) === null || _data$record === void 0 ? void 0 : _data$record.hostname), ". This does not delete any other records or alter the server allocation.")));
});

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