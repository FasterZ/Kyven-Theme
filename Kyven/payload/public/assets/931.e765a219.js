"use strict";
(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[931],{

/***/ 931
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
/* harmony import */ var easy_peasy__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(5298);





















const SteamDiskSpaceFeature = () => {
  const [visible, setVisible] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const [loading] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const status = _state_server__WEBPACK_IMPORTED_MODULE_2__/* .ServerContext */ .P.useStoreState(state => state.status.value);
  const {
    clearFlashes
  } = (0,_plugins_useFlash__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A)();
  const {
    connected,
    instance
  } = _state_server__WEBPACK_IMPORTED_MODULE_2__/* .ServerContext */ .P.useStoreState(state => state.socket);
  const isAdmin = (0,easy_peasy__WEBPACK_IMPORTED_MODULE_8__/* .useStoreState */ .O$)(state => state.user.data.rootAdmin);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (!connected || !instance || status === 'running') return;
    const errors = ['steamcmd needs 250mb of free disk space to update', '0x202 after update job'];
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
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    clearFlashes('feature:steamDiskSpace');
  }, []);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Modal__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, {
    visible: visible,
    onDismissed: () => setVisible(false),
    closeOnBackground: false,
    showSpinnerOverlay: loading
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledFlashMessageRender, {
    key: 'feature:steamDiskSpace'
  }), isAdmin ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledH, null, "Out of available disk space...")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledP, null, "This server has run out of available disk space and cannot complete the install or update process."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledP2, null, "Ensure the machine has enough disk space by typing", ' ', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledCode, null, "df -h"), " on the machine hosting this server. Delete files or increase the available disk space to resolve the issue."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv2, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledButton, {
    onClick: () => setVisible(false)
  }, "Close"))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv3, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledH2, null, "Out of available disk space...")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledP3, null, "This server has run out of available disk space and cannot complete the install or update process. Please get in touch with the administrator(s) and inform them of disk space issues."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv4, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledButton2, {
    onClick: () => setVisible(false)
  }, "Close"))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SteamDiskSpaceFeature);
var _StyledFlashMessageRender = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_FlashMessageRender__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A).withConfig({
  displayName: "SteamDiskSpaceFeature___StyledFlashMessageRender",
  componentId: "sc-1ak76ba-0"
})({
  "marginBottom": "1rem"
});
var _StyledDiv = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "SteamDiskSpaceFeature___StyledDiv",
  componentId: "sc-1ak76ba-1"
})({
  "marginTop": "1rem",
  "alignItems": "center",
  "@media (min-width: 640px)": {
    "display": "flex"
  }
});
var _StyledH = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("h2").withConfig({
  displayName: "SteamDiskSpaceFeature___StyledH",
  componentId: "sc-1ak76ba-2"
})({
  "fontSize": "1.5rem",
  "lineHeight": "2rem",
  "marginBottom": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(236, 233, 245, var(--tw-text-opacity))"
});
var _StyledP = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("p").withConfig({
  displayName: "SteamDiskSpaceFeature___StyledP",
  componentId: "sc-1ak76ba-3"
})({
  "marginTop": "1rem"
});
var _StyledP2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("p").withConfig({
  displayName: "SteamDiskSpaceFeature___StyledP2",
  componentId: "sc-1ak76ba-4"
})({
  "marginTop": "1rem"
});
var _StyledCode = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("code").withConfig({
  displayName: "SteamDiskSpaceFeature___StyledCode",
  componentId: "sc-1ak76ba-5"
})({
  "fontFamily": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(16, 16, 18, var(--tw-bg-opacity))",
  "borderRadius": "0.25rem",
  "paddingTop": "0.25rem",
  "paddingBottom": "0.25rem",
  "paddingLeft": "0.5rem",
  "paddingRight": "0.5rem"
});
var _StyledDiv2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "SteamDiskSpaceFeature___StyledDiv2",
  componentId: "sc-1ak76ba-6"
})({
  "marginTop": "2rem",
  "alignItems": "center",
  "justifyContent": "flex-end",
  "@media (min-width: 640px)": {
    "display": "flex"
  }
});
var _StyledButton = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_elements_Button__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Ay).withConfig({
  displayName: "SteamDiskSpaceFeature___StyledButton",
  componentId: "sc-1ak76ba-7"
})({
  "width": "100%",
  "borderColor": "rgba(0, 0, 0, 0)",
  "@media (min-width: 640px)": {
    "width": "auto"
  }
});
var _StyledDiv3 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "SteamDiskSpaceFeature___StyledDiv3",
  componentId: "sc-1ak76ba-8"
})({
  "marginTop": "1rem",
  "alignItems": "center",
  "@media (min-width: 640px)": {
    "display": "flex"
  }
});
var _StyledH2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("h2").withConfig({
  displayName: "SteamDiskSpaceFeature___StyledH2",
  componentId: "sc-1ak76ba-9"
})({
  "fontSize": "1.5rem",
  "lineHeight": "2rem",
  "marginBottom": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(236, 233, 245, var(--tw-text-opacity))"
});
var _StyledP3 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("p").withConfig({
  displayName: "SteamDiskSpaceFeature___StyledP3",
  componentId: "sc-1ak76ba-10"
})({
  "marginTop": "1rem"
});
var _StyledDiv4 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "SteamDiskSpaceFeature___StyledDiv4",
  componentId: "sc-1ak76ba-11"
})({
  "marginTop": "2rem",
  "alignItems": "center",
  "justifyContent": "flex-end",
  "@media (min-width: 640px)": {
    "display": "flex"
  }
});
var _StyledButton2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_elements_Button__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Ay).withConfig({
  displayName: "SteamDiskSpaceFeature___StyledButton2",
  componentId: "sc-1ak76ba-12"
})({
  "width": "100%",
  "borderColor": "rgba(0, 0, 0, 0)",
  "@media (min-width: 640px)": {
    "width": "auto"
  }
});

/***/ }

}]);