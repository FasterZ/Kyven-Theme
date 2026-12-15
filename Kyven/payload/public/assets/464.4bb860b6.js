"use strict";
(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[464],{

/***/ 45
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7810);

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_ref => {
  let {
    name,
    uuid,
    skinUrl
  } = _ref;
  const [failed, setFailed] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => setFailed(false), [name, uuid, skinUrl]);
  const realSkin = skinUrl && /^https:\/\/textures\.minecraft\.net\/texture\/[a-f0-9]+$/i.test(skinUrl);
  if (realSkin && !failed) return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
    className: 'mc-player-avatar mc-player-head mcu-real-head',
    title: 'Skin texture reported by the server'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    src: skinUrl,
    alt: `${name} actual skin head`,
    onError: () => setFailed(true)
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    src: skinUrl,
    alt: '',
    "aria-hidden": true,
    className: 'mcu-head-hat'
  }));
  const valid = uuid && /^[a-f0-9-]{32,36}$/i.test(uuid) && uuid.replace(/-/g, '')[12] !== '3';
  if (!valid || failed) return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
    className: 'mc-player-avatar mc-player-head mcu-unknown-head',
    title: 'Player skin is unavailable; no skin was invented',
    "aria-label": `${name}: skin unavailable`
  }, "?");
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
    className: 'mc-player-avatar mc-player-head',
    title: 'Minecraft account skin lookup'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    src: `https://mc-heads.net/avatar/${encodeURIComponent(uuid)}/64`,
    alt: `${name} Minecraft account head`,
    loading: 'lazy',
    referrerPolicy: 'no-referrer',
    onError: () => setFailed(true)
  }));
});

/***/ },

/***/ 9464
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   a_: () => (/* binding */ BridgeNotice),
/* harmony export */   ht: () => (/* binding */ WorldMap),
/* harmony export */   qz: () => (/* binding */ PlayerControls),
/* harmony export */   rm: () => (/* binding */ InventoryGrid)
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8175);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7810);
/* harmony import */ var _api_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(4134);
/* harmony import */ var _components_elements_dialog__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7995);
/* harmony import */ var _components_elements_Can__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(7418);
/* harmony import */ var _PlayerHead__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(45);
/* harmony import */ var _plugins_usePermissions__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(2971);
/* harmony import */ var _shared__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(8459);

function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,_babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }







function InventoryGrid(_ref) {
  let {
    items,
    ender = false,
    uuid,
    onUpdated
  } = _ref;
  const server = (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .useServer */ .ZR)();
  const [canEdit] = (0,_plugins_usePermissions__WEBPACK_IMPORTED_MODULE_6__/* .usePermissions */ .S)('control.console');
  const [edit, setEdit] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    [id, setId] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('minecraft:air'),
    [count, setCount] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('0'),
    [failure, setFailure] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
  const slots = ender ? Array.from({
    length: 27
  }, (_, i) => i) : [...Array.from({
    length: 27
  }, (_, i) => i + 9), ...Array.from({
    length: 9
  }, (_, i) => i)];
  const slot = n => {
    const item = items.find(i => i.slot === n);
    const key = item === null || item === void 0 ? void 0 : item.id.replace(/^minecraft:/, '');
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
      type: 'button',
      disabled: !uuid || !canEdit,
      onClick: () => {
        setEdit(n);
        setId((item === null || item === void 0 ? void 0 : item.id) || 'minecraft:air');
        setCount(String((item === null || item === void 0 ? void 0 : item.count) || 0));
        setFailure('');
      },
      className: 'mcu-slot',
      key: n,
      title: item ? `${item.name || (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .label */ .Pf)(item.id)} × ${item.count} · slot ${n}` : `Empty slot ${n}`
    }, item && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
      src: `/assets/minecraft/items/${encodeURIComponent(key)}.png`,
      alt: (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .label */ .Pf)(item.id),
      onError: e => {
        e.currentTarget.style.display = 'none';
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
      className: 'mcu-item-fallback'
    }, (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .label */ .Pf)(item.id).slice(0, 2)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("strong", null, item.count > 1 ? item.count : '')));
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, !ender && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: 'mcu-equipment'
  }, [39, 38, 37, 36, 40].map(slot), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", null, "Helmet \xB7 Chest \xB7 Legs \xB7 Boots \xB7 Offhand")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: 'mcu-inventory'
  }, slots.map(slot)), failure && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    className: 'bh-error'
  }, failure), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_dialog__WEBPACK_IMPORTED_MODULE_3__/* .Dialog */ .lG.Confirm, {
    open: edit !== null,
    onClose: () => setEdit(null),
    title: `Edit ${ender ? 'Ender chest' : 'inventory'} slot ${edit !== null && edit !== void 0 ? edit : ''}`,
    confirm: 'Set item',
    onConfirmed: () => {
      if (!uuid || edit === null) return;
      _api_http__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .Ay.post((0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .apiBase */ .av)(server.id) + `/players/${uuid}/action`, {
        action: ender ? 'ender' : 'inventory',
        slot: edit,
        item: id,
        count: Number(count)
      }).then(() => {
        setEdit(null);
        onUpdated === null || onUpdated === void 0 ? void 0 : onUpdated();
      }).catch(e => setFailure((0,_api_http__WEBPACK_IMPORTED_MODULE_2__/* .httpErrorToHuman */ .Tn)(e)));
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", null, "Changes the live player's item immediately. Set count to 0 to clear. Stack sizes are limited by the item type."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("label", null, "Item ID", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("input", {
    value: id,
    onChange: e => setId(e.target.value),
    placeholder: 'minecraft:diamond'
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("label", null, "Count", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("input", {
    type: 'number',
    min: 0,
    max: 64,
    value: count,
    onChange: e => setCount(e.target.value)
  }))));
}
function WorldMap(_ref2) {
  let {
    uuid,
    open,
    onClose
  } = _ref2;
  const s = (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .useServer */ .ZR)();
  const {
    data,
    error
  } = (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .useData */ .Ez)(open ? (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .apiBase */ .av)(s.id) + '/map/' + uuid : null, open ? 2000 : 0);
  const {
    data: bridge
  } = (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .useData */ .Ez)(open ? (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .apiBase */ .av)(s.id) + '/utils' : null, 5000);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_dialog__WEBPACK_IMPORTED_MODULE_3__/* .Dialog */ .lG, {
    open: open,
    onClose: onClose,
    title: 'World map'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_shared__WEBPACK_IMPORTED_MODULE_7__/* .LoadError */ .Xb, {
    error: error
  }), !(data === null || data === void 0 ? void 0 : data.available) ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", null, "Waiting for a real map snapshot\u2026 Only loaded chunks are rendered.") : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    className: 'mc-muted'
  }, data.metadata.world, " \xB7 ", data.metadata.center_x, ", ", data.metadata.center_z, " \xB7 ", new Date(data.metadata.generated_at).toLocaleTimeString()), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: 'mcu-map'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    src: data.image,
    alt: 'Actual loaded world terrain map'
  }), (data.metadata.players || []).map(p => {
    var _bridge$state, _bridge$state$players, _bridge$state$players2;
    const x = (p.x - data.metadata.center_x) / (data.metadata.scale * data.metadata.size) * 100 + 50,
      z = (p.z - data.metadata.center_z) / (data.metadata.scale * data.metadata.size) * 100 + 50;
    return x >= 0 && x <= 100 && z >= 0 && z <= 100 ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
      key: p.uuid,
      title: p.name,
      style: {
        left: `${x}%`,
        top: `${z}%`
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_PlayerHead__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A, {
      name: p.name,
      uuid: p.uuid,
      skinUrl: bridge === null || bridge === void 0 ? void 0 : (_bridge$state = bridge.state) === null || _bridge$state === void 0 ? void 0 : (_bridge$state$players = _bridge$state.players) === null || _bridge$state$players === void 0 ? void 0 : (_bridge$state$players2 = _bridge$state$players.find(x => x.uuid === p.uuid)) === null || _bridge$state$players2 === void 0 ? void 0 : _bridge$state$players2.skin_url
    })) : null;
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    className: 'mc-muted'
  }, "Top-down terrain from loaded chunks. Blank tiles are unloaded chunks; no terrain is invented.")));
}
function BridgeNotice() {
  const s = (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .useServer */ .ZR)(),
    base = (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .apiBase */ .av)(s.id);
  const {
    data,
    mutate
  } = (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .useData */ .Ez)(base + '/utils', 5000);
  const [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(''),
    [busy, setBusy] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    [message, setMessage] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
  if (data === null || data === void 0 ? void 0 : data.live) return null;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("section", {
    className: 'bh-panel mc-detail-block'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h3", null, "Live player integration"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    className: 'mc-muted'
  }, (data === null || data === void 0 ? void 0 : data.bridge_supported) ? 'Install Kyven Utils Bridge on Paper/Spigot (Minecraft 1.20.4+, Java 17+) for live inventory, controls and maps. Stop the server before installing, then start it.' : 'Live controls require a compatible Paper/Spigot bridge. Saved world data remains available on supported Java worlds.'), (data === null || data === void 0 ? void 0 : data.bridge_supported) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Can__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A, {
    action: ['file.create', 'file.update']
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: 'bh-button',
    disabled: busy,
    onClick: () => {
      setBusy(true);
      setError('');
      _api_http__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .Ay.post(base + '/utils/install').then(_ref3 => {
        let {
          data
        } = _ref3;
        setMessage(data.message);
        mutate();
      }).catch(e => setError((0,_api_http__WEBPACK_IMPORTED_MODULE_2__/* .httpErrorToHuman */ .Tn)(e))).finally(() => setBusy(false));
    }
  }, busy ? 'Installing…' : 'Install live bridge')), error && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    className: 'bh-error'
  }, error), message && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", null, message));
}
function PlayerControls(_ref4) {
  var _bridge$state2;
  let {
    uuid,
    detail,
    onUpdated
  } = _ref4;
  const s = (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .useServer */ .ZR)(),
    base = (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .apiBase */ .av)(s.id);
  const {
    data: bridge
  } = (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .useData */ .Ez)(base + '/utils', 5000);
  const [busy, setBusy] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(''),
    [message, setMessage] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(''),
    [xp, setXp] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(''),
    [coords, setCoords] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)({
      x: '',
      y: '',
      z: '',
      world: ''
    }),
    [map, setMap] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    [confirm, setConfirm] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    [deleteInput, setDeleteInput] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    var _detail$xp_level;
    setXp(String((_detail$xp_level = detail.xp_level) !== null && _detail$xp_level !== void 0 ? _detail$xp_level : ''));
    const p = detail.live_position;
    if (p) setCoords({
      x: String(Math.floor(p.x)),
      y: String(Math.floor(p.y)),
      z: String(Math.floor(p.z)),
      world: p.world_uuid
    });
    setError('');
    setMessage('');
  }, [uuid, !!detail.live]);
  const send = function (action, value) {
    let extra = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    setBusy(true);
    setError('');
    setMessage('');
    return _api_http__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .Ay.post(`${base}/players/${uuid}/action`, _objectSpread({
      action,
      value
    }, extra)).then(_ref5 => {
      let {
        data
      } = _ref5;
      setMessage(data.message);
      onUpdated();
    }).catch(e => setError((0,_api_http__WEBPACK_IMPORTED_MODULE_2__/* .httpErrorToHuman */ .Tn)(e))).finally(() => setBusy(false));
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Can__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A, {
    action: 'control.console'
  }, detail.live && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("section", {
    className: 'bh-panel mc-detail-block mcu-controls'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h3", null, "Player controls"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    className: 'mc-muted'
  }, "Health ", Math.round(detail.health), " / ", detail.max_health, " \xB7 Food ", detail.food, " / 20"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("label", null, "Game mode", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("select", {
    value: detail.gamemode || 'survival',
    disabled: busy,
    onChange: e => send('gamemode', e.target.value)
  }, ['survival', 'creative', 'adventure', 'spectator'].map(m => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("option", {
    key: m
  }, m)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("label", null, "Experience level", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("input", {
    type: 'number',
    min: 0,
    max: 100000,
    value: xp,
    onChange: e => setXp(e.target.value)
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: 'bh-button',
    disabled: busy || xp === '',
    onClick: () => send('xp', Number(xp))
  }, "Set level"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: 'mcu-actions'
  }, ['heal', 'feed', 'kill', 'starve'].map(action => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    key: action,
    disabled: busy,
    className: 'bh-button',
    onClick: () => ['kill', 'starve'].includes(action) ? setConfirm({
      action
    }) : send(action)
  }, action))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h3", null, "Teleport"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: 'mcu-coordinates'
  }, ['x', 'y', 'z'].map(k => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("label", {
    key: k
  }, k.toUpperCase(), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("input", {
    type: 'number',
    value: coords[k],
    onChange: e => setCoords(_objectSpread(_objectSpread({}, coords), {}, {
      [k]: e.target.value
    }))
  })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("select", {
    value: coords.world,
    onChange: e => setCoords(_objectSpread(_objectSpread({}, coords), {}, {
      world: e.target.value
    }))
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("option", {
    value: ''
  }, "Select world"), ((bridge === null || bridge === void 0 ? void 0 : (_bridge$state2 = bridge.state) === null || _bridge$state2 === void 0 ? void 0 : _bridge$state2.worlds) || []).map(w => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("option", {
    key: w.uuid,
    value: w.uuid
  }, w.name))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: 'bh-button bh-primary',
    disabled: busy || !coords.world || [coords.x, coords.y, coords.z].some(v => v === ''),
    onClick: () => setConfirm({
      action: 'teleport',
      extra: {
        world: coords.world,
        x: Number(coords.x),
        y: Number(coords.y),
        z: Number(coords.z)
      }
    })
  }, "Teleport"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: 'mcu-actions'
  }, ['respawn', 'last_death'].map(k => detail[k] && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: 'bh-button',
    key: k,
    disabled: busy,
    onClick: () => setConfirm({
      action: 'teleport',
      extra: {
        world: detail[k].world_uuid,
        x: detail[k].x,
        y: detail[k].y,
        z: detail[k].z
      }
    })
  }, "Teleport to ", k.replace('_', ' ')))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: 'bh-button',
    disabled: busy,
    onClick: () => {
      setMap(true);
      send('map');
    }
  }, "View real map")), (bridge === null || bridge === void 0 ? void 0 : bridge.live) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("section", {
    className: 'bh-panel mc-detail-block'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h3", null, "Access & moderation"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    className: 'mc-muted'
  }, "Actual operator, whitelist and ban status. Works for known offline players while the bridge is running."), " ", ['operator', 'whitelisted', 'banned'].map((k, i) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("label", {
    className: 'mcu-toggle',
    key: k
  }, k, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("input", {
    type: 'checkbox',
    checked: !!detail[k],
    disabled: busy || detail[k] == null,
    onChange: e => {
      const a = ['op', 'whitelist', 'ban'][i];
      if ((a === 'ban' || a === 'op') && e.target.checked) setConfirm({
        action: a,
        value: true
      });else send(a, e.target.checked);
    }
  }))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Can__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A, {
    action: 'file.delete'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("section", {
    className: 'bh-panel mc-detail-block'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h3", null, "Danger zone"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    className: 'mc-muted'
  }, "Stop the whole server first. Reset removes this player's inventory, Ender chest, experience, position, statistics and advancements. Operator, whitelist and ban status are preserved."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: 'bh-button',
    onClick: () => {
      setDeleteInput('');
      setConfirm({
        action: 'delete'
      });
    }
  }, "Delete player data"))), error && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    className: 'bh-error'
  }, error), message && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    className: 'mc-success'
  }, message), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_dialog__WEBPACK_IMPORTED_MODULE_3__/* .Dialog */ .lG.Confirm, {
    open: !!confirm,
    onClose: () => setConfirm(null),
    title: (confirm === null || confirm === void 0 ? void 0 : confirm.action) === 'delete' ? 'Delete player data?' : `Confirm ${(confirm === null || confirm === void 0 ? void 0 : confirm.action) || 'action'}`,
    confirm: 'Confirm',
    onConfirmed: () => {
      if (confirm.action === 'delete') {
        if (deleteInput !== uuid) {
          setError('Type the complete UUID before deleting.');
          return;
        }
        setBusy(true);
        _api_http__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .Ay.delete(`${base}/players/${uuid}/data`, {
          data: {
            confirm_uuid: deleteInput
          }
        }).then(_ref6 => {
          let {
            data
          } = _ref6;
          setMessage(data.message);
          onUpdated();
        }).catch(e => setError((0,_api_http__WEBPACK_IMPORTED_MODULE_2__/* .httpErrorToHuman */ .Tn)(e))).finally(() => setBusy(false));
      } else send(confirm.action, confirm.value, _objectSpread(_objectSpread({}, confirm.extra), {}, {
        confirm: true
      }));
      setConfirm(null);
    }
  }, (confirm === null || confirm === void 0 ? void 0 : confirm.action) === 'delete' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", null, "This cannot be undone. Enter player UUID: ", uuid), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("input", {
    value: deleteInput,
    onChange: e => setDeleteInput(e.target.value),
    "aria-label": 'Confirm player UUID'
  })) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", null, "This will immediately change the player's state on your server.")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(WorldMap, {
    uuid: uuid,
    open: map,
    onClose: () => setMap(false)
  }));
}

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