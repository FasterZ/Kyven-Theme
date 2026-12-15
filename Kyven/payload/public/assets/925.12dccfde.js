"use strict";
(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[925],{

/***/ 5925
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
/* harmony import */ var _fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(4457);
/* harmony import */ var _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(7648);





























const PIDLimitModalFeature = () => {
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
    const errors = ['pthread_create failed', 'failed to create thread', 'unable to create thread', 'unable to create native thread', 'unable to create new native thread', 'exception in thread "craft async scheduler management thread"'];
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
    clearFlashes('feature:pidLimit');
  }, []);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Modal__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, {
    visible: visible,
    onDismissed: () => setVisible(false),
    closeOnBackground: false,
    showSpinnerOverlay: loading
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledFlashMessageRender, {
    key: 'feature:pidLimit'
  }), isAdmin ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledFontAwesomeIcon, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_10__/* .faExclamationTriangle */ .zpE,
    color: 'orange',
    size: '4x'
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledH, null, "Memory or process limit reached...")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledP, null, "This server has reached the maximum process or memory limit."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledP2, null, "Increasing ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledCode, null, "container_pid_limit"), " in the wings configuration, ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledCode2, null, "config.yml"), ", might help resolve this issue."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledP3, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("b", null, "Note: Wings must be restarted for the configuration file changes to take effect")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv2, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledButton, {
    onClick: () => setVisible(false)
  }, "Close"))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv3, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledFontAwesomeIcon2, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_10__/* .faExclamationTriangle */ .zpE,
    color: 'orange',
    size: '4x'
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledH2, null, "Possible resource limit reached...")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledP4, null, "This server is attempting to use more resources than allocated. Please contact the administrator and give them the error below."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledP5, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledCode3, null, "pthread_create failed, Possibly out of memory or process/resource limits reached")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv4, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledButton2, {
    onClick: () => setVisible(false)
  }, "Close"))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (PIDLimitModalFeature);
var _StyledFlashMessageRender = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_FlashMessageRender__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A).withConfig({
  displayName: "PIDLimitModalFeature___StyledFlashMessageRender",
  componentId: "sc-13l6tmn-0"
})({
  "marginBottom": "1rem"
});
var _StyledDiv = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "PIDLimitModalFeature___StyledDiv",
  componentId: "sc-13l6tmn-1"
})({
  "marginTop": "1rem",
  "alignItems": "center",
  "@media (min-width: 640px)": {
    "display": "flex"
  }
});
var _StyledFontAwesomeIcon = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_9__/* .FontAwesomeIcon */ .g).withConfig({
  displayName: "PIDLimitModalFeature___StyledFontAwesomeIcon",
  componentId: "sc-13l6tmn-2"
})({
  "paddingRight": "1rem"
});
var _StyledH = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("h2").withConfig({
  displayName: "PIDLimitModalFeature___StyledH",
  componentId: "sc-13l6tmn-3"
})({
  "fontSize": "1.5rem",
  "lineHeight": "2rem",
  "marginBottom": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(236, 233, 245, var(--tw-text-opacity))"
});
var _StyledP = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("p").withConfig({
  displayName: "PIDLimitModalFeature___StyledP",
  componentId: "sc-13l6tmn-4"
})({
  "marginTop": "1rem"
});
var _StyledP2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("p").withConfig({
  displayName: "PIDLimitModalFeature___StyledP2",
  componentId: "sc-13l6tmn-5"
})({
  "marginTop": "1rem"
});
var _StyledCode = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("code").withConfig({
  displayName: "PIDLimitModalFeature___StyledCode",
  componentId: "sc-13l6tmn-6"
})({
  "fontFamily": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(16, 16, 18, var(--tw-bg-opacity))"
});
var _StyledCode2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("code").withConfig({
  displayName: "PIDLimitModalFeature___StyledCode2",
  componentId: "sc-13l6tmn-7"
})({
  "fontFamily": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(16, 16, 18, var(--tw-bg-opacity))"
});
var _StyledP3 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("p").withConfig({
  displayName: "PIDLimitModalFeature___StyledP3",
  componentId: "sc-13l6tmn-8"
})({
  "marginTop": "1rem"
});
var _StyledDiv2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "PIDLimitModalFeature___StyledDiv2",
  componentId: "sc-13l6tmn-9"
})({
  "marginTop": "2rem",
  "alignItems": "center",
  "justifyContent": "flex-end",
  "@media (min-width: 640px)": {
    "display": "flex"
  }
});
var _StyledButton = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_elements_Button__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Ay).withConfig({
  displayName: "PIDLimitModalFeature___StyledButton",
  componentId: "sc-13l6tmn-10"
})({
  "width": "100%",
  "borderColor": "rgba(0, 0, 0, 0)",
  "@media (min-width: 640px)": {
    "width": "auto"
  }
});
var _StyledDiv3 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "PIDLimitModalFeature___StyledDiv3",
  componentId: "sc-13l6tmn-11"
})({
  "marginTop": "1rem",
  "alignItems": "center",
  "@media (min-width: 640px)": {
    "display": "flex"
  }
});
var _StyledFontAwesomeIcon2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_9__/* .FontAwesomeIcon */ .g).withConfig({
  displayName: "PIDLimitModalFeature___StyledFontAwesomeIcon2",
  componentId: "sc-13l6tmn-12"
})({
  "paddingRight": "1rem"
});
var _StyledH2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("h2").withConfig({
  displayName: "PIDLimitModalFeature___StyledH2",
  componentId: "sc-13l6tmn-13"
})({
  "fontSize": "1.5rem",
  "lineHeight": "2rem",
  "marginBottom": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(236, 233, 245, var(--tw-text-opacity))"
});
var _StyledP4 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("p").withConfig({
  displayName: "PIDLimitModalFeature___StyledP4",
  componentId: "sc-13l6tmn-14"
})({
  "marginTop": "1rem"
});
var _StyledP5 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("p").withConfig({
  displayName: "PIDLimitModalFeature___StyledP5",
  componentId: "sc-13l6tmn-15"
})({
  "marginTop": "1rem"
});
var _StyledCode3 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("code").withConfig({
  displayName: "PIDLimitModalFeature___StyledCode3",
  componentId: "sc-13l6tmn-16"
})({
  "fontFamily": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(16, 16, 18, var(--tw-bg-opacity))"
});
var _StyledDiv4 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "PIDLimitModalFeature___StyledDiv4",
  componentId: "sc-13l6tmn-17"
})({
  "marginTop": "2rem",
  "alignItems": "center",
  "justifyContent": "flex-end",
  "@media (min-width: 640px)": {
    "display": "flex"
  }
});
var _StyledButton2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_elements_Button__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Ay).withConfig({
  displayName: "PIDLimitModalFeature___StyledButton2",
  componentId: "sc-13l6tmn-18"
})({
  "width": "100%",
  "borderColor": "rgba(0, 0, 0, 0)",
  "@media (min-width: 640px)": {
    "width": "auto"
  }
});

/***/ }

}]);