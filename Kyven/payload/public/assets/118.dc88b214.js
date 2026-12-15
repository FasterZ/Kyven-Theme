"use strict";
(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[118],{

/***/ 3761
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _api_http__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4134);

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async (uuid, file, content) => {
  await _api_http__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay.post(`/api/client/servers/${uuid}/files/write`, content, {
    params: {
      file
    },
    headers: {
      'Content-Type': 'text/plain'
    }
  });
});

/***/ },

/***/ 118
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
/* harmony import */ var _api_server_files_saveFileContents__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(3761);
/* harmony import */ var _components_FlashMessageRender__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(713);
/* harmony import */ var _plugins_useFlash__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(5161);
/* harmony import */ var _components_server_events__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(9385);















const EulaModalFeature = () => {
  const [visible, setVisible] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const [loading, setLoading] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const uuid = _state_server__WEBPACK_IMPORTED_MODULE_2__/* .ServerContext */ .P.useStoreState(state => state.server.data.uuid);
  const status = _state_server__WEBPACK_IMPORTED_MODULE_2__/* .ServerContext */ .P.useStoreState(state => state.status.value);
  const {
    clearFlashes,
    clearAndAddHttpError
  } = (0,_plugins_useFlash__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .A)();
  const {
    connected,
    instance
  } = _state_server__WEBPACK_IMPORTED_MODULE_2__/* .ServerContext */ .P.useStoreState(state => state.socket);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (!connected || !instance || status === 'running') return;
    const listener = line => {
      if (line.toLowerCase().indexOf('you need to agree to the eula in order to run the server') >= 0) {
        setVisible(true);
      }
    };
    instance.addListener(_components_server_events__WEBPACK_IMPORTED_MODULE_8__/* .SocketEvent */ .y.CONSOLE_OUTPUT, listener);
    return () => {
      instance.removeListener(_components_server_events__WEBPACK_IMPORTED_MODULE_8__/* .SocketEvent */ .y.CONSOLE_OUTPUT, listener);
    };
  }, [connected, instance, status]);
  const onAcceptEULA = () => {
    setLoading(true);
    clearFlashes('feature:eula');
    (0,_api_server_files_saveFileContents__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A)(uuid, 'eula.txt', 'eula=true').then(() => {
      if (status === 'offline' && instance) {
        instance.send(_components_server_events__WEBPACK_IMPORTED_MODULE_8__/* .SocketRequest */ .T.SET_STATE, 'restart');
      }
      setLoading(false);
      setVisible(false);
    }).catch(error => {
      console.error(error);
      clearAndAddHttpError({
        key: 'feature:eula',
        error
      });
    }).then(() => setLoading(false));
  };
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    clearFlashes('feature:eula');
  }, []);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Modal__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, {
    visible: visible,
    onDismissed: () => setVisible(false),
    closeOnBackground: false,
    showSpinnerOverlay: loading
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledFlashMessageRender, {
    key: 'feature:eula'
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledH, null, "Accept Minecraft\xAE EULA"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledP, null, "By pressing ", '"I Accept"', " below you are indicating your agreement to the\xA0", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledA, {
    target: '_blank',
    rel: 'noreferrer noopener',
    href: "https://www.minecraft.net/eula"
  }, "Minecraft\xAE EULA"), "."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledButton, {
    isSecondary: true,
    onClick: () => setVisible(false)
  }, "Cancel"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledButton2, {
    onClick: onAcceptEULA
  }, "I Accept")));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (EulaModalFeature);
var _StyledFlashMessageRender = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_FlashMessageRender__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A).withConfig({
  displayName: "EulaModalFeature___StyledFlashMessageRender",
  componentId: "sc-43378k-0"
})({
  "marginBottom": "1rem"
});
var _StyledH = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("h2").withConfig({
  displayName: "EulaModalFeature___StyledH",
  componentId: "sc-43378k-1"
})({
  "fontSize": "1.5rem",
  "lineHeight": "2rem",
  "marginBottom": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(236, 233, 245, var(--tw-text-opacity))"
});
var _StyledP = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("p").withConfig({
  displayName: "EulaModalFeature___StyledP",
  componentId: "sc-43378k-2"
})({
  "--tw-text-opacity": "1",
  "color": "rgba(201, 195, 217, var(--tw-text-opacity))"
});
var _StyledA = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("a").withConfig({
  displayName: "EulaModalFeature___StyledA",
  componentId: "sc-43378k-3"
})({
  "--tw-text-opacity": "1",
  "color": "rgba(201, 180, 254, var(--tw-text-opacity))",
  "textDecoration": "underline",
  "transitionProperty": "background-color, border-color, color, fill, stroke",
  "transitionTimingFunction": "cubic-bezier(0.4, 0, 0.2, 1)",
  "transitionDuration": "150ms",
  ":hover": {
    "--tw-text-opacity": "1",
    "color": "rgba(127, 80, 242, var(--tw-text-opacity))"
  }
});
var _StyledDiv = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "EulaModalFeature___StyledDiv",
  componentId: "sc-43378k-4"
})({
  "marginTop": "2rem",
  "alignItems": "center",
  "justifyContent": "flex-end",
  "@media (min-width: 640px)": {
    "display": "flex"
  }
});
var _StyledButton = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_elements_Button__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Ay).withConfig({
  displayName: "EulaModalFeature___StyledButton",
  componentId: "sc-43378k-5"
})({
  "width": "100%",
  "borderColor": "rgba(0, 0, 0, 0)",
  "@media (min-width: 640px)": {
    "width": "auto"
  }
});
var _StyledButton2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_elements_Button__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Ay).withConfig({
  displayName: "EulaModalFeature___StyledButton2",
  componentId: "sc-43378k-6"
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