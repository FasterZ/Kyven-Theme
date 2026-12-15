"use strict";
(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[568],{

/***/ 5568
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4859);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7810);
/* harmony import */ var _state_server__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(9748);
/* harmony import */ var _components_elements_Modal__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(6015);
/* harmony import */ var _components_elements_Button__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(6454);
/* harmony import */ var _components_FlashMessageRender__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(713);
/* harmony import */ var _plugins_useFlash__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(5161);
/* harmony import */ var _components_server_events__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(9385);
/* harmony import */ var _components_elements_Field__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(8332);
/* harmony import */ var _api_server_updateStartupVariable__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(7952);
/* harmony import */ var formik__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(4768);

















const GSLTokenModalFeature = () => {
  const [visible, setVisible] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const [loading, setLoading] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const uuid = _state_server__WEBPACK_IMPORTED_MODULE_2__/* .ServerContext */ .P.useStoreState(state => state.server.data.uuid);
  const status = _state_server__WEBPACK_IMPORTED_MODULE_2__/* .ServerContext */ .P.useStoreState(state => state.status.value);
  const {
    clearFlashes,
    clearAndAddHttpError
  } = (0,_plugins_useFlash__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A)();
  const {
    connected,
    instance
  } = _state_server__WEBPACK_IMPORTED_MODULE_2__/* .ServerContext */ .P.useStoreState(state => state.socket);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (!connected || !instance || status === 'running') return;
    const errors = ['(gsl token expired)', '(account not found)'];
    const listener = line => {
      if (errors.some(p => line.toLowerCase().includes(p))) {
        setVisible(true);
      }
    };
    instance.addListener(_components_server_events__WEBPACK_IMPORTED_MODULE_7__/* .SocketEvent */ .y.CONSOLE_OUTPUT, listener);
    return () => {
      instance.removeListener(_components_server_events__WEBPACK_IMPORTED_MODULE_7__/* .SocketEvent */ .y.CONSOLE_OUTPUT, listener);
    };
  }, [connected, instance, status]);
  const updateGSLToken = values => {
    setLoading(true);
    clearFlashes('feature:gslToken');
    (0,_api_server_updateStartupVariable__WEBPACK_IMPORTED_MODULE_9__/* ["default"] */ .A)(uuid, 'STEAM_ACC', values.gslToken).then(() => {
      if (instance) {
        instance.send(_components_server_events__WEBPACK_IMPORTED_MODULE_7__/* .SocketRequest */ .T.SET_STATE, 'restart');
      }
      setLoading(false);
      setVisible(false);
    }).catch(error => {
      console.error(error);
      clearAndAddHttpError({
        key: 'feature:gslToken',
        error
      });
    }).then(() => setLoading(false));
  };
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    clearFlashes('feature:gslToken');
  }, []);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(formik__WEBPACK_IMPORTED_MODULE_10__/* .Formik */ .l1, {
    onSubmit: updateGSLToken,
    initialValues: {
      gslToken: ''
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Modal__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, {
    visible: visible,
    onDismissed: () => setVisible(false),
    closeOnBackground: false,
    showSpinnerOverlay: loading
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledFlashMessageRender, {
    key: 'feature:gslToken'
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(formik__WEBPACK_IMPORTED_MODULE_10__/* .Form */ .lV, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledH, null, "Invalid GSL token!"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledP, null, "It seems like your Gameserver Login Token (GSL token) is invalid or has expired."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledP2, null, "You can either generate a new one and enter it below or leave the field blank to remove it completely."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Field__WEBPACK_IMPORTED_MODULE_8__/* ["default"] */ .A, {
    name: 'gslToken',
    label: 'GSL Token',
    description: 'Visit https://steamcommunity.com/dev/managegameservers to generate a token.',
    autoFocus: true
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv2, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledButton, {
    type: 'submit'
  }, "Update GSL Token")))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (GSLTokenModalFeature);
var _StyledFlashMessageRender = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_FlashMessageRender__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A).withConfig({
  displayName: "GSLTokenModalFeature___StyledFlashMessageRender",
  componentId: "sc-1r409kx-0"
})({
  "marginBottom": "1rem"
});
var _StyledH = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("h2").withConfig({
  displayName: "GSLTokenModalFeature___StyledH",
  componentId: "sc-1r409kx-1"
})({
  "fontSize": "1.5rem",
  "lineHeight": "2rem",
  "marginBottom": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(236, 233, 245, var(--tw-text-opacity))"
});
var _StyledP = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("p").withConfig({
  displayName: "GSLTokenModalFeature___StyledP",
  componentId: "sc-1r409kx-2"
})({
  "marginTop": "1rem"
});
var _StyledP2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("p").withConfig({
  displayName: "GSLTokenModalFeature___StyledP2",
  componentId: "sc-1r409kx-3"
})({
  "marginTop": "1rem"
});
var _StyledDiv = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "GSLTokenModalFeature___StyledDiv",
  componentId: "sc-1r409kx-4"
})({
  "alignItems": "center",
  "marginTop": "1rem",
  "@media (min-width: 640px)": {
    "display": "flex"
  }
});
var _StyledDiv2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "GSLTokenModalFeature___StyledDiv2",
  componentId: "sc-1r409kx-5"
})({
  "marginTop": "2rem",
  "alignItems": "center",
  "justifyContent": "flex-end",
  "@media (min-width: 640px)": {
    "display": "flex"
  }
});
var _StyledButton = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_elements_Button__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Ay).withConfig({
  displayName: "GSLTokenModalFeature___StyledButton",
  componentId: "sc-1r409kx-6"
})({
  "marginTop": "1rem",
  "width": "100%",
  "@media (min-width: 640px)": {
    "marginTop": "0px",
    "marginLeft": "1rem",
    "width": "auto"
  }
});

/***/ }

}]);