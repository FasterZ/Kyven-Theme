"use strict";
(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[987],{

/***/ 6987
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
/* harmony import */ var _api_server_setSelectedDockerImage__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(766);
/* harmony import */ var _components_FlashMessageRender__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(713);
/* harmony import */ var _plugins_useFlash__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(5161);
/* harmony import */ var _components_server_events__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(9385);
/* harmony import */ var _components_elements_Select__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(4254);
/* harmony import */ var _plugins_useWebsocketEvent__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(2246);
/* harmony import */ var _components_elements_Can__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(7418);
/* harmony import */ var _api_swr_getServerStartup__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(1071);
/* harmony import */ var _components_elements_InputSpinner__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(9825);




















const MATCH_ERRORS = ['minecraft 1.17 requires running the server with java 16 or above', 'minecraft 1.18 requires running the server with java 17 or above', 'java.lang.unsupportedclassversionerror', 'unsupported major.minor version', 'has been compiled by a more recent version of the java runtime'];
const JavaVersionModalFeature = () => {
  const [visible, setVisible] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const [loading, setLoading] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const [selectedVersion, setSelectedVersion] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
  const uuid = _state_server__WEBPACK_IMPORTED_MODULE_2__/* .ServerContext */ .P.useStoreState(state => state.server.data.uuid);
  const status = _state_server__WEBPACK_IMPORTED_MODULE_2__/* .ServerContext */ .P.useStoreState(state => state.status.value);
  const {
    clearFlashes,
    clearAndAddHttpError
  } = (0,_plugins_useFlash__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .A)();
  const {
    instance
  } = _state_server__WEBPACK_IMPORTED_MODULE_2__/* .ServerContext */ .P.useStoreState(state => state.socket);
  const {
    data,
    isValidating,
    mutate
  } = (0,_api_swr_getServerStartup__WEBPACK_IMPORTED_MODULE_12__/* ["default"] */ .A)(uuid, null, {
    revalidateOnMount: false
  });
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (!visible) return;
    mutate().then(value => {
      setSelectedVersion(Object.values((value === null || value === void 0 ? void 0 : value.dockerImages) || [])[0] || '');
    });
  }, [visible]);
  (0,_plugins_useWebsocketEvent__WEBPACK_IMPORTED_MODULE_10__/* ["default"] */ .A)(_components_server_events__WEBPACK_IMPORTED_MODULE_8__/* .SocketEvent */ .y.CONSOLE_OUTPUT, data => {
    if (status === 'running') return;
    if (MATCH_ERRORS.some(p => data.toLowerCase().includes(p.toLowerCase()))) {
      setVisible(true);
    }
  });
  const updateJava = () => {
    setLoading(true);
    clearFlashes('feature:javaVersion');
    (0,_api_server_setSelectedDockerImage__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A)(uuid, selectedVersion).then(() => {
      if (status === 'offline' && instance) {
        instance.send(_components_server_events__WEBPACK_IMPORTED_MODULE_8__/* .SocketRequest */ .T.SET_STATE, 'restart');
      }
      setVisible(false);
    }).catch(error => clearAndAddHttpError({
      key: 'feature:javaVersion',
      error
    })).then(() => setLoading(false));
  };
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    clearFlashes('feature:javaVersion');
  }, []);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Modal__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, {
    visible: visible,
    onDismissed: () => setVisible(false),
    closeOnBackground: false,
    showSpinnerOverlay: loading
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledFlashMessageRender, {
    key: 'feature:javaVersion'
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledH, null, "Unsupported Java Version"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledP, null, "This server is currently running an unsupported version of Java and cannot be started.", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Can__WEBPACK_IMPORTED_MODULE_11__/* ["default"] */ .A, {
    action: 'startup.docker-image'
  }, "\xA0Please select a supported version from the list below to continue starting the server.")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Can__WEBPACK_IMPORTED_MODULE_11__/* ["default"] */ .A, {
    action: 'startup.docker-image'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_InputSpinner__WEBPACK_IMPORTED_MODULE_13__/* ["default"] */ .A, {
    visible: !data || isValidating
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Select__WEBPACK_IMPORTED_MODULE_9__/* ["default"] */ .A, {
    disabled: !data,
    onChange: e => setSelectedVersion(e.target.value)
  }, !data ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("option", {
    disabled: true
  }) : Object.keys(data.dockerImages).map(key => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("option", {
    key: key,
    value: data.dockerImages[key]
  }, key)))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv2, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledButton, {
    isSecondary: true,
    onClick: () => setVisible(false)
  }, "Cancel"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Can__WEBPACK_IMPORTED_MODULE_11__/* ["default"] */ .A, {
    action: 'startup.docker-image'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledButton2, {
    onClick: updateJava
  }, "Update Docker Image"))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (JavaVersionModalFeature);
var _StyledFlashMessageRender = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_FlashMessageRender__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A).withConfig({
  displayName: "JavaVersionModalFeature___StyledFlashMessageRender",
  componentId: "sc-15l9se1-0"
})({
  "marginBottom": "1rem"
});
var _StyledH = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("h2").withConfig({
  displayName: "JavaVersionModalFeature___StyledH",
  componentId: "sc-15l9se1-1"
})({
  "fontSize": "1.5rem",
  "lineHeight": "2rem",
  "marginBottom": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(236, 233, 245, var(--tw-text-opacity))"
});
var _StyledP = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("p").withConfig({
  displayName: "JavaVersionModalFeature___StyledP",
  componentId: "sc-15l9se1-2"
})({
  "marginTop": "1rem"
});
var _StyledDiv = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "JavaVersionModalFeature___StyledDiv",
  componentId: "sc-15l9se1-3"
})({
  "marginTop": "1rem"
});
var _StyledDiv2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "JavaVersionModalFeature___StyledDiv2",
  componentId: "sc-15l9se1-4"
})({
  "marginTop": "2rem",
  "display": "flex",
  "flexDirection": "column",
  "justifyContent": "flex-end",
  "> :not([hidden]) ~ :not([hidden])": {
    "--tw-space-y-reverse": 0,
    "marginTop": "calc(1rem * calc(1 - var(--tw-space-y-reverse)))",
    "marginBottom": "calc(1rem * var(--tw-space-y-reverse))"
  },
  "@media (min-width: 640px)": {
    "flexDirection": "row",
    "> :not([hidden]) ~ :not([hidden])": {
      "--tw-space-x-reverse": 0,
      "marginRight": "calc(1rem * var(--tw-space-x-reverse))",
      "marginLeft": "calc(1rem * calc(1 - var(--tw-space-x-reverse)))",
      "--tw-space-y-reverse": 0,
      "marginTop": "calc(0px * calc(1 - var(--tw-space-y-reverse)))",
      "marginBottom": "calc(0px * var(--tw-space-y-reverse))"
    }
  }
});
var _StyledButton = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_elements_Button__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Ay).withConfig({
  displayName: "JavaVersionModalFeature___StyledButton",
  componentId: "sc-15l9se1-5"
})({
  "width": "100%",
  "@media (min-width: 640px)": {
    "width": "auto"
  }
});
var _StyledButton2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_elements_Button__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Ay).withConfig({
  displayName: "JavaVersionModalFeature___StyledButton2",
  componentId: "sc-15l9se1-6"
})({
  "width": "100%",
  "@media (min-width: 640px)": {
    "width": "auto"
  }
});

/***/ }

}]);