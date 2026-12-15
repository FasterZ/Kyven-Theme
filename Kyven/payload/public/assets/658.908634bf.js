"use strict";
(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[658],{

/***/ 658
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7810);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7275);
/* harmony import */ var _api_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(4134);
/* harmony import */ var _components_elements_Can__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7418);
/* harmony import */ var _shared__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(8459);
/* harmony import */ var _PlayerWidgets__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(9464);






const Worlds = () => {
  const s = (0,_shared__WEBPACK_IMPORTED_MODULE_4__/* .useServer */ .ZR)(),
    base = (0,_shared__WEBPACK_IMPORTED_MODULE_4__/* .apiBase */ .av)(s.id),
    viewer = (0,react_router_dom__WEBPACK_IMPORTED_MODULE_1__/* .useLocation */ .zy)().pathname.endsWith('/world-viewer');
  const {
    data,
    error
  } = (0,_shared__WEBPACK_IMPORTED_MODULE_4__/* .useData */ .Ez)(base + '/worlds');
  const {
    data: bridge
  } = (0,_shared__WEBPACK_IMPORTED_MODULE_4__/* .useData */ .Ez)(base + '/utils', 5000);
  const [map, setMap] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(''),
    [failure, setFailure] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-page'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_shared__WEBPACK_IMPORTED_MODULE_4__/* .PageHeading */ .Av, {
    title: viewer ? 'World Viewer' : 'World Manager',
    description: viewer ? 'Real top-down maps from loaded server chunks.' : 'World folders detected from actual level.dat files.'
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_shared__WEBPACK_IMPORTED_MODULE_4__/* .LoadError */ .Xb, {
    error: error
  }), failure && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    className: 'bh-error'
  }, failure), viewer && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_PlayerWidgets__WEBPACK_IMPORTED_MODULE_5__/* .BridgeNotice */ .a_, null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'mc-plugin-grid'
  }, ((data === null || data === void 0 ? void 0 : data.worlds) || []).map(w => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("section", {
    className: 'bh-panel mc-detail-block',
    key: w.path
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h3", null, w.name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("code", null, w.path), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    className: 'mc-muted'
  }, "Existing world data"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_1__/* .Link */ .N_, {
    className: 'bh-button',
    to: `/server/${s.id}/files#${encodeURIComponent(w.path)}`
  }, "Manage files"), ((_bridge$state, _bridge$state$worlds) => {
    const live = bridge === null || bridge === void 0 ? void 0 : (_bridge$state = bridge.state) === null || _bridge$state === void 0 ? void 0 : (_bridge$state$worlds = _bridge$state.worlds) === null || _bridge$state$worlds === void 0 ? void 0 : _bridge$state$worlds.find(x => x.name === w.name);
    return live && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_elements_Can__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, {
      action: 'control.console'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
      className: 'bh-button',
      onClick: () => {
        setFailure('');
        setMap(live.uuid);
        _api_http__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .Ay.post(base + '/map', {
          world: live.uuid,
          x: Math.floor(live.spawn.x),
          z: Math.floor(live.spawn.z)
        }).catch(e => setFailure((0,_api_http__WEBPACK_IMPORTED_MODULE_2__/* .httpErrorToHuman */ .Tn)(e)));
      }
    }, "View spawn map"));
  })()))), data && !data.worlds.length && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_shared__WEBPACK_IMPORTED_MODULE_4__/* .Empty */ .Sv, null, "No saved world directories found yet."), map && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_PlayerWidgets__WEBPACK_IMPORTED_MODULE_5__/* .WorldMap */ .ht, {
    uuid: map,
    open: !!map,
    onClose: () => setMap('')
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (() => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_shared__WEBPACK_IMPORTED_MODULE_4__/* .FeatureGate */ .WT, {
  options: true
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(Worlds, null)));

/***/ }

}]);