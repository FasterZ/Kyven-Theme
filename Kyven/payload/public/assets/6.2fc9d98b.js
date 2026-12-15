"use strict";
(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[6],{

/***/ 5006
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ PlayersPage)
});

// EXTERNAL MODULE: ./resources/scripts/components/server/minecraft/PlayerWidgets.tsx
var PlayerWidgets = __webpack_require__(9464);
// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(7810);
// EXTERNAL MODULE: ./node_modules/@fortawesome/react-fontawesome/index.es.js + 1 modules
var index_es = __webpack_require__(4457);
// EXTERNAL MODULE: ./node_modules/@fortawesome/free-solid-svg-icons/index.es.js
var free_solid_svg_icons_index_es = __webpack_require__(7648);
// EXTERNAL MODULE: ./resources/scripts/api/http.ts
var http = __webpack_require__(4134);
// EXTERNAL MODULE: ./resources/scripts/components/elements/dialog/index.ts + 7 modules
var dialog = __webpack_require__(7995);
// EXTERNAL MODULE: ./resources/scripts/components/server/minecraft/shared.tsx
var shared = __webpack_require__(8459);
;// ./resources/scripts/components/server/minecraft/RconControls.tsx






const actions = [{
  id: 'kick',
  title: 'Kick',
  icon: free_solid_svg_icons_index_es/* faUserMinus */.bB2,
  tone: ''
}, {
  id: 'ban',
  title: 'Ban',
  icon: free_solid_svg_icons_index_es/* faBan */.Dfk,
  tone: 'danger'
}, {
  id: 'pardon',
  title: 'Unban',
  icon: free_solid_svg_icons_index_es/* faUserPlus */.nWR,
  tone: ''
}, {
  id: 'whitelist_add',
  title: 'Whitelist',
  icon: free_solid_svg_icons_index_es/* faUserShield */.CN3,
  tone: ''
}, {
  id: 'whitelist_remove',
  title: 'Remove whitelist',
  icon: free_solid_svg_icons_index_es/* faUserMinus */.bB2,
  tone: ''
}, {
  id: 'op',
  title: 'Make operator',
  icon: free_solid_svg_icons_index_es/* faBolt */.zm_,
  tone: ''
}, {
  id: 'deop',
  title: 'Remove operator',
  icon: free_solid_svg_icons_index_es/* faBolt */.zm_,
  tone: ''
}];
/* harmony default export */ const RconControls = (() => {
  var _confirm$title, _confirm$title2;
  const server = (0,shared/* useServer */.ZR)();
  const base = (0,shared/* apiBase */.av)(server.id);
  const {
    data,
    error,
    mutate
  } = (0,shared/* useData */.Ez)(`${base}/rcon/players`, 10000);
  const [player, setPlayer] = (0,react.useState)('');
  const [reason, setReason] = (0,react.useState)('');
  const [confirm, setConfirm] = (0,react.useState)(null);
  const [pending, setPending] = (0,react.useState)(false);
  const [failure, setFailure] = (0,react.useState)('');
  const [message, setMessage] = (0,react.useState)('');
  const validPlayer = (0,react.useMemo)(() => /^[A-Za-z0-9_]{1,16}$/.test(player), [player]);
  const send = () => {
    if (!confirm || !validPlayer || pending) return;
    setPending(true);
    setFailure('');
    setMessage('');
    http/* default */.Ay.post(`${base}/rcon/actions`, {
      action: confirm.id,
      player,
      reason: ['kick', 'ban'].includes(confirm.id) ? reason : undefined,
      confirm: true
    }).then(_ref => {
      let {
        data: result
      } = _ref;
      setMessage(result.message || 'RCON action sent.');
      setConfirm(null);
      setReason('');
      mutate();
    }).catch(e => setFailure((0,http/* httpErrorToHuman */.Tn)(e))).finally(() => setPending(false));
  };
  return /*#__PURE__*/react.createElement("section", {
    className: 'bh-panel mc-detail-block mc-rcon-card'
  }, /*#__PURE__*/react.createElement("header", {
    className: 'mc-rcon-heading'
  }, /*#__PURE__*/react.createElement("div", null, /*#__PURE__*/react.createElement("h2", null, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faBolt */.zm_
  }), "RCON controls"), /*#__PURE__*/react.createElement("p", {
    className: 'mc-muted'
  }, "Direct Java RCON \xB7 independent from Kyven Utils Bridge")), /*#__PURE__*/react.createElement("button", {
    type: 'button',
    className: 'bh-button',
    onClick: () => mutate(),
    disabled: pending
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faSyncAlt */.OtC
  }), "Refresh")), /*#__PURE__*/react.createElement("p", {
    className: 'mc-notice'
  }, "Requires ", /*#__PURE__*/react.createElement("code", null, "enable-rcon=true"), " and a strong ", /*#__PURE__*/react.createElement("code", null, "rcon.password"), " in ", /*#__PURE__*/react.createElement("code", null, "server.properties"), ". Assign ", /*#__PURE__*/react.createElement("code", null, "rcon.port"), " as an additional allocation for this server and allow the panel host to reach that node port. RCON is unencrypted; keep it restricted to trusted network paths."), /*#__PURE__*/react.createElement(shared/* LoadError */.Xb, {
    error: error
  }), !data && !error ? /*#__PURE__*/react.createElement(shared/* Empty */.Sv, null, "Connecting to server RCON\u2026") : data && /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement("div", {
    className: 'mc-rcon-roster-meta'
  }, /*#__PURE__*/react.createElement("strong", null, data.online, " / ", data.max, " players online"), /*#__PURE__*/react.createElement("small", null, "RCON list \xB7 ", new Date(data.updated_at).toLocaleTimeString())), data.players.length ? /*#__PURE__*/react.createElement("div", {
    className: 'mc-rcon-players',
    "aria-label": 'RCON online player list'
  }, data.players.map(name => /*#__PURE__*/react.createElement("button", {
    type: 'button',
    key: name,
    className: player === name ? 'selected' : '',
    onClick: () => setPlayer(name)
  }, name))) : /*#__PURE__*/react.createElement("p", {
    className: 'mc-muted'
  }, "No online player names were returned by RCON.")), /*#__PURE__*/react.createElement("div", {
    className: 'mc-rcon-target'
  }, /*#__PURE__*/react.createElement("label", null, "Player name", /*#__PURE__*/react.createElement("input", {
    "aria-label": 'RCON player name',
    value: player,
    onChange: e => setPlayer(e.target.value),
    placeholder: 'Minecraft username',
    maxLength: 16,
    autoComplete: 'off'
  })), /*#__PURE__*/react.createElement("small", null, "Use a Java username (1\u201316 letters, numbers or underscores). For unban and whitelist removal, the player may be offline.")), /*#__PURE__*/react.createElement("div", {
    className: 'mc-rcon-actions'
  }, actions.map(action => /*#__PURE__*/react.createElement("button", {
    type: 'button',
    key: action.id,
    className: `bh-button ${action.id === 'ban' ? 'mc-rcon-danger' : ''}`,
    disabled: !validPlayer || pending,
    onClick: () => {
      setFailure('');
      setMessage('');
      setConfirm(action);
    }
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: action.icon
  }), action.title))), failure && /*#__PURE__*/react.createElement("p", {
    className: 'bh-error',
    role: 'alert'
  }, failure), message && /*#__PURE__*/react.createElement("p", {
    className: 'mc-success',
    role: 'status'
  }, message), /*#__PURE__*/react.createElement(dialog/* Dialog */.lG.Confirm, {
    open: !!confirm,
    onClose: () => setConfirm(null),
    title: `${(_confirm$title = confirm === null || confirm === void 0 ? void 0 : confirm.title) !== null && _confirm$title !== void 0 ? _confirm$title : 'Confirm'} ${player || 'player'}?`,
    confirm: pending ? 'Sending…' : `Confirm ${(_confirm$title2 = confirm === null || confirm === void 0 ? void 0 : confirm.title) !== null && _confirm$title2 !== void 0 ? _confirm$title2 : 'action'}`,
    onConfirmed: send
  }, /*#__PURE__*/react.createElement("p", null, "This command is sent directly to the Minecraft server over RCON. It is recorded in the panel activity log."), confirm && ['kick', 'ban'].includes(confirm.id) && /*#__PURE__*/react.createElement("label", null, "Reason (optional)", /*#__PURE__*/react.createElement("input", {
    value: reason,
    onChange: e => setReason(e.target.value),
    maxLength: 100,
    placeholder: 'Reason shown to the player'
  }))));
});
// EXTERNAL MODULE: ./resources/scripts/components/server/minecraft/PlayerHead.tsx
var PlayerHead = __webpack_require__(45);
// EXTERNAL MODULE: ./resources/scripts/components/elements/Can.tsx
var Can = __webpack_require__(7418);
;// ./resources/scripts/components/server/minecraft/PlayersPage.tsx








const PlayersPanel = () => {
  const server = (0,shared/* useServer */.ZR)();
  const base = (0,shared/* apiBase */.av)(server.id);
  const {
    data,
    error,
    mutate
  } = (0,shared/* useData */.Ez)(base + '/players', 10000);
  const [query, setQuery] = (0,react.useState)('');
  const [tab, setTab] = (0,react.useState)('online');
  const [selected, setSelected] = (0,react.useState)(null);
  const {
    data: detail,
    error: detailError,
    mutate: refreshDetail
  } = (0,shared/* useData */.Ez)((selected === null || selected === void 0 ? void 0 : selected.uuid) && (data === null || data === void 0 ? void 0 : data.can_read_stats) ? `${base}/players/${selected.uuid}` : null, 5000);
  (0,react.useEffect)(() => {
    setSelected(null);
  }, [server.id]);
  const players = ((data === null || data === void 0 ? void 0 : data.players) || []).filter(p => (tab !== 'online' || p.online === true) && p.name.toLowerCase().includes(query.toLowerCase()));
  const value = v => v == null ? '—' : v.toLocaleString();
  const items = function (title, entries) {
    let inventory = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
    return /*#__PURE__*/react.createElement("section", {
      className: 'bh-panel mc-detail-block'
    }, /*#__PURE__*/react.createElement("h3", null, title), entries.length ? /*#__PURE__*/react.createElement("div", {
      className: inventory ? 'mc-inventory' : 'mc-stat-list'
    }, entries.map((i, n) => /*#__PURE__*/react.createElement("div", {
      key: `${i.id}-${n}`,
      title: i.id
    }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
      icon: free_solid_svg_icons_index_es/* faCube */.br3
    }), /*#__PURE__*/react.createElement("span", null, (0,shared/* label */.Pf)(i.id)), /*#__PURE__*/react.createElement("strong", null, i.count.toLocaleString())))) : /*#__PURE__*/react.createElement("p", {
      className: 'mc-muted'
    }, "No saved entries"));
  };
  return /*#__PURE__*/react.createElement("div", {
    className: 'mc-page'
  }, /*#__PURE__*/react.createElement(shared/* PageHeading */.Av, {
    title: 'Players',
    description: 'Online players and saved player statistics.'
  }, /*#__PURE__*/react.createElement("button", {
    className: 'bh-button',
    onClick: () => mutate()
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faSyncAlt */.OtC
  }), "Refresh")), /*#__PURE__*/react.createElement(shared/* LoadError */.Xb, {
    error: error
  }), /*#__PURE__*/react.createElement("div", {
    className: 'mc-player-overview bh-panel'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'mc-overview-icon'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faUsers */.gdJ
  })), /*#__PURE__*/react.createElement("div", null, /*#__PURE__*/react.createElement("span", null, "Players online"), /*#__PURE__*/react.createElement("strong", null, value(data === null || data === void 0 ? void 0 : data.online), (data === null || data === void 0 ? void 0 : data.max) != null && /*#__PURE__*/react.createElement("small", null, " / ", data.max))), /*#__PURE__*/react.createElement("p", null, !data ? 'Checking server status…' : data.available ? data.state === 'offline' || data.state === 'stopped' ? 'Server is offline' : 'Reported by your server' : 'Server status query is unavailable')), /*#__PURE__*/react.createElement(PlayerWidgets/* BridgeNotice */.a_, null), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'file.read-content'
  }, /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'control.console'
  }, /*#__PURE__*/react.createElement(RconControls, null))), (data === null || data === void 0 ? void 0 : data.sample_limited) && /*#__PURE__*/react.createElement("p", {
    className: 'mc-notice'
  }, "This server does not publish its full online roster. The count is reported separately; some player names may be hidden."), /*#__PURE__*/react.createElement("div", {
    className: 'mc-players-layout'
  }, /*#__PURE__*/react.createElement("section", {
    className: 'bh-panel mc-roster'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'mc-tabs'
  }, /*#__PURE__*/react.createElement("button", {
    className: tab === 'online' ? 'active' : '',
    onClick: () => setTab('online')
  }, "Online"), /*#__PURE__*/react.createElement("button", {
    className: tab === 'known' ? 'active' : '',
    onClick: () => setTab('known')
  }, "Known players")), /*#__PURE__*/react.createElement("label", {
    className: 'mc-search'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faSearch */.MjD
  }), /*#__PURE__*/react.createElement("input", {
    "aria-label": 'Search players',
    placeholder: 'Search a player…',
    value: query,
    onChange: e => setQuery(e.target.value)
  })), !data ? /*#__PURE__*/react.createElement(shared/* Empty */.Sv, null, "Loading players\u2026") : !players.length ? /*#__PURE__*/react.createElement(shared/* Empty */.Sv, null, tab === 'online' ? data.online === 0 ? 'No players online.' : 'No online player names are available.' : 'No matching saved players.') : players.map(p => /*#__PURE__*/react.createElement("button", {
    key: p.name,
    className: `mc-player-row ${(selected === null || selected === void 0 ? void 0 : selected.name) === p.name ? 'selected' : ''}`,
    onClick: () => setSelected(p)
  }, /*#__PURE__*/react.createElement(PlayerHead/* default */.A, {
    name: p.name,
    uuid: p.uuid,
    skinUrl: p.skin_url
  }), /*#__PURE__*/react.createElement("span", null, /*#__PURE__*/react.createElement("strong", null, p.name), /*#__PURE__*/react.createElement("small", null, p.online === true ? 'Online' : p.online === false ? 'Offline' : 'Status not reported')), /*#__PURE__*/react.createElement("i", {
    className: p.online === true ? 'online' : ''
  })))), /*#__PURE__*/react.createElement("div", {
    className: 'mc-player-details'
  }, !selected ? /*#__PURE__*/react.createElement(shared/* Empty */.Sv, null, "Select a player to see their saved data.") : /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement("section", {
    className: 'bh-panel mc-player-title'
  }, /*#__PURE__*/react.createElement(PlayerHead/* default */.A, {
    name: selected.name,
    uuid: selected.uuid,
    skinUrl: detail === null || detail === void 0 ? void 0 : detail.skin_url
  }), /*#__PURE__*/react.createElement("div", null, /*#__PURE__*/react.createElement("h2", null, selected.name), /*#__PURE__*/react.createElement("code", null, selected.uuid || 'UUID not reported'))), /*#__PURE__*/react.createElement(shared/* LoadError */.Xb, {
    error: detailError
  }), !(data === null || data === void 0 ? void 0 : data.can_read_stats) ? /*#__PURE__*/react.createElement(shared/* Empty */.Sv, null, "Reading player statistics requires permission to read server files.") : !selected.uuid ? /*#__PURE__*/react.createElement(shared/* Empty */.Sv, null, "This server did not provide a player UUID.") : !detail && !detailError ? /*#__PURE__*/react.createElement(shared/* Empty */.Sv, null, "Reading saved player data\u2026") : detail && !detail.available ? /*#__PURE__*/react.createElement(shared/* Empty */.Sv, null, "No saved player data was found in this world yet.") : detail && /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement("p", {
    className: 'mc-notice'
  }, detail.live ? 'Live server data · updated every 5 seconds.' : 'Saved snapshot from world files. Position and inventory may differ while the player is online.'), /*#__PURE__*/react.createElement("section", {
    className: 'mc-player-metrics'
  }, [[free_solid_svg_icons_index_es/* faClock */.a$, 'Playtime', detail.playtime_seconds == null ? '—' : `${Math.floor(detail.playtime_seconds / 3600)}h ${Math.floor(detail.playtime_seconds / 60) % 60}m`], [free_solid_svg_icons_index_es/* faSkull */.B0L, 'Deaths', value(detail.deaths)], [free_solid_svg_icons_index_es/* faCrosshairs */.zTK, 'Player kills', value(detail.kills)], [free_solid_svg_icons_index_es/* faMapMarkerAlt */.Pcr, 'Distance', detail.distance_meters == null ? '—' : `${Math.round(detail.distance_meters).toLocaleString()} m`]].map(_ref => {
    let [icon, title, val] = _ref;
    return /*#__PURE__*/react.createElement("div", {
      className: 'bh-panel',
      key: String(title)
    }, /*#__PURE__*/react.createElement("span", null, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
      icon: icon
    }), title), /*#__PURE__*/react.createElement("strong", null, val));
  })), /*#__PURE__*/react.createElement("section", {
    className: 'bh-panel mc-detail-block'
  }, /*#__PURE__*/react.createElement("h3", null, "Saved position & experience"), /*#__PURE__*/react.createElement("div", {
    className: 'mc-position'
  }, detail.position ? detail.position.map((n, i) => /*#__PURE__*/react.createElement("span", {
    key: i
  }, ['X', 'Y', 'Z'][i], " ", /*#__PURE__*/react.createElement("strong", null, n.toFixed(2)))) : /*#__PURE__*/react.createElement("span", null, "Position unavailable")), /*#__PURE__*/react.createElement("p", {
    className: 'mc-muted'
  }, detail.dimension || 'Dimension unavailable', " \xB7 Level ", value(detail.xp_level), " \xB7 XP ", value(detail.xp_points))), detail.saved_data_available && /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement("section", {
    className: 'bh-panel mc-detail-block'
  }, /*#__PURE__*/react.createElement("h3", null, "Inventory & equipment"), /*#__PURE__*/react.createElement(PlayerWidgets/* InventoryGrid */.rm, {
    items: detail.inventory,
    uuid: detail.live ? selected.uuid || undefined : undefined,
    onUpdated: () => refreshDetail()
  })), /*#__PURE__*/react.createElement("section", {
    className: 'bh-panel mc-detail-block'
  }, /*#__PURE__*/react.createElement("h3", null, "Ender chest"), /*#__PURE__*/react.createElement(PlayerWidgets/* InventoryGrid */.rm, {
    items: detail.ender_chest,
    ender: true,
    uuid: detail.live ? selected.uuid || undefined : undefined,
    onUpdated: () => refreshDetail()
  }))), selected.uuid && /*#__PURE__*/react.createElement(PlayerWidgets/* PlayerControls */.qz, {
    uuid: selected.uuid,
    detail: detail,
    onUpdated: () => {
      refreshDetail();
      mutate();
    }
  }), detail.stats_available && /*#__PURE__*/react.createElement("div", {
    className: 'mc-split'
  }, items('Blocks broken', detail.blocks_broken), items('Entities killed', detail.entities_killed), items('Items used', detail.items_used)))))));
};
/* harmony default export */ const PlayersPage = (() => /*#__PURE__*/react.createElement(shared/* FeatureGate */.WT, null, /*#__PURE__*/react.createElement(PlayersPanel, null)));

/***/ }

}]);