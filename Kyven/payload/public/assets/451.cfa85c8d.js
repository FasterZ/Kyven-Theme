"use strict";
(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[451],{

/***/ 451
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













const HytaleOauthRequireFeature = () => {
  const [visible, setVisible] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const [link, setLink] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
  const status = _state_server__WEBPACK_IMPORTED_MODULE_2__/* .ServerContext */ .P.useStoreState(state => state.status.value);
  const {
    clearFlashes
  } = (0,_plugins_useFlash__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A)();
  const {
    connected,
    instance
  } = _state_server__WEBPACK_IMPORTED_MODULE_2__/* .ServerContext */ .P.useStoreState(state => state.socket);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (!connected || !instance || status === 'running') return;
    const listener = line => {
      if (line.match(/https:\/\/oauth\.accounts\.hytale\.com\/oauth2\/device\/verify\?user_code=(.*)/i)) {
        setLink(line);
        setVisible(true);
      }
    };
    instance.addListener(_components_server_events__WEBPACK_IMPORTED_MODULE_7__/* .SocketEvent */ .y.CONSOLE_OUTPUT, listener);
    return () => {
      instance.removeListener(_components_server_events__WEBPACK_IMPORTED_MODULE_7__/* .SocketEvent */ .y.CONSOLE_OUTPUT, listener);
    };
  }, [connected, instance, status]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    clearFlashes('feature:hytaleOauth');
  }, []);
  const handleLogin = () => {
    if (link) {
      window.open(link, '_blank', 'noopener,noreferrer');
      setVisible(false);
      setLink('');
    }
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Modal__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, {
    visible: visible,
    onDismissed: () => {
      setVisible(false);
      setLink('');
    },
    closeOnBackground: false,
    showSpinnerOverlay: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledFlashMessageRender, {
    key: 'feature:hytaleOauth'
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledH, null, "Authentication Required"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledP, null, "You need to authenticate with your Hytale account to download or update server files. Please log in to continue."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledButton, {
    isSecondary: true,
    onClick: () => setVisible(false)
  }, "Cancel"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledButton2, {
    onClick: handleLogin
  }, "Log in")));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (HytaleOauthRequireFeature);
var _StyledFlashMessageRender = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_FlashMessageRender__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A).withConfig({
  displayName: "HytaleOauthRequireFeature___StyledFlashMessageRender",
  componentId: "sc-14e0vh3-0"
})({
  "marginBottom": "1rem"
});
var _StyledH = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("h2").withConfig({
  displayName: "HytaleOauthRequireFeature___StyledH",
  componentId: "sc-14e0vh3-1"
})({
  "fontSize": "1.5rem",
  "lineHeight": "2rem",
  "marginBottom": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(236, 233, 245, var(--tw-text-opacity))"
});
var _StyledP = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("p").withConfig({
  displayName: "HytaleOauthRequireFeature___StyledP",
  componentId: "sc-14e0vh3-2"
})({
  "--tw-text-opacity": "1",
  "color": "rgba(201, 195, 217, var(--tw-text-opacity))"
});
var _StyledDiv = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "HytaleOauthRequireFeature___StyledDiv",
  componentId: "sc-14e0vh3-3"
})({
  "marginTop": "2rem",
  "alignItems": "center",
  "justifyContent": "flex-end",
  "@media (min-width: 640px)": {
    "display": "flex"
  }
});
var _StyledButton = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_elements_Button__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Ay).withConfig({
  displayName: "HytaleOauthRequireFeature___StyledButton",
  componentId: "sc-14e0vh3-4"
})({
  "width": "100%",
  "borderColor": "rgba(0, 0, 0, 0)",
  "@media (min-width: 640px)": {
    "width": "auto"
  }
});
var _StyledButton2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_elements_Button__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Ay).withConfig({
  displayName: "HytaleOauthRequireFeature___StyledButton2",
  componentId: "sc-14e0vh3-5"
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