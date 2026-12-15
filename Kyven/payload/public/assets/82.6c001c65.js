"use strict";
(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[82,687],{

/***/ 3082
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7810);
/* harmony import */ var _shared__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(8459);
/* harmony import */ var _PluginsPage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(5687);



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (() => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_shared__WEBPACK_IMPORTED_MODULE_1__/* .FeatureGate */ .WT, {
  mods: true
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_PluginsPage__WEBPACK_IMPORTED_MODULE_2__.PluginsPanel, {
  mods: true
})));

/***/ },

/***/ 5687
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PluginsPanel: () => (/* binding */ PluginsPanel),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7810);
/* harmony import */ var _fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(4457);
/* harmony import */ var _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7648);
/* harmony import */ var _api_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(4134);
/* harmony import */ var _components_elements_Can__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(7418);
/* harmony import */ var _components_elements_dialog__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(7995);
/* harmony import */ var _components_runtime_profile__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(8958);
/* harmony import */ var _shared__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(8459);








const PluginsPanel = _ref => {
  let {
    mods = false
  } = _ref;
  const server = (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .useServer */ .ZR)();
  const base = (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .apiBase */ .av)(server.id);
  const features = (0,_components_runtime_profile__WEBPACK_IMPORTED_MODULE_6__/* .minecraftFeatures */ .v)(server);
  const loader = mods ? features.modLoader : features.loader;
  const [provider, setProvider] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('modrinth');
  const [game, setGame] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)((0,_components_runtime_profile__WEBPACK_IMPORTED_MODULE_6__/* .runtimeProfile */ .k)(server).version || '');
  const [draft, setDraft] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [query, setQuery] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [offset, setOffset] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const [project, setProject] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [version, setVersion] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [confirm, setConfirm] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [pending, setPending] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [failure, setFailure] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [message, setMessage] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const catalog = mods ? 'mods' : 'plugins';
  const {
    data: games,
    error: gameError
  } = (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .useData */ .Ez)(base + '/game-versions');
  const providerQuery = mods ? '' : `&provider=${provider}`;
  const {
    data,
    error
  } = (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .useData */ .Ez)(game ? `${base}/${catalog}?game_version=${encodeURIComponent(game)}&query=${encodeURIComponent(query)}&offset=${offset}${providerQuery}` : null);
  const {
    data: versions,
    error: versionError
  } = (0,_shared__WEBPACK_IMPORTED_MODULE_7__/* .useData */ .Ez)(project && game ? `${base}/${catalog}/${project.id}/versions?game_version=${encodeURIComponent(game)}${mods ? '' : `&provider=${provider}`}` : null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setOffset(0);
    setProject(null);
    setVersion('');
    setMessage('');
  }, [game, query, provider]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    var _document$getElementB;
    if (project) (_document$getElementB = document.getElementById('mc-version-panel')) === null || _document$getElementB === void 0 ? void 0 : _document$getElementB.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }, [project]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!mods && loader !== 'paper' && provider === 'hangar') setProvider('modrinth');
  }, [loader, mods, provider]);
  const selected = versions === null || versions === void 0 ? void 0 : versions.versions.find(item => item.id === version);
  const installButton = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    className: 'bh-button bh-primary',
    disabled: !selected || pending,
    onClick: () => setConfirm(true)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_1__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__/* .faDownload */ .cbP
  }), pending ? 'Installing…' : 'Install add-on');
  const install = () => {
    if (!project || !selected || pending) return;
    setConfirm(false);
    setPending(true);
    setFailure('');
    setMessage('');
    const body = {
      project: project.id,
      version: selected.id,
      game_version: game
    };
    if (!mods) body.provider = provider;
    _api_http__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .Ay.post(`${base}/${catalog}/install`, body, {
      timeout: 180000
    }).then(_ref2 => {
      var _result$dependencies;
      let {
        data: result
      } = _ref2;
      return setMessage(`Installed ${result.path}. Restart your server to load this add-on.${((_result$dependencies = result.dependencies) === null || _result$dependencies === void 0 ? void 0 : _result$dependencies.length) ? ' Install its required dependencies before restarting.' : ''}`);
    }).catch(e => setFailure((0,_api_http__WEBPACK_IMPORTED_MODULE_3__/* .httpErrorToHuman */ .Tn)(e))).finally(() => setPending(false));
  };
  const heading = mods ? 'Mods Manager' : 'Plugins Manager';
  const providerLabel = provider === 'hangar' ? 'Hangar' : 'Modrinth';
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-page'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_shared__WEBPACK_IMPORTED_MODULE_7__/* .PageHeading */ .Av, {
    title: heading,
    description: mods ? 'Find compatible mod releases and install them to /mods.' : 'Find compatible Paper plugins from Modrinth or Hangar.'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
    className: 'mc-chip'
  }, loader === 'paper' ? 'Paper' : loader === 'spigot' ? 'Spigot' : loader, " server")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("section", {
    className: 'bh-panel mc-plugin-toolbar'
  }, !mods && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", null, "Catalog", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("select", {
    "aria-label": 'Plugin catalog',
    value: provider,
    onChange: event => setProvider(event.target.value),
    disabled: pending || loader !== 'paper' && provider === 'hangar'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("option", {
    value: 'modrinth'
  }, "Modrinth"), loader === 'paper' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("option", {
    value: 'hangar'
  }, "Hangar")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("small", null, loader === 'paper' ? 'Hangar results are filtered to stable Paper releases.' : 'Hangar is available for Paper servers; Modrinth remains available here.')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", null, "Minecraft version", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("select", {
    "aria-label": mods ? 'Mod Minecraft version' : 'Plugin Minecraft version',
    value: game,
    onChange: event => setGame(event.target.value),
    disabled: pending
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("option", {
    value: ''
  }, "Select your server version"), games === null || games === void 0 ? void 0 : games.versions.map(item => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("option", {
    value: item,
    key: item
  }, item)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("form", {
    onSubmit: event => {
      event.preventDefault();
      setQuery(draft);
      setOffset(0);
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", {
    className: 'mc-search'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_1__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__/* .faSearch */ .MjD
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("input", {
    "aria-label": 'Search add-ons',
    placeholder: 'Search add-ons, e.g. LuckPerms…',
    value: draft,
    onChange: event => setDraft(event.target.value),
    disabled: !game || pending
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    className: 'bh-button bh-primary',
    type: 'submit',
    disabled: !game || pending
  }, "Search"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_shared__WEBPACK_IMPORTED_MODULE_7__/* .LoadError */ .Xb, {
    error: gameError || error
  }), failure && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'bh-error',
    role: 'alert'
  }, failure), message && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-success',
    role: 'status'
  }, message), !game ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_shared__WEBPACK_IMPORTED_MODULE_7__/* .Empty */ .Sv, null, "Choose the Minecraft version currently running on your server to find compatible add-ons.") : !data && !error ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_shared__WEBPACK_IMPORTED_MODULE_7__/* .Empty */ .Sv, null, "Loading compatible add-ons\u2026") : data && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-result-meta'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", null, data.total.toLocaleString(), " matching projects"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", null, "Stable releases \xB7 ", providerLabel, " \xB7 ", loader, " compatibility")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-plugin-grid'
  }, data.items.map(item => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("article", {
    className: `bh-panel mc-plugin-card ${(project === null || project === void 0 ? void 0 : project.id) === item.id ? 'selected' : ''}`,
    key: item.id
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-plugin-card-title'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
    className: 'mc-plugin-icon'
  }, item.icon ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    src: item.icon,
    alt: '',
    loading: 'lazy',
    onError: event => {
      event.currentTarget.style.display = 'none';
    }
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_1__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__/* .faPuzzlePiece */ ._Xl
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h2", null, item.title), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("small", null, "by ", item.author))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, item.description), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-plugin-card-footer'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_1__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__/* .faDownload */ .cbP
  }), item.downloads.toLocaleString()), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    className: 'bh-button',
    disabled: pending,
    onClick: () => {
      setProject(item);
      setVersion('');
      setFailure('');
    }
  }, "Choose version"))))), !data.items.length && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_shared__WEBPACK_IMPORTED_MODULE_7__/* .Empty */ .Sv, null, "No compatible projects found. Try another search or page."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-pagination'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    className: 'bh-button',
    disabled: offset === 0 || pending,
    onClick: () => setOffset(Math.max(0, offset - 12))
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_1__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__/* .faChevronLeft */ .Wzs
  }), "Previous"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", null, Math.floor(offset / 12) + 1), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    className: 'bh-button',
    disabled: offset + 12 >= data.total || pending,
    onClick: () => setOffset(offset + 12)
  }, "Next", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_1__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__/* .faChevronRight */ .XkK
  })))), project && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("section", {
    id: 'mc-version-panel',
    className: 'bh-panel mc-plugin-version-panel'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h2", null, "Install ", project.title), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, "Minecraft ", game, " \xB7 ", loader, " \xB7 ", mods ? 'Modrinth' : providerLabel, " stable releases")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_shared__WEBPACK_IMPORTED_MODULE_7__/* .LoadError */ .Xb, {
    error: versionError
  }), !versions && !versionError ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_shared__WEBPACK_IMPORTED_MODULE_7__/* .Empty */ .Sv, null, "Loading release versions\u2026") : !(versions === null || versions === void 0 ? void 0 : versions.versions.length) ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_shared__WEBPACK_IMPORTED_MODULE_7__/* .Empty */ .Sv, null, "No stable compatible JAR releases were found.") : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-download-controls'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", null, "Add-on release", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("select", {
    "aria-label": 'Add-on release',
    value: version,
    onChange: event => setVersion(event.target.value),
    disabled: pending
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("option", {
    value: ''
  }, "Select a release"), versions.versions.map(item => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("option", {
    value: item.id,
    key: item.id
  }, item.name, " \u2014 ", item.published ? new Date(item.published).toLocaleDateString() : 'Release')))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_elements_Can__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A, {
    action: 'file.create'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_elements_Can__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A, {
    action: 'file.read'
  }, mods ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_elements_Can__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A, {
    action: 'file.update'
  }, installButton) : installButton))), selected && selected.dependencies.length > 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-notice'
  }, "Required dependencies must also be installed: ", selected.dependencies.map((dependency, index) => dependency.provider === 'hangar' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
    key: index
  }, dependency.name || `Hangar project ${dependency.project_id}`) : dependency.project_id ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("a", {
    href: `https://modrinth.com/project/${encodeURIComponent(dependency.project_id)}`,
    target: '_blank',
    rel: 'noreferrer',
    key: index
  }, dependency.project_id) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
    key: index
  }, dependency.version_id || dependency.name || 'See project documentation'))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    className: 'mc-notice'
  }, "Existing JAR files are preserved. When updating an add-on, remove its older JAR before restarting so only one version is loaded."))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_elements_dialog__WEBPACK_IMPORTED_MODULE_5__/* .Dialog */ .lG.Confirm, {
    open: confirm,
    onClose: () => setConfirm(false),
    title: `Install ${(project === null || project === void 0 ? void 0 : project.title) || (mods ? 'mod' : 'plugin')}?`,
    confirm: 'Install add-on',
    onConfirmed: install
  }, "Install ", selected === null || selected === void 0 ? void 0 : selected.name, " for Minecraft ", game, " into ", mods ? '/mods' : '/plugins', ". A server restart is needed to load it.", (selected === null || selected === void 0 ? void 0 : selected.dependencies.length) ? ' This release also requires dependencies listed on the page.' : ''));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (() => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_shared__WEBPACK_IMPORTED_MODULE_7__/* .FeatureGate */ .WT, {
  plugins: true
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(PluginsPanel, null)));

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