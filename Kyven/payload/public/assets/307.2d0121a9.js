"use strict";
(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[307],{

/***/ 7307
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7810);
/* harmony import */ var _fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(4457);
/* harmony import */ var _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7648);
/* harmony import */ var _api_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(4134);
/* harmony import */ var _components_elements_Can__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(7418);
/* harmony import */ var _shared__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(8459);






const colors = [['0', 'Black', '#000000'], ['1', 'Dark blue', '#0000aa'], ['2', 'Dark green', '#00aa00'], ['3', 'Dark aqua', '#00aaaa'], ['4', 'Dark red', '#aa0000'], ['5', 'Dark purple', '#aa00aa'], ['6', 'Gold', '#ffaa00'], ['7', 'Gray', '#aaaaaa'], ['8', 'Dark gray', '#555555'], ['9', 'Blue', '#5555ff'], ['a', 'Green', '#55ff55'], ['b', 'Aqua', '#55ffff'], ['c', 'Red', '#ff5555'], ['d', 'Light purple', '#ff55ff'], ['e', 'Yellow', '#ffff55'], ['f', 'White', '#ffffff']];
const formats = [['l', 'Bold'], ['o', 'Italic'], ['n', 'Underline'], ['m', 'Strikethrough'], ['r', 'Reset']];
const renderPreview = text => {
  const tokens = text.split(/(§[0-9a-fk-or])/gi);
  let color = '#e5e7eb';
  let bold = false;
  let italic = false;
  let underline = false;
  let strike = false;
  return tokens.map((part, index) => {
    if (/^§[0-9a-f]$/i.test(part)) {
      var _colors$find;
      color = ((_colors$find = colors.find(_ref => {
        let [code] = _ref;
        return code === part.slice(1).toLowerCase();
      })) === null || _colors$find === void 0 ? void 0 : _colors$find[2]) || '#e5e7eb';
      bold = false;
      italic = false;
      underline = false;
      strike = false;
      return null;
    }
    if (/^§[k-or]$/i.test(part)) {
      const code = part.slice(1).toLowerCase();
      if (code === 'l') bold = true;else if (code === 'o') italic = true;else if (code === 'n') underline = true;else if (code === 'm') strike = true;else if (code === 'r') {
        color = '#e5e7eb';
        bold = false;
        italic = false;
        underline = false;
        strike = false;
      }
      return null;
    }
    if (!part) return null;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
      key: index,
      style: {
        color,
        fontWeight: bold ? 800 : 500,
        fontStyle: italic ? 'italic' : 'normal',
        textDecoration: [underline ? 'underline' : '', strike ? 'line-through' : ''].filter(Boolean).join(' ')
      }
    }, part);
  });
};
const MotdMaker = () => {
  var _data$options$motd, _data$options$motd2;
  const server = (0,_shared__WEBPACK_IMPORTED_MODULE_5__/* .useServer */ .ZR)();
  const url = `${(0,_shared__WEBPACK_IMPORTED_MODULE_5__/* .apiBase */ .av)(server.id)}/options`;
  const {
    data,
    error,
    mutate
  } = (0,_shared__WEBPACK_IMPORTED_MODULE_5__/* .useData */ .Ez)(url);
  const [draft, setDraft] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [pending, setPending] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [failure, setFailure] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [message, setMessage] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const input = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const value = draft !== null && draft !== void 0 ? draft : String((_data$options$motd = data === null || data === void 0 ? void 0 : data.options.motd) !== null && _data$options$motd !== void 0 ? _data$options$motd : '');
  const changed = !!data && value !== String((_data$options$motd2 = data.options.motd) !== null && _data$options$motd2 !== void 0 ? _data$options$motd2 : '');
  const insert = code => {
    var _element$selectionSta, _element$selectionEnd;
    const element = input.current;
    const start = (_element$selectionSta = element === null || element === void 0 ? void 0 : element.selectionStart) !== null && _element$selectionSta !== void 0 ? _element$selectionSta : value.length;
    const end = (_element$selectionEnd = element === null || element === void 0 ? void 0 : element.selectionEnd) !== null && _element$selectionEnd !== void 0 ? _element$selectionEnd : start;
    const updated = value.slice(0, start) + `§${code}` + value.slice(end);
    setDraft(updated);
    setMessage('');
    requestAnimationFrame(() => {
      element === null || element === void 0 ? void 0 : element.focus();
      element === null || element === void 0 ? void 0 : element.setSelectionRange(start + 2, start + 2);
    });
  };
  const save = () => {
    if (!data || !changed || pending) return;
    setPending(true);
    setFailure('');
    setMessage('');
    _api_http__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .Ay.put(url, {
      revision: data.revision,
      options: {
        motd: value
      }
    }).then(_ref2 => {
      let {
        data: result
      } = _ref2;
      mutate(result, false);
      setDraft(null);
      setMessage(`MOTD saved. Restart the server to apply it. Previous file backed up as ${result.backup}.`);
    }).catch(e => setFailure((0,_api_http__WEBPACK_IMPORTED_MODULE_3__/* .httpErrorToHuman */ .Tn)(e))).finally(() => setPending(false));
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setMessage('Formatted MOTD copied.');
    } catch {
      setFailure('Clipboard access is unavailable. Select and copy the formatted MOTD manually.');
    }
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-page'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_shared__WEBPACK_IMPORTED_MODULE_5__/* .PageHeading */ .Av, {
    title: 'MOTD Maker',
    description: 'Format and preview the Minecraft server list message.'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: 'button',
    className: 'bh-button',
    onClick: () => mutate()
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_1__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__/* .faSyncAlt */ .OtC
  }), "Reload")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_shared__WEBPACK_IMPORTED_MODULE_5__/* .LoadError */ .Xb, {
    error: error
  }), failure && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    className: 'bh-error',
    role: 'alert'
  }, failure), message && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    className: 'mc-success',
    role: 'status'
  }, message), !data && !error ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_shared__WEBPACK_IMPORTED_MODULE_5__/* .Empty */ .Sv, null, "Loading server properties\u2026") : data && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("section", {
    className: 'bh-panel mc-detail-block mc-motd-card'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_1__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__/* .faPalette */ .fyG
  }), "Formatting"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    className: 'mc-muted'
  }, "Click a colour or style to insert its legacy Minecraft code at the cursor. The code is saved as a Unicode section sign in ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("code", null, "server.properties"), "."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-motd-colors'
  }, colors.map(_ref3 => {
    let [code, name, color] = _ref3;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
      type: 'button',
      key: code,
      title: `${name} · §${code}`,
      "aria-label": `${name} colour`,
      style: {
        '--motd-color': color
      },
      onClick: () => insert(code)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", null, "\xA7", code));
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-motd-formats'
  }, formats.map(_ref4 => {
    let [code, name] = _ref4;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
      type: 'button',
      key: code,
      className: 'bh-button',
      onClick: () => insert(code)
    }, name, " ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("code", null, "\xA7", code));
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", {
    className: 'mc-motd-input'
  }, "Server list message", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("input", {
    ref: input,
    type: 'text',
    value: value,
    maxLength: 500,
    onChange: event => {
      setDraft(event.target.value);
      setMessage('');
    },
    disabled: pending,
    placeholder: 'A Minecraft Server',
    "aria-label": 'Formatted Minecraft MOTD'
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("small", null, value.length, " / 500 characters \xB7 use ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("code", null, "\xA7r"), " to reset styles")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-motd-preview-wrap'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("small", null, "Server list preview"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-motd-preview'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
    className: 'mc-motd-icon'
  }, "\u2726"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("strong", null, renderPreview(value) || 'Your server name'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", null, "Version 1.21.x \xB7 Click to join")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
    className: 'mc-motd-signal'
  }, "\u2582\u2584\u2586\u2588"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-options-actions'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, changed ? 'Unsaved MOTD change' : 'No unsaved changes'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: 'button',
    className: 'bh-button',
    onClick: copy
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_1__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__/* .faCopy */ .jPR
  }), "Copy"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_elements_Can__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A, {
    action: 'file.update'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_elements_Can__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A, {
    action: 'file.create'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: 'button',
    className: 'bh-button bh-primary',
    disabled: !changed || pending,
    onClick: save
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_1__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__/* .faSave */ .hSh
  }), pending ? 'Saving…' : 'Save MOTD'))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    className: 'mc-notice'
  }, "Saving updates only the ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("code", null, "motd"), " property, creates a timestamped backup, and does not restart the server. Restart it when convenient to apply the new message.")));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (() => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_shared__WEBPACK_IMPORTED_MODULE_5__/* .FeatureGate */ .WT, {
  options: true
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(MotdMaker, null)));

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