(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[528],{

/***/ 2615
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7810);
/* harmony import */ var react_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5603);


// Mount the destination immediately. Only the new page fades in; no exit wait
// and no transform on the page container (fixed dialogs keep their viewport).
const TransitionRouter = _ref => {
  let {
    children
  } = _ref;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_router__WEBPACK_IMPORTED_MODULE_1__/* .Route */ .qh, {
    render: _ref2 => {
      let {
        location
      } = _ref2;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
        className: 'bh-route-transition',
        key: location.pathname + location.search
      }, children);
    }
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (TransitionRouter);

/***/ },

/***/ 4881
() {



/***/ },

/***/ 2654
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8175);
/* harmony import */ var _babel_runtime_helpers_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(8801);
/* harmony import */ var _api_server_getServer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(9681);
/* harmony import */ var _api_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(4134);


function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,_babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_ref => {
  let {
      query
    } = _ref,
    params = (0,_babel_runtime_helpers_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(_ref, ["query"]);
  return new Promise((resolve, reject) => {
    _api_http__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .Ay.get('/api/client', {
      params: _objectSpread({
        'filter[*]': query
      }, params)
    }).then(_ref2 => {
      let {
        data
      } = _ref2;
      return resolve({
        items: (data.data || []).map(datum => (0,_api_server_getServer__WEBPACK_IMPORTED_MODULE_2__/* .rawDataToServerObject */ .Q)(datum)),
        pagination: (0,_api_http__WEBPACK_IMPORTED_MODULE_3__/* .getPaginationSet */ .po)(data.meta.pagination)
      });
    }).catch(reject);
  });
});

/***/ },

/***/ 290
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _api_http__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4134);

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (server => {
  return new Promise((resolve, reject) => {
    _api_http__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay.get(`/api/client/servers/${server}/resources`).then(_ref => {
      let {
        data: {
          attributes
        }
      } = _ref;
      return resolve({
        status: attributes.current_state,
        isSuspended: attributes.is_suspended,
        memoryUsageInBytes: attributes.resources.memory_bytes,
        cpuUsagePercent: attributes.resources.cpu_absolute,
        diskUsageInBytes: attributes.resources.disk_bytes,
        networkRxInBytes: attributes.resources.network_rx_bytes,
        networkTxInBytes: attributes.resources.network_tx_bytes,
        uptime: attributes.resources.uptime,
        minecraft: attributes.minecraft || null
      });
    }).catch(reject);
  });
});

/***/ },

/***/ 4488
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Ay: () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   Qk: () => (/* binding */ rawDataToServerSchedule),
/* harmony export */   uF: () => (/* binding */ rawDataToServerTask)
/* harmony export */ });
/* harmony import */ var _api_http__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4134);

const rawDataToServerTask = data => ({
  id: data.id,
  sequenceId: data.sequence_id,
  action: data.action,
  payload: data.payload,
  timeOffset: data.time_offset,
  isQueued: data.is_queued,
  continueOnFailure: data.continue_on_failure,
  createdAt: new Date(data.created_at),
  updatedAt: new Date(data.updated_at)
});
const rawDataToServerSchedule = data => {
  var _data$relationships, _data$relationships$t;
  return {
    id: data.id,
    name: data.name,
    cron: {
      dayOfWeek: data.cron.day_of_week,
      month: data.cron.month,
      dayOfMonth: data.cron.day_of_month,
      hour: data.cron.hour,
      minute: data.cron.minute
    },
    isActive: data.is_active,
    isProcessing: data.is_processing,
    onlyWhenOnline: data.only_when_online,
    lastRunAt: data.last_run_at ? new Date(data.last_run_at) : null,
    nextRunAt: data.next_run_at ? new Date(data.next_run_at) : null,
    createdAt: new Date(data.created_at),
    updatedAt: new Date(data.updated_at),
    tasks: (((_data$relationships = data.relationships) === null || _data$relationships === void 0 ? void 0 : (_data$relationships$t = _data$relationships.tasks) === null || _data$relationships$t === void 0 ? void 0 : _data$relationships$t.data) || []).map(row => rawDataToServerTask(row.attributes))
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async uuid => {
  const {
    data
  } = await _api_http__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay.get(`/api/client/servers/${uuid}/schedules`, {
    params: {
      include: ['tasks']
    }
  });
  return (data.data || []).map(row => rawDataToServerSchedule(row.attributes));
});

/***/ },

/***/ 766
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _api_http__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4134);

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async (uuid, image) => {
  await _api_http__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay.put(`/api/client/servers/${uuid}/settings/docker-image`, {
    docker_image: image
  });
});

/***/ },

/***/ 7952
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _api_http__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4134);
/* harmony import */ var _api_transformers__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6018);


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (async (uuid, key, value) => {
  const {
    data
  } = await _api_http__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay.put(`/api/client/servers/${uuid}/startup/variable`, {
    key,
    value
  });
  return [(0,_api_transformers__WEBPACK_IMPORTED_MODULE_1__/* .rawDataToServerEggVariable */ .Gq)(data), data.meta.startup_command];
});

/***/ },

/***/ 1071
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8175);
/* harmony import */ var swr__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6642);
/* harmony import */ var _api_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(4134);
/* harmony import */ var _api_transformers__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(6018);

function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,_babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((uuid, initialData, config) => (0,swr__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .Ay)([uuid, '/startup'], async () => {
  const {
    data
  } = await _api_http__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .Ay.get(`/api/client/servers/${uuid}/startup`);
  const variables = (data.data || []).map(_api_transformers__WEBPACK_IMPORTED_MODULE_3__/* .rawDataToServerEggVariable */ .Gq);
  return {
    variables,
    invocation: data.meta.startup_command,
    dockerImages: data.meta.docker_images || {}
  };
}, _objectSpread({
  initialData: initialData || undefined,
  errorRetryCount: 3
}, config || {})));

/***/ },

/***/ 682
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: () => (/* binding */ KyvenHeader)
});

// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(7810);
// EXTERNAL MODULE: ./node_modules/@fortawesome/react-fontawesome/index.es.js + 1 modules
var index_es = __webpack_require__(4457);
// EXTERNAL MODULE: ./node_modules/@fortawesome/free-solid-svg-icons/index.es.js
var free_solid_svg_icons_index_es = __webpack_require__(7648);
// EXTERNAL MODULE: ./node_modules/easy-peasy/dist/easy-peasy.js
var easy_peasy = __webpack_require__(5298);
// EXTERNAL MODULE: ./node_modules/react-router-dom/esm/react-router-dom.js
var react_router_dom = __webpack_require__(7275);
// EXTERNAL MODULE: ./resources/scripts/api/http.ts
var http = __webpack_require__(4134);
// EXTERNAL MODULE: ./resources/scripts/components/elements/SpinnerOverlay.tsx
var SpinnerOverlay = __webpack_require__(4675);
;// ./resources/scripts/components/dashboard/AccountAvatar.tsx

// A UUID-seeded choice is stable across sessions/devices and distributes accounts
// between the two defaults without changing on every render.
const accountAvatarVariant = accountId => {
  let hash = 2166136261;
  for (let i = 0; i < accountId.length; i++) hash = Math.imul(hash ^ accountId.charCodeAt(i), 16777619);
  hash ^= hash >>> 16;
  return (hash >>> 0) % 2 === 0 ? 'steve' : 'alex';
};
/* harmony default export */ const AccountAvatar = (_ref => {
  let {
    accountId,
    username
  } = _ref;
  const variant = accountAvatarVariant(accountId);
  const skin = {
    backgroundImage: `url('/assets/avatars/${variant}-skin.png')`
  };
  return /*#__PURE__*/react.createElement("span", {
    className: `bh-account-avatar bh-avatar-${variant}`,
    "data-avatar": variant,
    title: variant === 'steve' ? 'Steve' : 'Alex',
    "aria-hidden": 'true'
  }, username.slice(0, 1).toUpperCase(), /*#__PURE__*/react.createElement("span", {
    className: 'bh-account-face',
    style: skin
  }), /*#__PURE__*/react.createElement("span", {
    className: 'bh-account-hat',
    style: skin
  }));
});
;// ./resources/scripts/components/dashboard/KyvenHeader.tsx








/* harmony default export */ const KyvenHeader = (_ref => {
  let {
    onOpenSearch
  } = _ref;
  const user = (0,easy_peasy/* useStoreState */.O$)(s => s.user.data);
  const [open, setOpen] = (0,react.useState)(false);
  const [loggingOut, setLoggingOut] = (0,react.useState)(false);
  const ref = (0,react.useRef)(null);
  const location = (0,react_router_dom/* useLocation */.zy)();
  (0,react.useEffect)(() => {
    const outside = e => {
      var _ref$current;
      if (!((_ref$current = ref.current) === null || _ref$current === void 0 ? void 0 : _ref$current.contains(e.target))) setOpen(false);
    };
    document.addEventListener('mousedown', outside);
    return () => document.removeEventListener('mousedown', outside);
  }, []);
  (0,react.useEffect)(() => {
    setOpen(false);
  }, [location.pathname]);
  (0,react.useEffect)(() => {
    const shortcut = e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
    };
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, [onOpenSearch]);
  const logout = () => {
    setLoggingOut(true);
    http/* default */.Ay.post('/auth/logout').finally(() => window.location.assign('/'));
  };
  return /*#__PURE__*/react.createElement("header", {
    className: 'bh-topbar'
  }, /*#__PURE__*/react.createElement(SpinnerOverlay/* default */.A, {
    visible: loggingOut
  }), /*#__PURE__*/react.createElement("button", {
    className: 'bh-search-trigger',
    onClick: onOpenSearch,
    "aria-label": 'Search servers'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faSearch */.MjD
  }), /*#__PURE__*/react.createElement("span", null, "Search servers\u2026"), /*#__PURE__*/react.createElement("kbd", null, "Ctrl K")), /*#__PURE__*/react.createElement("div", {
    className: 'bh-account-control',
    ref: ref,
    onKeyDown: e => {
      if (e.key === 'Escape') setOpen(false);
    }
  }, /*#__PURE__*/react.createElement("button", {
    className: 'bh-account-trigger',
    "aria-expanded": open,
    "aria-label": 'Account menu',
    onClick: () => setOpen(!open)
  }, /*#__PURE__*/react.createElement(AccountAvatar, {
    accountId: (user === null || user === void 0 ? void 0 : user.uuid) || (user === null || user === void 0 ? void 0 : user.username) || 'guest',
    username: (user === null || user === void 0 ? void 0 : user.username) || 'User'
  }), /*#__PURE__*/react.createElement("span", {
    className: 'bh-account-name'
  }, /*#__PURE__*/react.createElement("strong", null, (user === null || user === void 0 ? void 0 : user.username) || 'User'), /*#__PURE__*/react.createElement("small", null, "Account"))), open && /*#__PURE__*/react.createElement("div", {
    className: 'bh-account-menu'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'bh-account-menu-heading'
  }, /*#__PURE__*/react.createElement("strong", null, user === null || user === void 0 ? void 0 : user.username), /*#__PURE__*/react.createElement("span", null, user === null || user === void 0 ? void 0 : user.email)), /*#__PURE__*/react.createElement(react_router_dom/* Link */.N_, {
    to: '/account'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faUser */.X46
  }), "Account settings"), (user === null || user === void 0 ? void 0 : user.rootAdmin) && /*#__PURE__*/react.createElement("a", {
    href: '/admin'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faCogs */.Ubc
  }), "Administration"), /*#__PURE__*/react.createElement("button", {
    onClick: logout
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faSignOutAlt */.GxD
  }), "Sign out"))));
});

/***/ },

/***/ 7219
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_extends__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4180);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(4859);
/* harmony import */ var _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7648);
/* harmony import */ var _fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(4457);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(7810);
/* harmony import */ var _components_elements_Modal__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(6015);
/* harmony import */ var formik__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(4768);
/* harmony import */ var easy_peasy__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(5298);
/* harmony import */ var yup__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(3617);
/* harmony import */ var debounce__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(680);
/* harmony import */ var debounce__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(debounce__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var _components_elements_FormikFieldWrapper__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(9438);
/* harmony import */ var _components_elements_InputSpinner__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(9825);
/* harmony import */ var _api_getServers__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(2654);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(7275);
/* harmony import */ var _components_elements_Input__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(5960);
/* harmony import */ var _lib_formatters__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(5872);
















const ServerResult = /*#__PURE__*/(0,styled_components__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .Ay)(react_router_dom__WEBPACK_IMPORTED_MODULE_13__/* .Link */ .N_).withConfig({
  displayName: "SearchModal__ServerResult",
  componentId: "sc-e8elnt-0"
})(["", ";&:hover{", ";}&:not(:last-of-type){", ";}"], {
  "display": "flex",
  "alignItems": "center",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(16, 16, 18, var(--tw-bg-opacity))",
  "padding": "1rem",
  "borderRadius": "0.25rem",
  "borderLeftWidth": "4px",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(16, 16, 18, var(--tw-border-opacity))",
  "textDecoration": "none",
  "transitionProperty": "all",
  "transitionTimingFunction": "cubic-bezier(0.4, 0, 0.2, 1)",
  "transitionDuration": "150ms"
}, {
  "--tw-shadow": "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
  "boxShadow": "var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(127, 80, 242, var(--tw-border-opacity))"
}, {
  "marginBottom": "0.5rem"
});
const SearchWatcher = () => {
  const {
    values,
    submitForm
  } = (0,formik__WEBPACK_IMPORTED_MODULE_6__/* .useFormikContext */ .j7)();
  (0,react__WEBPACK_IMPORTED_MODULE_4__.useEffect)(() => {
    if (values.term.length >= 3) {
      submitForm();
    }
  }, [values.term]);
  return null;
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_ref => {
  let props = (0,_babel_runtime_helpers_extends__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)({}, _ref);
  const ref = (0,react__WEBPACK_IMPORTED_MODULE_4__.useRef)(null);
  const isAdmin = (0,easy_peasy__WEBPACK_IMPORTED_MODULE_7__/* .useStoreState */ .O$)(state => state.user.data.rootAdmin);
  const [servers, setServers] = (0,react__WEBPACK_IMPORTED_MODULE_4__.useState)([]);
  const {
    clearAndAddHttpError,
    clearFlashes
  } = (0,easy_peasy__WEBPACK_IMPORTED_MODULE_7__/* .useStoreActions */ .E9)(actions => actions.flashes);
  const search = debounce__WEBPACK_IMPORTED_MODULE_9___default()((_ref2, _ref3) => {
    let {
      term
    } = _ref2;
    let {
      setSubmitting
    } = _ref3;
    clearFlashes('search');

    // if (ref.current) ref.current.focus();
    (0,_api_getServers__WEBPACK_IMPORTED_MODULE_12__/* ["default"] */ .A)({
      query: term,
      type: isAdmin ? 'admin-all' : undefined
    }).then(servers => setServers(servers.items.filter((_, index) => index < 5))).catch(error => {
      console.error(error);
      clearAndAddHttpError({
        key: 'search',
        error
      });
    }).then(() => setSubmitting(false)).then(() => {
      var _ref$current;
      return (_ref$current = ref.current) === null || _ref$current === void 0 ? void 0 : _ref$current.focus();
    });
  }, 500);
  (0,react__WEBPACK_IMPORTED_MODULE_4__.useEffect)(() => {
    if (props.visible) {
      if (ref.current) ref.current.focus();
    }
  }, [props.visible]);

  // Formik does not support an innerRef on custom components.
  const InputWithRef = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(_components_elements_Input__WEBPACK_IMPORTED_MODULE_14__/* ["default"] */ .A, (0,_babel_runtime_helpers_extends__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)({
    autoFocus: true
  }, props, {
    ref: ref
  }));
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(formik__WEBPACK_IMPORTED_MODULE_6__/* .Formik */ .l1, {
    onSubmit: search,
    validationSchema: (0,yup__WEBPACK_IMPORTED_MODULE_8__/* .object */ .Ik)().shape({
      term: (0,yup__WEBPACK_IMPORTED_MODULE_8__/* .string */ .Yj)().min(3, 'Please enter at least three characters to begin searching.')
    }),
    initialValues: {
      term: ''
    }
  }, _ref4 => {
    let {
      isSubmitting
    } = _ref4;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(_components_elements_Modal__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A, props, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(formik__WEBPACK_IMPORTED_MODULE_6__/* .Form */ .lV, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(_components_elements_FormikFieldWrapper__WEBPACK_IMPORTED_MODULE_10__/* ["default"] */ .A, {
      name: 'term',
      label: 'Search term',
      description: 'Enter a server name, uuid, or allocation to begin searching.'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(SearchWatcher, null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(_components_elements_InputSpinner__WEBPACK_IMPORTED_MODULE_11__/* ["default"] */ .A, {
      visible: isSubmitting
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement("div", {
      className: 'bh-unified-search bh-command-search'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_3__/* .FontAwesomeIcon */ .g, {
      icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__/* .faSearch */ .MjD
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(formik__WEBPACK_IMPORTED_MODULE_6__/* .Field */ .D0, {
      as: InputWithRef,
      name: 'term',
      placeholder: 'Search servers…'
    }))))), servers.length > 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(_StyledDiv, {
      $_css: {
        "marginTop": "1.5rem"
      }
    }, servers.map(server => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(ServerResult, {
      key: server.uuid,
      to: `/server/${server.id}`,
      onClick: () => props.onDismissed()
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(_StyledDiv2, {
      $_css2: {
        "flex": "1 1 0%",
        "marginRight": "1rem"
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(_StyledP, {
      $_css3: {
        "fontSize": "0.875rem",
        "lineHeight": "1.25rem"
      }
    }, server.name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(_StyledP2, {
      $_css4: {
        "marginTop": "0.25rem",
        "fontSize": "0.75rem",
        "lineHeight": "1rem",
        "--tw-text-opacity": "1",
        "color": "rgba(121, 110, 148, var(--tw-text-opacity))"
      }
    }, server.allocations.filter(alloc => alloc.isDefault).map(allocation => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement("span", {
      key: allocation.ip + allocation.port.toString()
    }, allocation.alias || (0,_lib_formatters__WEBPACK_IMPORTED_MODULE_15__.ip)(allocation.ip), ":", allocation.port)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(_StyledDiv3, {
      $_css5: {
        "flex": "none",
        "textAlign": "right"
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(_StyledSpan, {
      $_css6: {
        "fontSize": "0.75rem",
        "lineHeight": "1rem",
        "paddingTop": "0.25rem",
        "paddingBottom": "0.25rem",
        "paddingLeft": "0.5rem",
        "paddingRight": "0.5rem",
        "--tw-bg-opacity": "1",
        "backgroundColor": "rgba(127, 80, 242, var(--tw-bg-opacity))",
        "--tw-text-opacity": "1",
        "color": "rgba(243, 232, 255, var(--tw-text-opacity))",
        "borderRadius": "0.25rem"
      }
    }, server.node))))));
  });
});
var _StyledDiv = /*#__PURE__*/(0,styled_components__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "SearchModal___StyledDiv",
  componentId: "sc-e8elnt-1"
})(["", ""], p => p.$_css);
var _StyledDiv2 = /*#__PURE__*/(0,styled_components__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "SearchModal___StyledDiv2",
  componentId: "sc-e8elnt-2"
})(["", ""], p => p.$_css2);
var _StyledP = /*#__PURE__*/(0,styled_components__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .Ay)("p").withConfig({
  displayName: "SearchModal___StyledP",
  componentId: "sc-e8elnt-3"
})(["", ""], p => p.$_css3);
var _StyledP2 = /*#__PURE__*/(0,styled_components__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .Ay)("p").withConfig({
  displayName: "SearchModal___StyledP2",
  componentId: "sc-e8elnt-4"
})(["", ""], p => p.$_css4);
var _StyledDiv3 = /*#__PURE__*/(0,styled_components__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "SearchModal___StyledDiv3",
  componentId: "sc-e8elnt-5"
})(["", ""], p => p.$_css5);
var _StyledSpan = /*#__PURE__*/(0,styled_components__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .Ay)("span").withConfig({
  displayName: "SearchModal___StyledSpan",
  componentId: "sc-e8elnt-6"
})(["", ""], p => p.$_css6);

/***/ },

/***/ 7418
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7810);
/* harmony import */ var _plugins_usePermissions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2971);
/* harmony import */ var react_fast_compare__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(2169);
/* harmony import */ var react_fast_compare__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_fast_compare__WEBPACK_IMPORTED_MODULE_2__);



const Can = _ref => {
  let {
    action,
    matchAny = false,
    renderOnError,
    children
  } = _ref;
  const can = (0,_plugins_usePermissions__WEBPACK_IMPORTED_MODULE_1__/* .usePermissions */ .S)(action);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, matchAny && can.filter(p => p).length > 0 || !matchAny && can.every(p => p) ? children : renderOnError);
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (/*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.memo)(Can, (react_fast_compare__WEBPACK_IMPORTED_MODULE_2___default())));

/***/ },

/***/ 9490
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4859);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7810);
/* harmony import */ var _components_elements_Button__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(6454);
/* harmony import */ var _hoc_asModal__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(5577);
/* harmony import */ var _context_ModalContext__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(9723);









const ConfirmationModal = _ref => {
  let {
    title,
    children,
    buttonText,
    onConfirmed
  } = _ref;
  const {
    dismiss
  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(_context_ModalContext__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledH, null, title), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv, null, children), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv2, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledButton, {
    isSecondary: true,
    onClick: () => dismiss()
  }, "Cancel"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledButton2, {
    color: 'red',
    onClick: () => onConfirmed()
  }, buttonText)));
};
ConfirmationModal.displayName = 'ConfirmationModal';
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_hoc_asModal__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A)(props => ({
  showSpinnerOverlay: props.showSpinnerOverlay
}))(ConfirmationModal));
var _StyledH = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("h2").withConfig({
  displayName: "ConfirmationModal___StyledH",
  componentId: "sc-1sxt2cr-0"
})({
  "fontSize": "1.5rem",
  "lineHeight": "2rem",
  "marginBottom": "1.5rem"
});
var _StyledDiv = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "ConfirmationModal___StyledDiv",
  componentId: "sc-1sxt2cr-1"
})({
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))"
});
var _StyledDiv2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "ConfirmationModal___StyledDiv2",
  componentId: "sc-1sxt2cr-2"
})({
  "display": "flex",
  "flexWrap": "wrap",
  "alignItems": "center",
  "justifyContent": "flex-end",
  "marginTop": "2rem"
});
var _StyledButton = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_elements_Button__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .Ay).withConfig({
  displayName: "ConfirmationModal___StyledButton",
  componentId: "sc-1sxt2cr-3"
})({
  "width": "100%",
  "borderColor": "rgba(0, 0, 0, 0)",
  "@media (min-width: 640px)": {
    "width": "auto"
  }
});
var _StyledButton2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_elements_Button__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .Ay).withConfig({
  displayName: "ConfirmationModal___StyledButton2",
  componentId: "sc-1sxt2cr-4"
})({
  "width": "100%",
  "marginTop": "1rem",
  "@media (min-width: 640px)": {
    "width": "auto",
    "marginTop": "0px",
    "marginLeft": "1rem"
  }
});

/***/ },

/***/ 1164
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_extends__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4180);
/* harmony import */ var _babel_runtime_helpers_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(8801);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(4859);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7810);
/* harmony import */ var react_transition_group_CSSTransition__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(1908);





const Container = /*#__PURE__*/styled_components__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .Ay.div.withConfig({
  displayName: "Fade__Container",
  componentId: "sc-1p0gm8n-0"
})([".fade-enter,.fade-exit,.fade-appear{will-change:opacity;}.fade-enter,.fade-appear{", ";&.fade-enter-active,&.fade-appear-active{", ";transition-duration:", "ms;}}.fade-exit{", ";&.fade-exit-active{", ";transition-duration:", "ms;}}"], {
  "opacity": "0"
}, {
  "opacity": "1",
  "transitionProperty": "opacity",
  "transitionTimingFunction": "cubic-bezier(0.4, 0, 1, 1)",
  "transitionDuration": "150ms"
}, props => props.timeout, {
  "opacity": "1"
}, {
  "opacity": "0",
  "transitionProperty": "opacity",
  "transitionTimingFunction": "cubic-bezier(0.4, 0, 1, 1)",
  "transitionDuration": "150ms"
}, props => props.timeout);
const Fade = _ref => {
  let {
      timeout,
      children
    } = _ref,
    props = (0,_babel_runtime_helpers_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(_ref, ["timeout", "children"]);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(Container, {
    timeout: timeout
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(react_transition_group_CSSTransition__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A, (0,_babel_runtime_helpers_extends__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)({
    timeout: timeout,
    classNames: 'fade'
  }, props), children));
};
Fade.displayName = 'Fade';
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Fade);

/***/ },

/***/ 8332
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_extends__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4180);
/* harmony import */ var _babel_runtime_helpers_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(8801);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7810);
/* harmony import */ var formik__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(4768);
/* harmony import */ var _components_elements_Input__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(5960);
/* harmony import */ var _components_elements_Label__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(4950);






const Field = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_2__.forwardRef)((_ref, ref) => {
  let {
      id,
      name,
      light = false,
      label,
      description,
      validate
    } = _ref,
    props = (0,_babel_runtime_helpers_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(_ref, ["id", "name", "light", "label", "description", "validate"]);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(formik__WEBPACK_IMPORTED_MODULE_3__/* .Field */ .D0, {
    innerRef: ref,
    name: name,
    validate: validate
  }, _ref2 => {
    let {
      field,
      form: {
        errors,
        touched
      }
    } = _ref2;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", null, label && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_elements_Label__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A, {
      htmlFor: id,
      isLight: light
    }, label), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_elements_Input__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A, (0,_babel_runtime_helpers_extends__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)({
      id: id
    }, field, props, {
      isLight: light,
      hasError: !!(touched[field.name] && errors[field.name])
    })), touched[field.name] && errors[field.name] ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("p", {
      className: 'input-help error'
    }, errors[field.name].charAt(0).toUpperCase() + errors[field.name].slice(1)) : description ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("p", {
      className: 'input-help'
    }, description) : null);
  });
});
Field.displayName = 'Field';
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Field);

/***/ },

/***/ 9438
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: () => (/* binding */ elements_FormikFieldWrapper)
});

// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(7810);
// EXTERNAL MODULE: ./node_modules/formik/dist/formik.esm.js + 6 modules
var formik_esm = __webpack_require__(4768);
// EXTERNAL MODULE: ./node_modules/styled-components/dist/styled-components.browser.esm.js + 4 modules
var styled_components_browser_esm = __webpack_require__(4859);
;// ./resources/scripts/lib/strings.ts
function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
}

;// ./resources/scripts/components/elements/InputError.tsx




const InputError = _ref => {
  let {
    errors,
    touched,
    name,
    children
  } = _ref;
  return touched[name] && errors[name] ? /*#__PURE__*/react.createElement(_StyledP, null, typeof errors[name] === 'string' ? capitalize(errors[name]) : capitalize(errors[name][0])) : /*#__PURE__*/react.createElement(react.Fragment, null, children ? /*#__PURE__*/react.createElement(_StyledP2, null, children) : null);
};
/* harmony default export */ const elements_InputError = (InputError);
var _StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "InputError___StyledP",
  componentId: "sc-12bxu09-0"
})({
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(248, 113, 113, var(--tw-text-opacity))",
  "paddingTop": "0.5rem"
});
var _StyledP2 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "InputError___StyledP2",
  componentId: "sc-12bxu09-1"
})({
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(121, 110, 148, var(--tw-text-opacity))",
  "paddingTop": "0.5rem"
});
// EXTERNAL MODULE: ./resources/scripts/components/elements/Label.tsx
var Label = __webpack_require__(4950);
;// ./resources/scripts/components/elements/FormikFieldWrapper.tsx




const FormikFieldWrapper = _ref => {
  let {
    id,
    name,
    label,
    className,
    description,
    validate,
    children
  } = _ref;
  return /*#__PURE__*/react.createElement(formik_esm/* Field */.D0, {
    name: name,
    validate: validate
  }, _ref2 => {
    let {
      field,
      form: {
        errors,
        touched
      }
    } = _ref2;
    return /*#__PURE__*/react.createElement("div", {
      className: `${className} ${touched[field.name] && errors[field.name] ? 'has-error' : undefined}`
    }, label && /*#__PURE__*/react.createElement(Label/* default */.A, {
      htmlFor: id
    }, label), children, /*#__PURE__*/react.createElement(elements_InputError, {
      errors: errors,
      touched: touched,
      name: field.name
    }, description || null));
  });
};
/* harmony default export */ const elements_FormikFieldWrapper = (FormikFieldWrapper);

/***/ },

/***/ 2084
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_extends__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4180);
/* harmony import */ var _babel_runtime_helpers_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(8801);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7810);
/* harmony import */ var _components_elements_FormikFieldWrapper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(9438);
/* harmony import */ var formik__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(4768);
/* harmony import */ var _components_elements_Switch__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(3246);






const FormikSwitch = _ref => {
  let {
      name,
      label
    } = _ref,
    props = (0,_babel_runtime_helpers_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(_ref, ["name", "label"]);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_elements_FormikFieldWrapper__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, {
    name: name
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(formik__WEBPACK_IMPORTED_MODULE_4__/* .Field */ .D0, {
    name: name
  }, _ref2 => {
    let {
      field,
      form
    } = _ref2;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_elements_Switch__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A, (0,_babel_runtime_helpers_extends__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)({
      name: name,
      label: label,
      onChange: () => {
        form.setFieldTouched(name);
        form.setFieldValue(field.name, !field.value);
      },
      defaultChecked: field.value
    }, props));
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (FormikSwitch);

/***/ },

/***/ 5960
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   T: () => (/* binding */ Textarea)
/* harmony export */ });
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4859);

const light = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* .css */ .AH)(["", ";&:focus{", "}&:disabled{", ";}"], {
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(255, 255, 255, var(--tw-bg-opacity))",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(201, 195, 217, var(--tw-border-opacity))",
  "--tw-text-opacity": "1",
  "color": "rgba(22, 22, 24, var(--tw-text-opacity))"
}, {
  "--tw-border-opacity": "1",
  "borderColor": "rgba(127, 80, 242, var(--tw-border-opacity))"
}, {
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(236, 233, 245, var(--tw-bg-opacity))",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(201, 195, 217, var(--tw-border-opacity))"
});
const checkboxStyle = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* .css */ .AH)(["", ";color-adjust:exact;background-origin:border-box;transition:all 75ms linear,box-shadow 25ms linear;&:checked{", ";background-image:url(\"data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M5.707 7.293a1 1 0 0 0-1.414 1.414l2 2a1 1 0 0 0 1.414 0l4-4a1 1 0 0 0-1.414-1.414L7 8.586 5.707 7.293z'/%3e%3c/svg%3e\");background-color:currentColor;background-size:100% 100%;}&:focus{", ";box-shadow:0 0 0 1px rgba(9,103,210,0.25);}"], {
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(68, 58, 92, var(--tw-bg-opacity))",
  "cursor": "pointer",
  "appearance": "none",
  "display": "inline-block",
  "verticalAlign": "middle",
  "userSelect": "none",
  "flexShrink": "0",
  "width": "1rem",
  "height": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(127, 80, 242, var(--tw-text-opacity))",
  "borderWidth": "1px",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(163, 154, 184, var(--tw-border-opacity))",
  "borderRadius": "0.125rem"
}, {
  "borderColor": "rgba(0, 0, 0, 0)",
  "backgroundRepeat": "no-repeat",
  "backgroundPosition": "center"
}, {
  "outline": "2px solid transparent",
  "outlineOffset": "2px",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(201, 180, 254, var(--tw-border-opacity))"
});
const inputStyle = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* .css */ .AH)(["resize:none;", ";", ";", ";& + .input-help{", ";", ";}&:required,&:invalid{", ";}&:not(:disabled):not(:read-only):focus{", ";", ";}&:disabled{", ";}", ";", ";"], {
  "appearance": "none",
  "outline": "2px solid transparent",
  "outlineOffset": "2px",
  "width": "100%",
  "minWidth": "0px"
}, {
  "padding": "0.75rem",
  "borderWidth": "2px",
  "borderRadius": "0.25rem",
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "transitionProperty": "all",
  "transitionTimingFunction": "cubic-bezier(0.4, 0, 0.2, 1)",
  "transitionDuration": "150ms"
}, {
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(48, 48, 52, var(--tw-bg-opacity))",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(68, 58, 92, var(--tw-border-opacity))",
  ":hover": {
    "--tw-border-opacity": "1",
    "borderColor": "rgba(121, 110, 148, var(--tw-border-opacity))"
  },
  "--tw-text-opacity": "1",
  "color": "rgba(201, 195, 217, var(--tw-text-opacity))",
  "--tw-shadow": "0 0 #0000",
  "boxShadow": "var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)",
  ":focus": {
    "--tw-ring-offset-shadow": "var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color)",
    "--tw-ring-shadow": "var(--tw-ring-inset) 0 0 0 calc(0px + var(--tw-ring-offset-width)) var(--tw-ring-color)",
    "boxShadow": "var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000)"
  }
}, {
  "marginTop": "0.25rem",
  "fontSize": "0.75rem",
  "lineHeight": "1rem"
}, props => props.hasError ? {
  "--tw-text-opacity": "1",
  "color": "rgba(254, 202, 202, var(--tw-text-opacity))"
} : {
  "--tw-text-opacity": "1",
  "color": "rgba(201, 195, 217, var(--tw-text-opacity))"
}, {
  "--tw-shadow": "0 0 #0000",
  "boxShadow": "var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)"
}, {
  "--tw-shadow": "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
  "boxShadow": "var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000)",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(201, 180, 254, var(--tw-border-opacity))",
  "--tw-ring-offset-shadow": "var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color)",
  "--tw-ring-shadow": "var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color)",
  "--tw-ring-opacity": "0.5",
  "--tw-ring-color": "rgba(127, 80, 242, var(--tw-ring-opacity))"
}, props => props.hasError && {
  "--tw-border-opacity": "1",
  "borderColor": "rgba(252, 165, 165, var(--tw-border-opacity))",
  "--tw-ring-opacity": "1",
  "--tw-ring-color": "rgba(254, 202, 202, var(--tw-ring-opacity))"
}, {
  "opacity": "0.75"
}, props => props.isLight && light, props => props.hasError && {
  "--tw-text-opacity": "1",
  "color": "rgba(254, 226, 226, var(--tw-text-opacity))",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(248, 113, 113, var(--tw-border-opacity))",
  ":hover": {
    "--tw-border-opacity": "1",
    "borderColor": "rgba(252, 165, 165, var(--tw-border-opacity))"
  }
});
const Input = /*#__PURE__*/styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay.input.withConfig({
  displayName: "Input",
  componentId: "sc-19rce1w-0"
})(["&:not([type='checkbox']):not([type='radio']){", ";}&[type='checkbox'],&[type='radio']{", ";&[type='radio']{", ";}}"], inputStyle, checkboxStyle, {
  "borderRadius": "9999px"
});
const Textarea = /*#__PURE__*/styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay.textarea.withConfig({
  displayName: "Input__Textarea",
  componentId: "sc-19rce1w-1"
})(["", ""], inputStyle);

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Input);

/***/ },

/***/ 9825
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4859);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7810);
/* harmony import */ var _components_elements_Spinner__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(2259);
/* harmony import */ var _components_elements_Fade__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(1164);
/* harmony import */ var _components_elements_Select__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(4254);





const Container = /*#__PURE__*/styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay.div.withConfig({
  displayName: "InputSpinner__Container",
  componentId: "sc-1ynug7t-0"
})(["", ";", ";"], {
  "position": "relative"
}, props => props.visible && (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* .css */ .AH)(["& ", "{background-image:none;}"], _components_elements_Select__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A));
const InputSpinner = _ref => {
  let {
    visible,
    children
  } = _ref;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(Container, {
    visible: visible
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Fade__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, {
    appear: true,
    unmountOnExit: true,
    in: visible,
    timeout: 150
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Spinner__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A, {
    size: 'small'
  }))), children);
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (InputSpinner);
var _StyledDiv = /*#__PURE__*/(0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "InputSpinner___StyledDiv",
  componentId: "sc-1ynug7t-1"
})({
  "position": "absolute",
  "right": "0px",
  "height": "100%",
  "display": "flex",
  "alignItems": "center",
  "justifyContent": "flex-end",
  "paddingRight": "0.75rem"
});

/***/ },

/***/ 4950
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4859);

const Label = /*#__PURE__*/styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay.label.withConfig({
  displayName: "Label",
  componentId: "sc-g780ms-0"
})(["", ";", ";"], {
  "display": "block",
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "textTransform": "uppercase",
  "--tw-text-opacity": "1",
  "color": "rgba(201, 195, 217, var(--tw-text-opacity))",
  "marginBottom": "0.25rem",
  "@media (min-width: 640px)": {
    "marginBottom": "0.5rem"
  }
}, props => props.isLight && {
  "--tw-text-opacity": "1",
  "color": "rgba(36, 36, 39, var(--tw-text-opacity))"
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Label);

/***/ },

/***/ 6015
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* unused harmony export ModalMask */
/* harmony import */ var _babel_runtime_helpers_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8801);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(4859);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7810);
/* harmony import */ var _components_elements_Spinner__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(2259);
/* harmony import */ var _theme__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(502);
/* harmony import */ var _components_elements_Fade__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(1164);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(2483);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_6__);







const ModalMask = /*#__PURE__*/styled_components__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .Ay.div.withConfig({
  displayName: "Modal__ModalMask",
  componentId: "sc-9vzni8-0"
})(["", ";background:rgba(0,0,0,0.7);"], {
  "position": "fixed",
  "zIndex": "50",
  "overflow": "auto",
  "display": "flex",
  "width": "100%",
  "top": "0px",
  "right": "0px",
  "bottom": "0px",
  "left": "0px"
});
const ModalContainer = /*#__PURE__*/styled_components__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .Ay.div.withConfig({
  displayName: "Modal__ModalContainer",
  componentId: "sc-9vzni8-1"
})(["max-width:95%;max-height:calc(100vh - 8rem);", ";", ";", ";", ";margin-bottom:auto;& > .close-icon{", ";top:-2.5rem;&:hover{", "}& > svg{", ";}}"], (0,_theme__WEBPACK_IMPORTED_MODULE_4__/* .breakpoint */ .C)('md')`max-width: 75%`, (0,_theme__WEBPACK_IMPORTED_MODULE_4__/* .breakpoint */ .C)('lg')`max-width: 50%`, {
  "position": "relative",
  "display": "flex",
  "flexDirection": "column",
  "width": "100%",
  "margin": "auto"
}, props => props.alignTop && (0,styled_components__WEBPACK_IMPORTED_MODULE_1__/* .css */ .AH)(["margin-top:20%;", ";"], (0,_theme__WEBPACK_IMPORTED_MODULE_4__/* .breakpoint */ .C)('md')`margin-top: 10%`), {
  "position": "absolute",
  "right": "0px",
  "padding": "0.5rem",
  "--tw-text-opacity": "1",
  "color": "rgba(255, 255, 255, var(--tw-text-opacity))",
  "cursor": "pointer",
  "opacity": "0.5",
  "transitionProperty": "all",
  "transitionTimingFunction": "linear",
  "transitionDuration": "150ms",
  ":hover": {
    "opacity": "1"
  }
}, {
  "transform": "var(--tw-transform)",
  "--tw-rotate": "90deg"
}, {
  "width": "1.5rem",
  "height": "1.5rem"
});
const Modal = _ref => {
  let {
    visible,
    appear,
    dismissable,
    showSpinnerOverlay,
    top = true,
    closeOnBackground = true,
    closeOnEscape = true,
    onDismissed,
    children
  } = _ref;
  const [render, setRender] = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(visible);
  const isDismissable = (0,react__WEBPACK_IMPORTED_MODULE_2__.useMemo)(() => {
    return (dismissable || true) && !(showSpinnerOverlay || false);
  }, [dismissable, showSpinnerOverlay]);
  (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(() => {
    if (!isDismissable || !closeOnEscape) return;
    const handler = e => {
      if (e.key === 'Escape') setRender(false);
    };
    window.addEventListener('keydown', handler);
    return () => {
      window.removeEventListener('keydown', handler);
    };
  }, [isDismissable, closeOnEscape, render]);
  (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(() => setRender(visible), [visible]);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_elements_Fade__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A, {
    in: render,
    timeout: 150,
    appear: appear || true,
    unmountOnExit: true,
    onExited: () => onDismissed()
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(ModalMask, {
    onClick: e => e.stopPropagation(),
    onContextMenu: e => e.stopPropagation(),
    onMouseDown: e => {
      if (isDismissable && closeOnBackground) {
        e.stopPropagation();
        if (e.target === e.currentTarget) {
          setRender(false);
        }
      }
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(ModalContainer, {
    alignTop: top
  }, isDismissable && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: 'close-icon',
    onClick: () => setRender(false)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("svg", {
    xmlns: 'http://www.w3.org/2000/svg',
    fill: 'none',
    viewBox: '0 0 24 24',
    stroke: 'currentColor'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("path", {
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    strokeWidth: '2',
    d: 'M6 18L18 6M6 6l12 12'
  }))), showSpinnerOverlay && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_elements_Fade__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A, {
    timeout: 150,
    appear: true,
    in: true
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_StyledDiv, {
    style: {
      background: 'hsla(211, 10%, 53%, 0.35)',
      zIndex: 9999
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_elements_Spinner__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, null))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_StyledDiv2, null, children))));
};
const PortaledModal = _ref2 => {
  let {
      children
    } = _ref2,
    props = (0,_babel_runtime_helpers_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(_ref2, ["children"]);
  const element = (0,react__WEBPACK_IMPORTED_MODULE_2__.useRef)(document.getElementById('modal-portal'));
  return /*#__PURE__*/(0,react_dom__WEBPACK_IMPORTED_MODULE_6__.createPortal)(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(Modal, props, children), element.current);
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (PortaledModal);
var _StyledDiv = /*#__PURE__*/(0,styled_components__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "Modal___StyledDiv",
  componentId: "sc-9vzni8-2"
})({
  "position": "absolute",
  "width": "100%",
  "height": "100%",
  "borderRadius": "0.25rem",
  "display": "flex",
  "alignItems": "center",
  "justifyContent": "center"
});
var _StyledDiv2 = /*#__PURE__*/(0,styled_components__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "Modal___StyledDiv2",
  componentId: "sc-9vzni8-3"
})({
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(22, 22, 24, var(--tw-bg-opacity))",
  "padding": "0.75rem",
  "borderRadius": "0.25rem",
  "--tw-shadow": "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
  "boxShadow": "var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)",
  "overflowY": "scroll",
  "transitionProperty": "all",
  "transitionTimingFunction": "cubic-bezier(0.4, 0, 0.2, 1)",
  "transitionDuration": "150ms",
  "@media (min-width: 640px)": {
    "padding": "1rem"
  },
  "@media (min-width: 768px)": {
    "padding": "1.5rem"
  }
});

/***/ },

/***/ 1898
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4859);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7810);
/* harmony import */ var _components_elements_Button__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(6454);
/* harmony import */ var _fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(4457);
/* harmony import */ var _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(7648);





const Block = /*#__PURE__*/(0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_elements_Button__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .Ay).withConfig({
  displayName: "Pagination__Block",
  componentId: "sc-7j9cqz-0"
})(["", " &:not(:last-of-type){", ";}"], {
  "padding": "0px",
  "width": "2.5rem",
  "height": "2.5rem"
}, {
  "marginRight": "0.5rem"
});
function Pagination(_ref) {
  let {
    data: {
      items,
      pagination
    },
    onPageSelect,
    children
  } = _ref;
  const isFirstPage = pagination.currentPage === 1;
  const isLastPage = pagination.currentPage >= pagination.totalPages;
  const pages = [];

  // Start two spaces before the current page. If that puts us before the starting page default
  // to the first page as the starting point.
  const start = Math.max(pagination.currentPage - 2, 1);
  const end = Math.min(pagination.totalPages, pagination.currentPage + 5);
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, children({
    items,
    isFirstPage,
    isLastPage
  }), pages.length > 1 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv, null, pages[0] > 1 && !isFirstPage && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(Block, {
    isSecondary: true,
    color: 'primary',
    onClick: () => onPageSelect(1)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_3__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_4__/* .faAngleDoubleLeft */ .rCU
  })), pages.map(i => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(Block, {
    isSecondary: pagination.currentPage !== i,
    color: 'primary',
    key: `block_page_${i}`,
    onClick: () => onPageSelect(i)
  }, i)), pages[4] < pagination.totalPages && !isLastPage && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(Block, {
    isSecondary: true,
    color: 'primary',
    onClick: () => onPageSelect(pagination.totalPages)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_3__/* .FontAwesomeIcon */ .g, {
    icon: _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_4__/* .faAngleDoubleRight */ .UHg
  }))));
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Pagination);
var _StyledDiv = /*#__PURE__*/(0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "Pagination___StyledDiv",
  componentId: "sc-7j9cqz-1"
})({
  "marginTop": "1rem",
  "display": "flex",
  "justifyContent": "center"
});

/***/ },

/***/ 4254
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4859);

const Select = /*#__PURE__*/styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay.select.withConfig({
  displayName: "Select",
  componentId: "sc-17exaqp-0"
})(["", ";&,&:hover:not(:disabled),&:focus{", ";}-webkit-appearance:none;-moz-appearance:none;background-size:1rem;background-repeat:no-repeat;background-position-x:calc(100% - 0.75rem);background-position-y:center;&::-ms-expand{display:none;}", ";"], {
  "--tw-shadow": "0 0 #0000",
  "boxShadow": "var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)",
  "display": "block",
  "padding": "0.75rem",
  "paddingRight": "2rem",
  "borderRadius": "0.25rem",
  "borderWidth": "1px",
  "width": "100%",
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "transitionProperty": "background-color, border-color, color, fill, stroke",
  "transitionTimingFunction": "linear",
  "transitionDuration": "150ms"
}, {
  "outline": "2px solid transparent",
  "outlineOffset": "2px"
}, props => !props.hideDropdownArrow && (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* .css */ .AH)(["", ";background-image:url(\"data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3e%3cpath fill='%23C3D1DF' d='M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z'/%3e%3c/svg%3e \");&:hover:not(:disabled),&:focus{", ";}"], {
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(48, 48, 52, var(--tw-bg-opacity))",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(68, 58, 92, var(--tw-border-opacity))",
  "--tw-text-opacity": "1",
  "color": "rgba(201, 195, 217, var(--tw-text-opacity))"
}, {
  "--tw-border-opacity": "1",
  "borderColor": "rgba(121, 110, 148, var(--tw-border-opacity))"
}));
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Select);

/***/ },

/***/ 4675
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4859);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7810);
/* harmony import */ var _components_elements_Spinner__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(2259);
/* harmony import */ var _components_elements_Fade__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(1164);





const SpinnerOverlay = _ref => {
  let {
    size,
    fixed,
    visible,
    backgroundOpacity,
    children
  } = _ref;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Fade__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, {
    timeout: 150,
    in: visible,
    unmountOnExit: true
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv, {
    style: {
      background: `rgba(0, 0, 0, ${backgroundOpacity || 0.45})`
    },
    $_css: [{
      "top": "0px",
      "left": "0px",
      "display": "flex",
      "alignItems": "center",
      "justifyContent": "center",
      "width": "100%",
      "height": "100%",
      "borderRadius": "0.25rem",
      "flexDirection": "column",
      "zIndex": "40"
    }, !fixed ? {
      "position": "absolute"
    } : {
      "position": "fixed"
    }]
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Spinner__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A, {
    size: size
  }), children && (typeof children === 'string' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledP, null, children) : children)));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SpinnerOverlay);
var _StyledDiv = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "SpinnerOverlay___StyledDiv",
  componentId: "sc-ee99c1-0"
})(["", ""], p => p.$_css);
var _StyledP = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("p").withConfig({
  displayName: "SpinnerOverlay___StyledP",
  componentId: "sc-ee99c1-1"
})({
  "marginTop": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(121, 110, 148, var(--tw-text-opacity))"
});

/***/ },

/***/ 3246
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4859);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7810);
/* harmony import */ var uuid__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7539);
/* harmony import */ var _components_elements_Label__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(4950);
/* harmony import */ var _components_elements_Input__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(5960);





const ToggleContainer = /*#__PURE__*/styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay.div.withConfig({
  displayName: "Switch__ToggleContainer",
  componentId: "sc-1nxt82m-0"
})(["", ";& > input[type='checkbox']{", ";&:checked + label{", ";}&:checked + label:before{right:0.125rem;}}& > label{", ";transition:all 75ms linear;&::before{", ";top:0.125rem;right:calc(50% + 0.125rem);content:'';transition:all 75ms ease-in;}}"], {
  "position": "relative",
  "userSelect": "none",
  "width": "3rem",
  "lineHeight": "1.5"
}, {
  "display": "none"
}, {
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(127, 80, 242, var(--tw-bg-opacity))",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(127, 80, 242, var(--tw-border-opacity))",
  "--tw-shadow": "0 0 #0000",
  "boxShadow": "var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)"
}, {
  "marginBottom": "0px",
  "display": "block",
  "overflow": "hidden",
  "cursor": "pointer",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(121, 110, 148, var(--tw-bg-opacity))",
  "borderWidth": "1px",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(36, 36, 39, var(--tw-border-opacity))",
  "borderRadius": "9999px",
  "height": "1.5rem",
  "--tw-shadow": "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)",
  "boxShadow": "var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)"
}, {
  "position": "absolute",
  "display": "block",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(255, 255, 255, var(--tw-bg-opacity))",
  "borderWidth": "1px",
  "height": "1.25rem",
  "width": "1.25rem",
  "borderRadius": "9999px"
});
var _StyledToggleContainer = /*#__PURE__*/(0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(ToggleContainer).withConfig({
  displayName: "Switch___StyledToggleContainer",
  componentId: "sc-1nxt82m-1"
})(["", ""], p => p.$_css2);
const Switch = _ref => {
  let {
    name,
    label,
    description,
    defaultChecked,
    readOnly,
    onChange,
    children
  } = _ref;
  const uuid = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => (0,uuid__WEBPACK_IMPORTED_MODULE_2__.v4)(), []);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv, {
    $_css: {
      "display": "flex",
      "alignItems": "center"
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledToggleContainer, {
    $_css2: {
      "flex": "none"
    }
  }, children || /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Input__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A, {
    id: uuid,
    name: name,
    type: 'checkbox',
    onChange: e => onChange && onChange(e),
    defaultChecked: defaultChecked,
    disabled: readOnly
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_elements_Label__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, {
    htmlFor: uuid
  })), (label || description) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv2, {
    $_css3: {
      "marginLeft": "1rem",
      "width": "100%"
    }
  }, label && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledLabel, {
    htmlFor: uuid,
    $_css4: [{
      "cursor": "pointer"
    }, !!description && {
      "marginBottom": "0px"
    }]
  }, label), description && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledP, {
    $_css5: {
      "--tw-text-opacity": "1",
      "color": "rgba(121, 110, 148, var(--tw-text-opacity))",
      "fontSize": "0.875rem",
      "lineHeight": "1.25rem",
      "marginTop": "0.5rem"
    }
  }, description)));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Switch);
var _StyledDiv = /*#__PURE__*/(0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "Switch___StyledDiv",
  componentId: "sc-1nxt82m-2"
})(["", ""], p => p.$_css);
var _StyledDiv2 = /*#__PURE__*/(0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "Switch___StyledDiv2",
  componentId: "sc-1nxt82m-3"
})(["", ""], p => p.$_css3);
var _StyledLabel = /*#__PURE__*/(0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(_components_elements_Label__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A).withConfig({
  displayName: "Switch___StyledLabel",
  componentId: "sc-1nxt82m-4"
})(["", ""], p => p.$_css4);
var _StyledP = /*#__PURE__*/(0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("p").withConfig({
  displayName: "Switch___StyledP",
  componentId: "sc-1nxt82m-5"
})(["", ""], p => p.$_css5);

/***/ },

/***/ 5715
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  $: () => (/* reexport */ button_Button),
  R: () => (/* reexport */ button_style_module)
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/extends.js
var esm_extends = __webpack_require__(4180);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js
var objectWithoutProperties = __webpack_require__(8801);
// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(7810);
// EXTERNAL MODULE: ./node_modules/classnames/index.js
var classnames = __webpack_require__(5755);
var classnames_default = /*#__PURE__*/__webpack_require__.n(classnames);
;// ./resources/scripts/components/elements/button/types.ts
var Shape;
(function (Shape) {
  Shape[Shape["Default"] = 0] = "Default";
  Shape[Shape["IconSquare"] = 1] = "IconSquare";
})(Shape || (Shape = {}));
var Size;
(function (Size) {
  Size[Size["Default"] = 0] = "Default";
  Size[Size["Small"] = 1] = "Small";
  Size[Size["Large"] = 2] = "Large";
})(Size || (Size = {}));
var Variant;
(function (Variant) {
  Variant[Variant["Primary"] = 0] = "Primary";
  Variant[Variant["Secondary"] = 1] = "Secondary";
})(Variant || (Variant = {}));
const Options = {
  Shape,
  Size,
  Variant
};
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js
var injectStylesIntoStyleTag = __webpack_require__(6186);
var injectStylesIntoStyleTag_default = /*#__PURE__*/__webpack_require__.n(injectStylesIntoStyleTag);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/styleDomAPI.js
var styleDomAPI = __webpack_require__(2155);
var styleDomAPI_default = /*#__PURE__*/__webpack_require__.n(styleDomAPI);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/insertBySelector.js
var insertBySelector = __webpack_require__(7433);
var insertBySelector_default = /*#__PURE__*/__webpack_require__.n(insertBySelector);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js
var setAttributesWithoutAttributes = __webpack_require__(8626);
var setAttributesWithoutAttributes_default = /*#__PURE__*/__webpack_require__.n(setAttributesWithoutAttributes);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/insertStyleElement.js
var insertStyleElement = __webpack_require__(8990);
var insertStyleElement_default = /*#__PURE__*/__webpack_require__.n(insertStyleElement);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/styleTagTransform.js
var styleTagTransform = __webpack_require__(9827);
var styleTagTransform_default = /*#__PURE__*/__webpack_require__.n(styleTagTransform);
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./resources/scripts/components/elements/button/style.module.css
var style_module = __webpack_require__(5044);
;// ./resources/scripts/components/elements/button/style.module.css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());
options.insert = insertBySelector_default().bind(null, "head");
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(style_module/* default */.A, options);




       /* harmony default export */ const button_style_module = (style_module/* default */.A && style_module/* default */.A.locals ? style_module/* default */.A.locals : undefined);

;// ./resources/scripts/components/elements/button/Button.tsx






const Button = /*#__PURE__*/(0,react.forwardRef)((_ref, ref) => {
  let {
      children,
      shape,
      size,
      variant,
      className
    } = _ref,
    rest = (0,objectWithoutProperties/* default */.A)(_ref, ["children", "shape", "size", "variant", "className"]);
  return /*#__PURE__*/react.createElement("button", (0,esm_extends/* default */.A)({
    ref: ref,
    className: classnames_default()(button_style_module.button, button_style_module.primary, {
      [button_style_module.secondary]: variant === Options.Variant.Secondary,
      [button_style_module.square]: shape === Options.Shape.IconSquare,
      [button_style_module.small]: size === Options.Size.Small,
      [button_style_module.large]: size === Options.Size.Large
    }, className)
  }, rest), children);
});
const TextButton = /*#__PURE__*/(0,react.forwardRef)((_ref2, ref) => {
  let {
      className
    } = _ref2,
    props = (0,objectWithoutProperties/* default */.A)(_ref2, ["className"]);
  return (
    /*#__PURE__*/
    // @ts-expect-error not sure how to get this correct
    react.createElement(Button, (0,esm_extends/* default */.A)({
      ref: ref,
      className: classnames_default()(button_style_module.text, className)
    }, props))
  );
});
const DangerButton = /*#__PURE__*/(0,react.forwardRef)((_ref3, ref) => {
  let {
      className
    } = _ref3,
    props = (0,objectWithoutProperties/* default */.A)(_ref3, ["className"]);
  return (
    /*#__PURE__*/
    // @ts-expect-error not sure how to get this correct
    react.createElement(Button, (0,esm_extends/* default */.A)({
      ref: ref,
      className: classnames_default()(button_style_module.danger, className)
    }, props))
  );
});
const _Button = Object.assign(Button, {
  Sizes: Options.Size,
  Shapes: Options.Shape,
  Variants: Options.Variant,
  Text: TextButton,
  Danger: DangerButton
});
/* harmony default export */ const button_Button = (_Button);
;// ./resources/scripts/components/elements/button/index.ts



/***/ },

/***/ 7995
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  lG: () => (/* binding */ dialog_Dialog),
  MV: () => (/* reexport */ DialogContext),
  $M: () => (/* reexport */ DialogWrapperContext),
  R7: () => (/* reexport */ dialog_style_module)
});

// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(7810);
// EXTERNAL MODULE: ./node_modules/@headlessui/react/dist/headlessui.esm.js + 51 modules
var headlessui_esm = __webpack_require__(4348);
// EXTERNAL MODULE: ./resources/scripts/components/elements/button/index.ts + 3 modules
var elements_button = __webpack_require__(5715);
// EXTERNAL MODULE: ./node_modules/@heroicons/react/solid/esm/index.js + 230 modules
var esm = __webpack_require__(6689);
// EXTERNAL MODULE: ./node_modules/framer-motion/dist/es/index.mjs + 235 modules
var es = __webpack_require__(3765);
;// ./resources/scripts/components/elements/dialog/Dialog.tsx






const variants = {
  open: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      damping: 30,
      stiffness: 380,
      duration: 0.15
    }
  },
  closed: {
    scale: 0.975,
    opacity: 0,
    transition: {
      type: 'tween',
      ease: [0.22, 1, 0.36, 1],
      duration: 0.15
    }
  },
  bounce: {
    scale: 0.95,
    opacity: 1,
    transition: {
      type: 'linear',
      duration: 0.075
    }
  }
};
/* harmony default export */ const Dialog = (_ref => {
  let {
    open,
    title,
    description,
    onClose,
    hideCloseIcon,
    preventExternalClose,
    children
  } = _ref;
  const reducedMotion = (0,es/* useReducedMotion */.Ib)();
  const container = (0,react.useRef)(null);
  const [icon, setIcon] = (0,react.useState)();
  const [footer, setFooter] = (0,react.useState)();
  const [iconPosition, setIconPosition] = (0,react.useState)('title');
  const [down, setDown] = (0,react.useState)(false);
  const onContainerClick = (down, e) => {
    var _container$current;
    if (e.target instanceof HTMLElement && ((_container$current = container.current) === null || _container$current === void 0 ? void 0 : _container$current.isSameNode(e.target))) {
      setDown(down);
    }
  };
  const onDialogClose = () => {
    if (!preventExternalClose) {
      return onClose();
    }
  };
  return /*#__PURE__*/react.createElement(es/* AnimatePresence */.Ny, null, open && /*#__PURE__*/react.createElement(DialogContext.Provider, {
    value: {
      setIcon,
      setFooter,
      setIconPosition
    }
  }, /*#__PURE__*/react.createElement(headlessui_esm/* Dialog */.lG, {
    static: true,
    as: es/* motion */.PY.div,
    initial: {
      opacity: 0
    },
    animate: {
      opacity: 1
    },
    exit: {
      opacity: 0
    },
    transition: {
      duration: reducedMotion ? 0 : 0.18
    },
    open: open,
    onClose: onDialogClose
  }, /*#__PURE__*/react.createElement("div", {
    className: 'fixed inset-0 bg-gray-900/50 z-40'
  }), /*#__PURE__*/react.createElement("div", {
    className: 'fixed inset-0 overflow-y-auto z-50'
  }, /*#__PURE__*/react.createElement("div", {
    ref: container,
    className: dialog_style_module.container,
    onMouseDown: onContainerClick.bind(undefined, true),
    onMouseUp: onContainerClick.bind(undefined, false)
  }, /*#__PURE__*/react.createElement(headlessui_esm/* Dialog */.lG.Panel, {
    as: es/* motion */.PY.div,
    initial: 'closed',
    animate: down ? 'bounce' : 'open',
    exit: 'closed',
    variants: reducedMotion ? {
      open: {
        opacity: 1,
        scale: 1,
        transition: {
          duration: 0
        }
      },
      closed: {
        opacity: 0,
        scale: 1,
        transition: {
          duration: 0
        }
      },
      bounce: {
        opacity: 1,
        scale: 1,
        transition: {
          duration: 0
        }
      }
    } : variants,
    className: dialog_style_module.panel
  }, /*#__PURE__*/react.createElement("div", {
    className: 'flex p-6 pb-0 overflow-y-auto'
  }, iconPosition === 'container' && icon, /*#__PURE__*/react.createElement("div", {
    className: 'flex-1 max-h-[70vh] min-w-0'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'flex items-center'
  }, iconPosition !== 'container' && icon, /*#__PURE__*/react.createElement("div", null, title && /*#__PURE__*/react.createElement(headlessui_esm/* Dialog */.lG.Title, {
    className: dialog_style_module.title
  }, title), description && /*#__PURE__*/react.createElement(headlessui_esm/* Dialog */.lG.Description, null, description))), children, /*#__PURE__*/react.createElement("div", {
    className: 'invisible h-6'
  }))), footer, !hideCloseIcon && /*#__PURE__*/react.createElement("div", {
    className: 'absolute right-0 top-0 m-4'
  }, /*#__PURE__*/react.createElement(elements_button/* Button */.$.Text, {
    size: elements_button/* Button */.$.Sizes.Small,
    shape: elements_button/* Button */.$.Shapes.IconSquare,
    onClick: onClose,
    className: 'group'
  }, /*#__PURE__*/react.createElement(esm/* XIcon */.uv5, {
    className: dialog_style_module.close_icon
  })))))))));
});
// EXTERNAL MODULE: ./resources/scripts/plugins/useDeepCompareEffect.ts
var useDeepCompareEffect = __webpack_require__(8419);
;// ./resources/scripts/components/elements/dialog/DialogFooter.tsx



/* harmony default export */ const DialogFooter = (_ref => {
  let {
    children
  } = _ref;
  const {
    setFooter
  } = (0,react.useContext)(DialogContext);
  (0,useDeepCompareEffect/* useDeepCompareEffect */.I)(() => {
    setFooter(/*#__PURE__*/react.createElement("div", {
      className: 'px-6 py-3 bg-gray-700 flex items-center justify-end space-x-3 rounded-b'
    }, children));
  }, [children]);
  return null;
});
// EXTERNAL MODULE: ./node_modules/@heroicons/react/outline/esm/index.js + 230 modules
var outline_esm = __webpack_require__(8282);
// EXTERNAL MODULE: ./node_modules/classnames/index.js
var classnames = __webpack_require__(5755);
var classnames_default = /*#__PURE__*/__webpack_require__.n(classnames);
;// ./resources/scripts/components/elements/dialog/DialogIcon.tsx




const icons = {
  danger: outline_esm/* ShieldExclamationIcon */.icp,
  warning: outline_esm/* ExclamationIcon */.hZx,
  success: outline_esm/* CheckIcon */.Srz,
  info: outline_esm/* InformationCircleIcon */.KSg
};
/* harmony default export */ const DialogIcon = (_ref => {
  let {
    type,
    position,
    className
  } = _ref;
  const {
    setIcon,
    setIconPosition
  } = (0,react.useContext)(DialogContext);
  (0,react.useEffect)(() => {
    const Icon = icons[type];
    setIcon(/*#__PURE__*/react.createElement("div", {
      className: classnames_default()(dialog_style_module.dialog_icon, dialog_style_module[type], className)
    }, /*#__PURE__*/react.createElement(Icon, {
      className: 'w-6 h-6'
    })));
  }, [type, className]);
  (0,react.useEffect)(() => {
    setIconPosition(position);
  }, [position]);
  return null;
});
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/extends.js
var esm_extends = __webpack_require__(4180);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js
var objectWithoutProperties = __webpack_require__(8801);
;// ./resources/scripts/components/elements/dialog/ConfirmationDialog.tsx





/* harmony default export */ const ConfirmationDialog = (_ref => {
  let {
      confirm = 'Okay',
      children,
      onConfirmed
    } = _ref,
    props = (0,objectWithoutProperties/* default */.A)(_ref, ["confirm", "children", "onConfirmed"]);
  return /*#__PURE__*/react.createElement(dialog_Dialog, (0,esm_extends/* default */.A)({}, props, {
    description: typeof children === 'string' ? children : undefined
  }), typeof children !== 'string' && children, /*#__PURE__*/react.createElement(dialog_Dialog.Footer, null, /*#__PURE__*/react.createElement(elements_button/* Button */.$.Text, {
    onClick: props.onClose
  }, "Cancel"), /*#__PURE__*/react.createElement(elements_button/* Button */.$.Danger, {
    onClick: onConfirmed
  }, confirm)));
});
;// ./resources/scripts/components/elements/dialog/types.d.ts

;// ./resources/scripts/components/elements/dialog/context.ts

const DialogContext = /*#__PURE__*/react.createContext({
  setIcon: () => null,
  setFooter: () => null,
  setIconPosition: () => null
});
const DialogWrapperContext = /*#__PURE__*/react.createContext({
  props: {},
  setProps: () => null,
  close: () => null
});
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js
var injectStylesIntoStyleTag = __webpack_require__(6186);
var injectStylesIntoStyleTag_default = /*#__PURE__*/__webpack_require__.n(injectStylesIntoStyleTag);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/styleDomAPI.js
var styleDomAPI = __webpack_require__(2155);
var styleDomAPI_default = /*#__PURE__*/__webpack_require__.n(styleDomAPI);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/insertBySelector.js
var insertBySelector = __webpack_require__(7433);
var insertBySelector_default = /*#__PURE__*/__webpack_require__.n(insertBySelector);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js
var setAttributesWithoutAttributes = __webpack_require__(8626);
var setAttributesWithoutAttributes_default = /*#__PURE__*/__webpack_require__.n(setAttributesWithoutAttributes);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/insertStyleElement.js
var insertStyleElement = __webpack_require__(8990);
var insertStyleElement_default = /*#__PURE__*/__webpack_require__.n(insertStyleElement);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/styleTagTransform.js
var styleTagTransform = __webpack_require__(9827);
var styleTagTransform_default = /*#__PURE__*/__webpack_require__.n(styleTagTransform);
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./resources/scripts/components/elements/dialog/style.module.css
var style_module = __webpack_require__(4904);
;// ./resources/scripts/components/elements/dialog/style.module.css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());
options.insert = insertBySelector_default().bind(null, "head");
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(style_module/* default */.A, options);




       /* harmony default export */ const dialog_style_module = (style_module/* default */.A && style_module/* default */.A.locals ? style_module/* default */.A.locals : undefined);

;// ./resources/scripts/components/elements/dialog/index.ts




const dialog_Dialog = Object.assign(Dialog, {
  Confirm: ConfirmationDialog,
  Footer: DialogFooter,
  Icon: DialogIcon
});





/***/ },

/***/ 4746
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7810);
/* harmony import */ var _fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(4457);
/* harmony import */ var _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7648);



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_ref => {
  let {
    kind,
    src,
    size = 40
  } = _ref;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
    className: `runtime-icon runtime-${kind}`,
    style: {
      width: size,
      height: size
    }
  }, kind === 'python' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", null, "Py") : kind === 'node' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", null, "JS") : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_fortawesome_react_fontawesome__WEBPACK_IMPORTED_MODULE_1__/* .FontAwesomeIcon */ .g, {
    icon: kind === 'minecraft' ? _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__/* .faCube */ .br3 : _fortawesome_free_solid_svg_icons__WEBPACK_IMPORTED_MODULE_2__/* .faServer */ .D6w
  }), src && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    src: src,
    alt: kind,
    onError: e => {
      e.currentTarget.style.display = 'none';
    }
  }));
});

/***/ },

/***/ 8958
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   k: () => (/* binding */ runtimeProfile),
/* harmony export */   v: () => (/* binding */ minecraftFeatures)
/* harmony export */ });
const runtimeProfile = server => {
  var _image$match;
  const installed = server.installedSoftware;
  const egg = installed ? {
    paper: 'Paper',
    purpur: 'Purpur',
    vanilla: 'Vanilla',
    fabric: 'Fabric'
  }[installed.software] || installed.software : server.eggName || 'Server';
  const identity = `${server.nestName || ''} ${egg}`.toLowerCase();
  const image = server.dockerImage || '';
  const minecraft = /minecraft|paper|spigot|bungeecord|waterfall|velocity|purpur|fabric|forge|bedrock/.test(identity);
  const python = !minecraft && /python/.test(`${identity} ${image}`);
  const node = !minecraft && !python && /nodejs|node\.js|node[_:-]?\d|node_|javascript|typescript/.test(`${identity} ${image}`);
  const kind = minecraft ? 'minecraft' : python ? 'python' : node ? 'node' : 'server';
  const runtime = minecraft ? 'Minecraft' : python ? 'Python' : node ? 'Node.js' : egg;
  const imageVersion = (_image$match = image.match(/(?:python|nodejs|node|java)[_:-](\d+(?:\.\d+){0,2})/i)) === null || _image$match === void 0 ? void 0 : _image$match[1];
  const versionVar = server.variables.find(v => /^(MINECRAFT_VERSION|MC_VERSION|SERVER_VERSION|PAPER_VERSION|BUNGEE_VERSION|VELOCITY_VERSION|PYTHON_VERSION|NODE_VERSION)$/.test(v.envVariable));
  const configured = (versionVar === null || versionVar === void 0 ? void 0 : versionVar.serverValue) || (versionVar === null || versionVar === void 0 ? void 0 : versionVar.defaultValue);
  const version = (installed === null || installed === void 0 ? void 0 : installed.version) || (configured && /^\d+(?:\.\d+){0,3}$/.test(configured) ? configured : undefined);
  const runtimeLabel = minecraft ? imageVersion ? `Java ${imageVersion}` : runtime : imageVersion ? `${runtime} ${imageVersion}` : runtime;
  return {
    kind,
    minecraft,
    runtime,
    runtimeLabel,
    egg,
    version,
    label: minecraft ? `${egg}${version ? ` ${version}` : ''}` : runtimeLabel
  };
};
const minecraftFeatures = server => {
  const profile = runtimeProfile(server);
  const minecraft = profile.minecraft && !/python|nodejs|node_/i.test(server.dockerImage || '');
  const paper = minecraft && /\bpaper(?:mc)?\b/i.test(profile.egg || '');
  const spigot = minecraft && /\bspigot\b/i.test(profile.egg || '');
  const modLoader = minecraft ? /neoforge/i.test(profile.egg) ? 'neoforge' : /fabric/i.test(profile.egg) ? 'fabric' : /forge/i.test(profile.egg) ? 'forge' : null : null;
  return {
    mods: !!modLoader,
    modLoader,
    minecraft,
    options: minecraft && !/bungee|waterfall|velocity|bedrock/i.test(profile.egg || ''),
    plugins: paper || spigot,
    loader: paper ? 'paper' : spigot ? 'spigot' : null
  };
};

/***/ },

/***/ 5101
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   d: () => (/* binding */ installedSoftwareKey)
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8175);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7810);
/* harmony import */ var swr__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(6642);
/* harmony import */ var _api_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(4134);
/* harmony import */ var _state_server__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(9748);

function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,_babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }




const installedSoftwareKey = id => `/api/client/servers/${id}/minecraft/software/status`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((id, enabled) => {
  const setServer = _state_server__WEBPACK_IMPORTED_MODULE_4__/* .ServerContext */ .P.useStoreActions(actions => actions.server.setServerFromState);
  const {
    data
  } = (0,swr__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .Ay)(enabled ? installedSoftwareKey(id) : null, () => _api_http__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .Ay.get(installedSoftwareKey(id)).then(r => r.data), {
    refreshInterval: 5000,
    revalidateOnFocus: true
  });
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (data) setServer(s => s.id === id && JSON.stringify(s.installedSoftware) !== JSON.stringify(data.installed) ? _objectSpread(_objectSpread({}, s), {}, {
      installedSoftware: data.installed
    }) : s);
  }, [data, id]);
  return data;
});

/***/ },

/***/ 9385
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   T: () => (/* binding */ SocketRequest),
/* harmony export */   y: () => (/* binding */ SocketEvent)
/* harmony export */ });
let SocketEvent;
(function (SocketEvent) {
  SocketEvent["DAEMON_MESSAGE"] = "daemon message";
  SocketEvent["DAEMON_ERROR"] = "daemon error";
  SocketEvent["INSTALL_OUTPUT"] = "install output";
  SocketEvent["INSTALL_STARTED"] = "install started";
  SocketEvent["INSTALL_COMPLETED"] = "install completed";
  SocketEvent["CONSOLE_OUTPUT"] = "console output";
  SocketEvent["STATUS"] = "status";
  SocketEvent["STATS"] = "stats";
  SocketEvent["TRANSFER_LOGS"] = "transfer logs";
  SocketEvent["TRANSFER_STATUS"] = "transfer status";
  SocketEvent["BACKUP_COMPLETED"] = "backup completed";
  SocketEvent["BACKUP_RESTORE_COMPLETED"] = "backup restore completed";
})(SocketEvent || (SocketEvent = {}));
let SocketRequest;
(function (SocketRequest) {
  SocketRequest["SEND_LOGS"] = "send logs";
  SocketRequest["SEND_STATS"] = "send stats";
  SocketRequest["SET_STATE"] = "set state";
})(SocketRequest || (SocketRequest = {}));

/***/ },

/***/ 4299
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4859);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7810);
/* harmony import */ var _state_server__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(9748);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7275);
/* harmony import */ var _helpers__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(6562);











/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_ref => {
  let {
    renderLeft,
    withinFileEditor,
    isNewFile
  } = _ref;
  const [file, setFile] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
  const id = _state_server__WEBPACK_IMPORTED_MODULE_2__/* .ServerContext */ .P.useStoreState(state => state.server.data.id);
  const directory = _state_server__WEBPACK_IMPORTED_MODULE_2__/* .ServerContext */ .P.useStoreState(state => state.files.directory);
  const {
    hash
  } = (0,react_router_dom__WEBPACK_IMPORTED_MODULE_3__/* .useLocation */ .zy)();
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    const path = (0,_helpers__WEBPACK_IMPORTED_MODULE_4__/* .hashToPath */ .DS)(hash);
    if (withinFileEditor && !isNewFile) {
      const name = path.split('/').pop() || null;
      setFile(name);
    }
  }, [withinFileEditor, isNewFile, hash]);
  const breadcrumbs = () => directory.split('/').filter(directory => !!directory).map((directory, index, dirs) => {
    if (!withinFileEditor && index === dirs.length - 1) {
      return {
        name: directory
      };
    }
    return {
      name: directory,
      path: `/${dirs.slice(0, index + 1).join('/')}`
    };
  });
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv, null, renderLeft || /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledDiv2, null), "/", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledSpan, null, "home"), "/", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledNavLink, {
    to: `/server/${id}/files`
  }, "container"), "/", breadcrumbs().map((crumb, index) => crumb.path ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, {
    key: index
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledNavLink2, {
    to: `/server/${id}/files#${(0,_helpers__WEBPACK_IMPORTED_MODULE_4__/* .encodePathSegments */ .Kn)(crumb.path)}`
  }, crumb.name), "/") : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledSpan2, {
    key: index
  }, crumb.name)), file && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_StyledSpan3, null, file)));
});
var _StyledDiv = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "FileManagerBreadcrumbs___StyledDiv",
  componentId: "sc-1yfrkfk-0"
})({
  "display": "flex",
  "flexGrow": "0",
  "alignItems": "center",
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "--tw-text-opacity": "1",
  "color": "rgba(68, 58, 92, var(--tw-text-opacity))",
  "overflowX": "hidden"
});
var _StyledDiv2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("div").withConfig({
  displayName: "FileManagerBreadcrumbs___StyledDiv2",
  componentId: "sc-1yfrkfk-1"
})({
  "width": "3rem"
});
var _StyledSpan = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("span").withConfig({
  displayName: "FileManagerBreadcrumbs___StyledSpan",
  componentId: "sc-1yfrkfk-2"
})({
  "paddingLeft": "0.25rem",
  "paddingRight": "0.25rem",
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))"
});
var _StyledNavLink = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(react_router_dom__WEBPACK_IMPORTED_MODULE_3__/* .NavLink */ .k2).withConfig({
  displayName: "FileManagerBreadcrumbs___StyledNavLink",
  componentId: "sc-1yfrkfk-3"
})({
  "paddingLeft": "0.25rem",
  "paddingRight": "0.25rem",
  "--tw-text-opacity": "1",
  "color": "rgba(201, 195, 217, var(--tw-text-opacity))",
  "textDecoration": "none",
  ":hover": {
    "--tw-text-opacity": "1",
    "color": "rgba(236, 233, 245, var(--tw-text-opacity))"
  }
});
var _StyledNavLink2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)(react_router_dom__WEBPACK_IMPORTED_MODULE_3__/* .NavLink */ .k2).withConfig({
  displayName: "FileManagerBreadcrumbs___StyledNavLink2",
  componentId: "sc-1yfrkfk-4"
})({
  "paddingLeft": "0.25rem",
  "paddingRight": "0.25rem",
  "--tw-text-opacity": "1",
  "color": "rgba(201, 195, 217, var(--tw-text-opacity))",
  "textDecoration": "none",
  ":hover": {
    "--tw-text-opacity": "1",
    "color": "rgba(236, 233, 245, var(--tw-text-opacity))"
  }
});
var _StyledSpan2 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("span").withConfig({
  displayName: "FileManagerBreadcrumbs___StyledSpan2",
  componentId: "sc-1yfrkfk-5"
})({
  "paddingLeft": "0.25rem",
  "paddingRight": "0.25rem",
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))"
});
var _StyledSpan3 = (0,styled_components__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .Ay)("span").withConfig({
  displayName: "FileManagerBreadcrumbs___StyledSpan3",
  componentId: "sc-1yfrkfk-6"
})({
  "paddingLeft": "0.25rem",
  "paddingRight": "0.25rem",
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))"
});

/***/ },

/***/ 9097
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: () => (/* binding */ schedules_EditScheduleModal)
});

// EXTERNAL MODULE: ./node_modules/styled-components/dist/styled-components.browser.esm.js + 4 modules
var styled_components_browser_esm = __webpack_require__(4859);
// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(7810);
// EXTERNAL MODULE: ./resources/scripts/components/elements/Field.tsx
var Field = __webpack_require__(8332);
// EXTERNAL MODULE: ./node_modules/formik/dist/formik.esm.js + 6 modules
var formik_esm = __webpack_require__(4768);
// EXTERNAL MODULE: ./resources/scripts/components/elements/FormikSwitch.tsx
var FormikSwitch = __webpack_require__(2084);
// EXTERNAL MODULE: ./resources/scripts/api/server/schedules/getServerSchedules.ts
var getServerSchedules = __webpack_require__(4488);
// EXTERNAL MODULE: ./resources/scripts/api/http.ts
var http = __webpack_require__(4134);
;// ./resources/scripts/api/server/schedules/createOrUpdateSchedule.ts


/* harmony default export */ const createOrUpdateSchedule = (async (uuid, schedule) => {
  const {
    data
  } = await http/* default */.Ay.post(`/api/client/servers/${uuid}/schedules${schedule.id ? `/${schedule.id}` : ''}`, {
    is_active: schedule.isActive,
    only_when_online: schedule.onlyWhenOnline,
    name: schedule.name,
    minute: schedule.cron.minute,
    hour: schedule.cron.hour,
    day_of_month: schedule.cron.dayOfMonth,
    month: schedule.cron.month,
    day_of_week: schedule.cron.dayOfWeek
  });
  return (0,getServerSchedules/* rawDataToServerSchedule */.Qk)(data.attributes);
});
// EXTERNAL MODULE: ./resources/scripts/state/server/index.ts + 5 modules
var server = __webpack_require__(9748);
// EXTERNAL MODULE: ./resources/scripts/components/FlashMessageRender.tsx
var FlashMessageRender = __webpack_require__(713);
// EXTERNAL MODULE: ./resources/scripts/plugins/useFlash.ts
var useFlash = __webpack_require__(5161);
// EXTERNAL MODULE: ./resources/scripts/components/elements/button/index.ts + 3 modules
var elements_button = __webpack_require__(5715);
// EXTERNAL MODULE: ./resources/scripts/context/ModalContext.ts
var ModalContext = __webpack_require__(9723);
// EXTERNAL MODULE: ./resources/scripts/hoc/asModal.tsx
var asModal = __webpack_require__(5577);
// EXTERNAL MODULE: ./resources/scripts/components/elements/Switch.tsx
var Switch = __webpack_require__(3246);
;// ./resources/scripts/components/server/schedules/ScheduleCheatsheetCards.tsx


































/* harmony default export */ const ScheduleCheatsheetCards = (() => {
  return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(_StyledDiv, null, /*#__PURE__*/react.createElement(_StyledDiv2, null, /*#__PURE__*/react.createElement(_StyledH, null, "Examples"), /*#__PURE__*/react.createElement(_StyledDiv3, null, /*#__PURE__*/react.createElement(_StyledDiv4, null, "*/5 * * * *"), /*#__PURE__*/react.createElement(_StyledDiv5, null, "every 5 minutes")), /*#__PURE__*/react.createElement(_StyledDiv6, null, /*#__PURE__*/react.createElement(_StyledDiv7, null, "0 */1 * * *"), /*#__PURE__*/react.createElement(_StyledDiv8, null, "every hour")), /*#__PURE__*/react.createElement(_StyledDiv9, null, /*#__PURE__*/react.createElement(_StyledDiv0, null, "0 8-12 * * *"), /*#__PURE__*/react.createElement(_StyledDiv1, null, "hour range")), /*#__PURE__*/react.createElement(_StyledDiv10, null, /*#__PURE__*/react.createElement(_StyledDiv11, null, "0 0 * * *"), /*#__PURE__*/react.createElement(_StyledDiv12, null, "once a day")), /*#__PURE__*/react.createElement(_StyledDiv13, null, /*#__PURE__*/react.createElement(_StyledDiv14, null, "0 0 * * MON"), /*#__PURE__*/react.createElement(_StyledDiv15, null, "every Monday")))), /*#__PURE__*/react.createElement(_StyledDiv16, null, /*#__PURE__*/react.createElement(_StyledH2, null, "Special Characters"), /*#__PURE__*/react.createElement(_StyledDiv17, null, /*#__PURE__*/react.createElement(_StyledDiv18, null, /*#__PURE__*/react.createElement(_StyledDiv19, null, "*"), /*#__PURE__*/react.createElement(_StyledDiv20, null, "any value")), /*#__PURE__*/react.createElement(_StyledDiv21, null, /*#__PURE__*/react.createElement(_StyledDiv22, null, ","), /*#__PURE__*/react.createElement(_StyledDiv23, null, "value list separator")), /*#__PURE__*/react.createElement(_StyledDiv24, null, /*#__PURE__*/react.createElement(_StyledDiv25, null, "-"), /*#__PURE__*/react.createElement(_StyledDiv26, null, "range values")), /*#__PURE__*/react.createElement(_StyledDiv27, null, /*#__PURE__*/react.createElement(_StyledDiv28, null, "/"), /*#__PURE__*/react.createElement(_StyledDiv29, null, "step values")))));
});
var _StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv",
  componentId: "sc-fr1egy-0"
})({
  "height": "100%",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(48, 48, 52, var(--tw-bg-opacity))",
  "@media (min-width: 768px)": {
    "width": "50%"
  }
});
var _StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv2",
  componentId: "sc-fr1egy-1"
})({
  "display": "flex",
  "flexDirection": "column"
});
var _StyledH = (0,styled_components_browser_esm/* default */.Ay)("h2").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledH",
  componentId: "sc-fr1egy-2"
})({
  "paddingTop": "1rem",
  "paddingBottom": "1rem",
  "paddingLeft": "1.5rem",
  "paddingRight": "1.5rem",
  "fontWeight": "700"
});
var _StyledDiv3 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv3",
  componentId: "sc-fr1egy-3"
})({
  "display": "flex",
  "paddingTop": "1rem",
  "paddingBottom": "1rem",
  "paddingLeft": "1.5rem",
  "paddingRight": "1.5rem",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(68, 58, 92, var(--tw-bg-opacity))"
});
var _StyledDiv4 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv4",
  componentId: "sc-fr1egy-4"
})({
  "width": "50%"
});
var _StyledDiv5 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv5",
  componentId: "sc-fr1egy-5"
})({
  "width": "50%"
});
var _StyledDiv6 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv6",
  componentId: "sc-fr1egy-6"
})({
  "display": "flex",
  "paddingTop": "1rem",
  "paddingBottom": "1rem",
  "paddingLeft": "1.5rem",
  "paddingRight": "1.5rem"
});
var _StyledDiv7 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv7",
  componentId: "sc-fr1egy-7"
})({
  "width": "50%"
});
var _StyledDiv8 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv8",
  componentId: "sc-fr1egy-8"
})({
  "width": "50%"
});
var _StyledDiv9 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv9",
  componentId: "sc-fr1egy-9"
})({
  "display": "flex",
  "paddingTop": "1rem",
  "paddingBottom": "1rem",
  "paddingLeft": "1.5rem",
  "paddingRight": "1.5rem",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(68, 58, 92, var(--tw-bg-opacity))"
});
var _StyledDiv0 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv0",
  componentId: "sc-fr1egy-10"
})({
  "width": "50%"
});
var _StyledDiv1 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv1",
  componentId: "sc-fr1egy-11"
})({
  "width": "50%"
});
var _StyledDiv10 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv10",
  componentId: "sc-fr1egy-12"
})({
  "display": "flex",
  "paddingTop": "1rem",
  "paddingBottom": "1rem",
  "paddingLeft": "1.5rem",
  "paddingRight": "1.5rem"
});
var _StyledDiv11 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv11",
  componentId: "sc-fr1egy-13"
})({
  "width": "50%"
});
var _StyledDiv12 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv12",
  componentId: "sc-fr1egy-14"
})({
  "width": "50%"
});
var _StyledDiv13 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv13",
  componentId: "sc-fr1egy-15"
})({
  "display": "flex",
  "paddingTop": "1rem",
  "paddingBottom": "1rem",
  "paddingLeft": "1.5rem",
  "paddingRight": "1.5rem",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(68, 58, 92, var(--tw-bg-opacity))"
});
var _StyledDiv14 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv14",
  componentId: "sc-fr1egy-16"
})({
  "width": "50%"
});
var _StyledDiv15 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv15",
  componentId: "sc-fr1egy-17"
})({
  "width": "50%"
});
var _StyledDiv16 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv16",
  componentId: "sc-fr1egy-18"
})({
  "height": "100%",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(48, 48, 52, var(--tw-bg-opacity))",
  "@media (min-width: 768px)": {
    "width": "50%"
  }
});
var _StyledH2 = (0,styled_components_browser_esm/* default */.Ay)("h2").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledH2",
  componentId: "sc-fr1egy-19"
})({
  "paddingTop": "1rem",
  "paddingBottom": "1rem",
  "paddingLeft": "1.5rem",
  "paddingRight": "1.5rem",
  "fontWeight": "700"
});
var _StyledDiv17 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv17",
  componentId: "sc-fr1egy-20"
})({
  "display": "flex",
  "flexDirection": "column"
});
var _StyledDiv18 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv18",
  componentId: "sc-fr1egy-21"
})({
  "display": "flex",
  "paddingTop": "1rem",
  "paddingBottom": "1rem",
  "paddingLeft": "1.5rem",
  "paddingRight": "1.5rem",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(68, 58, 92, var(--tw-bg-opacity))"
});
var _StyledDiv19 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv19",
  componentId: "sc-fr1egy-22"
})({
  "width": "50%"
});
var _StyledDiv20 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv20",
  componentId: "sc-fr1egy-23"
})({
  "width": "50%"
});
var _StyledDiv21 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv21",
  componentId: "sc-fr1egy-24"
})({
  "display": "flex",
  "paddingTop": "1rem",
  "paddingBottom": "1rem",
  "paddingLeft": "1.5rem",
  "paddingRight": "1.5rem"
});
var _StyledDiv22 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv22",
  componentId: "sc-fr1egy-25"
})({
  "width": "50%"
});
var _StyledDiv23 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv23",
  componentId: "sc-fr1egy-26"
})({
  "width": "50%"
});
var _StyledDiv24 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv24",
  componentId: "sc-fr1egy-27"
})({
  "display": "flex",
  "paddingTop": "1rem",
  "paddingBottom": "1rem",
  "paddingLeft": "1.5rem",
  "paddingRight": "1.5rem",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(68, 58, 92, var(--tw-bg-opacity))"
});
var _StyledDiv25 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv25",
  componentId: "sc-fr1egy-28"
})({
  "width": "50%"
});
var _StyledDiv26 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv26",
  componentId: "sc-fr1egy-29"
})({
  "width": "50%"
});
var _StyledDiv27 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv27",
  componentId: "sc-fr1egy-30"
})({
  "display": "flex",
  "paddingTop": "1rem",
  "paddingBottom": "1rem",
  "paddingLeft": "1.5rem",
  "paddingRight": "1.5rem"
});
var _StyledDiv28 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv28",
  componentId: "sc-fr1egy-31"
})({
  "width": "50%"
});
var _StyledDiv29 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleCheatsheetCards___StyledDiv29",
  componentId: "sc-fr1egy-32"
})({
  "width": "50%"
});
;// ./resources/scripts/components/server/schedules/EditScheduleModal.tsx























const EditScheduleModal = _ref => {
  var _schedule$isActive, _schedule$onlyWhenOnl;
  let {
    schedule
  } = _ref;
  const {
    addError,
    clearFlashes
  } = (0,useFlash/* default */.A)();
  const {
    dismiss
  } = (0,react.useContext)(ModalContext/* default */.A);
  const uuid = server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const appendSchedule = server/* ServerContext */.P.useStoreActions(actions => actions.schedules.appendSchedule);
  const [showCheatsheet, setShowCheetsheet] = (0,react.useState)(false);
  (0,react.useEffect)(() => {
    return () => {
      clearFlashes('schedule:edit');
    };
  }, []);
  const submit = (values, _ref2) => {
    let {
      setSubmitting
    } = _ref2;
    clearFlashes('schedule:edit');
    createOrUpdateSchedule(uuid, {
      id: schedule === null || schedule === void 0 ? void 0 : schedule.id,
      name: values.name,
      cron: {
        minute: values.minute,
        hour: values.hour,
        dayOfWeek: values.dayOfWeek,
        month: values.month,
        dayOfMonth: values.dayOfMonth
      },
      onlyWhenOnline: values.onlyWhenOnline,
      isActive: values.enabled
    }).then(schedule => {
      setSubmitting(false);
      appendSchedule(schedule);
      dismiss();
    }).catch(error => {
      console.error(error);
      setSubmitting(false);
      addError({
        key: 'schedule:edit',
        message: (0,http/* httpErrorToHuman */.Tn)(error)
      });
    });
  };
  return /*#__PURE__*/react.createElement(formik_esm/* Formik */.l1, {
    onSubmit: submit,
    initialValues: {
      name: (schedule === null || schedule === void 0 ? void 0 : schedule.name) || '',
      minute: (schedule === null || schedule === void 0 ? void 0 : schedule.cron.minute) || '*/5',
      hour: (schedule === null || schedule === void 0 ? void 0 : schedule.cron.hour) || '*',
      dayOfMonth: (schedule === null || schedule === void 0 ? void 0 : schedule.cron.dayOfMonth) || '*',
      month: (schedule === null || schedule === void 0 ? void 0 : schedule.cron.month) || '*',
      dayOfWeek: (schedule === null || schedule === void 0 ? void 0 : schedule.cron.dayOfWeek) || '*',
      enabled: (_schedule$isActive = schedule === null || schedule === void 0 ? void 0 : schedule.isActive) !== null && _schedule$isActive !== void 0 ? _schedule$isActive : true,
      onlyWhenOnline: (_schedule$onlyWhenOnl = schedule === null || schedule === void 0 ? void 0 : schedule.onlyWhenOnline) !== null && _schedule$onlyWhenOnl !== void 0 ? _schedule$onlyWhenOnl : true
    }
  }, _ref3 => {
    let {
      isSubmitting
    } = _ref3;
    return /*#__PURE__*/react.createElement(formik_esm/* Form */.lV, null, /*#__PURE__*/react.createElement(EditScheduleModal_StyledH, null, schedule ? 'Edit schedule' : 'Create new schedule'), /*#__PURE__*/react.createElement(_StyledFlashMessageRender, {
      byKey: 'schedule:edit'
    }), /*#__PURE__*/react.createElement(Field/* default */.A, {
      name: 'name',
      label: 'Schedule name',
      description: 'A human readable identifier for this schedule.'
    }), /*#__PURE__*/react.createElement(EditScheduleModal_StyledDiv, null, /*#__PURE__*/react.createElement(Field/* default */.A, {
      name: 'minute',
      label: 'Minute'
    }), /*#__PURE__*/react.createElement(Field/* default */.A, {
      name: 'hour',
      label: 'Hour'
    }), /*#__PURE__*/react.createElement(Field/* default */.A, {
      name: 'dayOfMonth',
      label: 'Day of month'
    }), /*#__PURE__*/react.createElement(Field/* default */.A, {
      name: 'month',
      label: 'Month'
    }), /*#__PURE__*/react.createElement(Field/* default */.A, {
      name: 'dayOfWeek',
      label: 'Day of week'
    })), /*#__PURE__*/react.createElement(_StyledP, null, "The schedule system supports the use of Cronjob syntax when defining when tasks should begin running. Use the fields above to specify when these tasks should begin running."), /*#__PURE__*/react.createElement(EditScheduleModal_StyledDiv2, null, /*#__PURE__*/react.createElement(Switch/* default */.A, {
      name: 'show_cheatsheet',
      description: 'Show the cron cheatsheet for some examples.',
      label: 'Show Cheatsheet',
      defaultChecked: showCheatsheet,
      onChange: () => setShowCheetsheet(s => !s)
    }), showCheatsheet && /*#__PURE__*/react.createElement(EditScheduleModal_StyledDiv3, null, /*#__PURE__*/react.createElement(ScheduleCheatsheetCards, null))), /*#__PURE__*/react.createElement(EditScheduleModal_StyledDiv4, null, /*#__PURE__*/react.createElement(FormikSwitch/* default */.A, {
      name: 'onlyWhenOnline',
      description: 'Only execute this schedule when the server is in a running state.',
      label: 'Only When Server Is Online'
    })), /*#__PURE__*/react.createElement(EditScheduleModal_StyledDiv5, null, /*#__PURE__*/react.createElement(FormikSwitch/* default */.A, {
      name: 'enabled',
      description: 'This schedule will be executed automatically if enabled.',
      label: 'Schedule Enabled'
    })), /*#__PURE__*/react.createElement(EditScheduleModal_StyledDiv6, null, /*#__PURE__*/react.createElement(elements_button/* Button */.$, {
      className: 'w-full sm:w-auto',
      type: 'submit',
      disabled: isSubmitting
    }, schedule ? 'Save changes' : 'Create schedule')));
  });
};
/* harmony default export */ const schedules_EditScheduleModal = ((0,asModal/* default */.A)()(EditScheduleModal));
var EditScheduleModal_StyledH = (0,styled_components_browser_esm/* default */.Ay)("h3").withConfig({
  displayName: "EditScheduleModal___StyledH",
  componentId: "sc-wh9db9-0"
})({
  "fontSize": "1.5rem",
  "lineHeight": "2rem",
  "marginBottom": "1.5rem"
});
var _StyledFlashMessageRender = (0,styled_components_browser_esm/* default */.Ay)(FlashMessageRender/* default */.A).withConfig({
  displayName: "EditScheduleModal___StyledFlashMessageRender",
  componentId: "sc-wh9db9-1"
})({
  "marginBottom": "1.5rem"
});
var EditScheduleModal_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "EditScheduleModal___StyledDiv",
  componentId: "sc-wh9db9-2"
})({
  "display": "grid",
  "gridTemplateColumns": "repeat(2, minmax(0, 1fr))",
  "gap": "1rem",
  "marginTop": "1.5rem",
  "@media (min-width: 640px)": {
    "gridTemplateColumns": "repeat(5, minmax(0, 1fr))"
  }
});
var _StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "EditScheduleModal___StyledP",
  componentId: "sc-wh9db9-3"
})({
  "--tw-text-opacity": "1",
  "color": "rgba(121, 110, 148, var(--tw-text-opacity))",
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "marginTop": "0.5rem"
});
var EditScheduleModal_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "EditScheduleModal___StyledDiv2",
  componentId: "sc-wh9db9-4"
})({
  "marginTop": "1.5rem",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(36, 36, 39, var(--tw-bg-opacity))",
  "borderWidth": "1px",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(22, 22, 24, var(--tw-border-opacity))",
  "--tw-shadow": "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)",
  "boxShadow": "var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)",
  "padding": "1rem",
  "borderRadius": "0.25rem"
});
var EditScheduleModal_StyledDiv3 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "EditScheduleModal___StyledDiv3",
  componentId: "sc-wh9db9-5"
})({
  "display": "block",
  "width": "100%",
  "@media (min-width: 768px)": {
    "display": "flex"
  }
});
var EditScheduleModal_StyledDiv4 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "EditScheduleModal___StyledDiv4",
  componentId: "sc-wh9db9-6"
})({
  "marginTop": "1.5rem",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(36, 36, 39, var(--tw-bg-opacity))",
  "borderWidth": "1px",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(22, 22, 24, var(--tw-border-opacity))",
  "--tw-shadow": "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)",
  "boxShadow": "var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)",
  "padding": "1rem",
  "borderRadius": "0.25rem"
});
var EditScheduleModal_StyledDiv5 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "EditScheduleModal___StyledDiv5",
  componentId: "sc-wh9db9-7"
})({
  "marginTop": "1.5rem",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(36, 36, 39, var(--tw-bg-opacity))",
  "borderWidth": "1px",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(22, 22, 24, var(--tw-border-opacity))",
  "--tw-shadow": "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)",
  "boxShadow": "var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)",
  "padding": "1rem",
  "borderRadius": "0.25rem"
});
var EditScheduleModal_StyledDiv6 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "EditScheduleModal___StyledDiv6",
  componentId: "sc-wh9db9-8"
})({
  "marginTop": "1.5rem",
  "textAlign": "right"
});

/***/ },

/***/ 7016
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7810);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5755);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);


const ScheduleCronRow = _ref => {
  let {
    cron,
    className
  } = _ref;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: classnames__WEBPACK_IMPORTED_MODULE_1___default()('flex', className)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'w-1/5 sm:w-auto text-center'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    className: 'font-medium'
  }, cron.minute), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    className: 'text-2xs text-neutral-500 uppercase'
  }, "Minute")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'w-1/5 sm:w-auto text-center ml-4'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    className: 'font-medium'
  }, cron.hour), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    className: 'text-2xs text-neutral-500 uppercase'
  }, "Hour")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'w-1/5 sm:w-auto text-center ml-4'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    className: 'font-medium'
  }, cron.dayOfMonth), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    className: 'text-2xs text-neutral-500 uppercase'
  }, "Day (Month)")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'w-1/5 sm:w-auto text-center ml-4'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    className: 'font-medium'
  }, cron.month), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    className: 'text-2xs text-neutral-500 uppercase'
  }, "Month")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: 'w-1/5 sm:w-auto text-center ml-4'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    className: 'font-medium'
  }, cron.dayOfWeek), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    className: 'text-2xs text-neutral-500 uppercase'
  }, "Day (Week)")));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ScheduleCronRow);

/***/ },

/***/ 9723
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7810);

const ModalContext = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createContext({
  dismiss: () => null,
  setPropOverrides: () => null
});
ModalContext.displayName = 'ModalContext';
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ModalContext);

/***/ },

/***/ 5577
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_extends__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4180);
/* harmony import */ var _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(8175);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7810);
/* harmony import */ var _components_elements_Modal__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(6015);
/* harmony import */ var _context_ModalContext__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(9723);
/* harmony import */ var react_fast_compare__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(2169);
/* harmony import */ var react_fast_compare__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_fast_compare__WEBPACK_IMPORTED_MODULE_5__);


function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,_babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }




// eslint-disable-next-line @typescript-eslint/ban-types
function asModal(modalProps) {
  return function (Component) {
    var _class;
    return _class = class extends react__WEBPACK_IMPORTED_MODULE_2__.PureComponent {
      constructor(props) {
        super(props);
        (0,_babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(this, "dismiss", () => this.setState({
          visible: false
        }));
        (0,_babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(this, "setPropOverrides", value => this.setState(state => ({
          propOverrides: !value ? {} : typeof value === 'function' ? value(state.propOverrides) : value
        })));
        this.state = {
          render: props.visible,
          visible: props.visible,
          propOverrides: {}
        };
      }
      get computedModalProps() {
        return _objectSpread(_objectSpread(_objectSpread({}, typeof modalProps === 'function' ? modalProps(this.props) : modalProps), this.state.propOverrides), {}, {
          visible: this.state.visible
        });
      }

      /**
       * @this {React.PureComponent<P & AsModalProps, State>}
       */
      componentDidUpdate(prevProps, prevState) {
        if (prevProps.visible && !this.props.visible) {
          this.setState({
            visible: false,
            propOverrides: {}
          });
        } else if (!prevProps.visible && this.props.visible) {
          this.setState({
            render: true,
            visible: true
          });
        }
        if (!this.state.render && !react_fast_compare__WEBPACK_IMPORTED_MODULE_5___default()(prevState.propOverrides, this.state.propOverrides)) {
          this.setState({
            propOverrides: {}
          });
        }
      }
      /**
       * @this {React.PureComponent<P & AsModalProps, State>}
       */
      render() {
        if (!this.state.render) return null;
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_elements_Modal__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, (0,_babel_runtime_helpers_extends__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)({
          appear: true,
          onDismissed: () => this.setState({
            render: false
          }, () => {
            if (typeof this.props.onModalDismissed === 'function') {
              this.props.onModalDismissed();
            }
          })
        }, this.computedModalProps), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_context_ModalContext__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A.Provider, {
          value: {
            dismiss: this.dismiss.bind(this),
            setPropOverrides: this.setPropOverrides.bind(this)
          }
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(Component, this.props)));
      }
    }, (0,_babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(_class, "displayName", `asModal(${Component.displayName})`), _class;
  };
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (asModal);

/***/ },

/***/ 5872
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (/* binding */ bytesToString),
/* harmony export */   h: () => (/* binding */ mbToBytes),
/* harmony export */   ip: () => (/* binding */ ip)
/* harmony export */ });
const _CONVERSION_UNIT = 1024;

/**
 * Given a value in megabytes converts it back down into bytes.
 */
function mbToBytes(megabytes) {
  return Math.floor(megabytes * _CONVERSION_UNIT * _CONVERSION_UNIT);
}

/**
 * Given an amount of bytes, converts them into a human readable string format
 * using "1024" as the divisor.
 */
function bytesToString(bytes) {
  let decimals = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 2;
  const k = _CONVERSION_UNIT;
  if (bytes < 1) return '0 Bytes';
  decimals = Math.floor(Math.max(0, decimals));
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const value = Number((bytes / Math.pow(k, i)).toFixed(decimals));
  return `${value} ${['Bytes', 'KiB', 'MiB', 'GiB', 'TiB'][i]}`;
}

/**
 * Formats an IPv4 or IPv6 address.
 */
function ip(value) {
  // noinspection RegExpSimplifiable
  return /([a-f0-9:]+:+)+[a-f0-9]+/.test(value) ? `[${value}]` : value;
}


/***/ },

/***/ 8419
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   I: () => (/* binding */ useDeepCompareEffect)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7810);
/* harmony import */ var _useDeepMemoize__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(3829);


const useDeepCompareEffect = (callback, dependencies) => (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(callback, (0,_useDeepMemoize__WEBPACK_IMPORTED_MODULE_1__/* .useDeepMemoize */ .a)(dependencies));

/***/ },

/***/ 5360
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   l: () => (/* binding */ useDeepCompareMemo)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7810);
/* harmony import */ var _plugins_useDeepMemoize__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(3829);


const useDeepCompareMemo = (callback, dependencies) => (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(callback, (0,_plugins_useDeepMemoize__WEBPACK_IMPORTED_MODULE_1__/* .useDeepMemoize */ .a)(dependencies));

/***/ },

/***/ 3829
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   a: () => (/* binding */ useDeepMemoize)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7810);
/* harmony import */ var react_fast_compare__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2169);
/* harmony import */ var react_fast_compare__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_fast_compare__WEBPACK_IMPORTED_MODULE_1__);


const useDeepMemoize = value => {
  const ref = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)();
  if (!react_fast_compare__WEBPACK_IMPORTED_MODULE_1___default()(value, ref.current)) {
    ref.current = value;
  }
  return ref.current;
};

/***/ },

/***/ 2910
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: () => (/* binding */ useFileManagerSwr),
  f: () => (/* binding */ getDirectorySwrKey)
});

// EXTERNAL MODULE: ./node_modules/swr/esm/index.js + 9 modules
var esm = __webpack_require__(6642);
// EXTERNAL MODULE: ./resources/scripts/api/http.ts
var http = __webpack_require__(4134);
// EXTERNAL MODULE: ./resources/scripts/api/transformers.ts
var transformers = __webpack_require__(6018);
;// ./resources/scripts/api/server/files/loadDirectory.ts


/* harmony default export */ const loadDirectory = (async (uuid, directory) => {
  const {
    data
  } = await http/* default */.Ay.get(`/api/client/servers/${uuid}/files/list`, {
    params: {
      directory: directory !== null && directory !== void 0 ? directory : '/'
    }
  });
  return (data.data || []).map(transformers/* rawDataToFileObject */.DJ);
});
// EXTERNAL MODULE: ./resources/scripts/helpers.ts
var helpers = __webpack_require__(6562);
// EXTERNAL MODULE: ./resources/scripts/state/server/index.ts + 5 modules
var server = __webpack_require__(9748);
;// ./resources/scripts/plugins/useFileManagerSwr.ts




const getDirectorySwrKey = (uuid, directory) => `${uuid}:files:${directory}`;
/* harmony default export */ const useFileManagerSwr = (() => {
  const uuid = server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const directory = server/* ServerContext */.P.useStoreState(state => state.files.directory);
  return (0,esm/* default */.Ay)(getDirectorySwrKey(uuid, directory), () => loadDirectory(uuid, (0,helpers/* cleanDirectoryPath */.qJ)(directory)), {
    focusThrottleInterval: 30000,
    revalidateOnMount: false,
    refreshInterval: 0,
    errorRetryCount: 2
  });
});

/***/ },

/***/ 5161
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   H: () => (/* binding */ useFlashKey)
/* harmony export */ });
/* harmony import */ var easy_peasy__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5298);

const useFlash = () => {
  return (0,easy_peasy__WEBPACK_IMPORTED_MODULE_0__/* .useStoreActions */ .E9)(actions => actions.flashes);
};
const useFlashKey = key => {
  const {
    addFlash,
    clearFlashes,
    clearAndAddHttpError
  } = useFlash();
  return {
    addError: (message, title) => addFlash({
      key,
      message,
      title,
      type: 'error'
    }),
    clearFlashes: () => clearFlashes(key),
    clearAndAddHttpError: error => clearAndAddHttpError({
      key,
      error
    })
  };
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (useFlash);

/***/ },

/***/ 2971
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   S: () => (/* binding */ usePermissions)
/* harmony export */ });
/* harmony import */ var _state_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9748);
/* harmony import */ var _plugins_useDeepCompareMemo__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5360);


const usePermissions = action => {
  const userPermissions = _state_server__WEBPACK_IMPORTED_MODULE_0__/* .ServerContext */ .P.useStoreState(state => state.server.permissions);
  return (0,_plugins_useDeepCompareMemo__WEBPACK_IMPORTED_MODULE_1__/* .useDeepCompareMemo */ .l)(() => {
    if (userPermissions[0] === '*') {
      return Array(Array.isArray(action) ? action.length : 1).fill(true);
    }
    return (Array.isArray(action) ? action : [action]).map(permission =>
    // Allows checking for any permission matching a name, for example files.*
    // will return if the user has any permission under the file.XYZ namespace.
    permission.endsWith('.*') && userPermissions.filter(p => p.startsWith(permission.split('.')[0])).length > 0 ||
    // Otherwise just check if the entire permission exists in the array or not.
    userPermissions.indexOf(permission) >= 0);
  }, [action, userPermissions]);
};

/***/ },

/***/ 2246
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _state_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9748);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7810);


const useWebsocketEvent = (event, callback) => {
  const {
    connected,
    instance
  } = _state_server__WEBPACK_IMPORTED_MODULE_0__/* .ServerContext */ .P.useStoreState(state => state.socket);
  const savedCallback = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    savedCallback.current = callback;
  }, [callback]);
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    const eventListener = event => savedCallback.current(event);
    if (connected && instance) {
      instance.addListener(event, eventListener);
    }
    return () => {
      instance && instance.removeListener(event, eventListener);
    };
  }, [event, connected, instance]);
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (useWebsocketEvent);

/***/ },

/***/ 177
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: () => (/* binding */ routes)
});

// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(7810);
// EXTERNAL MODULE: ./resources/scripts/components/runtime/useInstalledSoftware.ts
var useInstalledSoftware = __webpack_require__(5101);
// EXTERNAL MODULE: ./node_modules/copy-to-clipboard/index.js
var copy_to_clipboard = __webpack_require__(623);
var copy_to_clipboard_default = /*#__PURE__*/__webpack_require__.n(copy_to_clipboard);
// EXTERNAL MODULE: ./resources/scripts/state/server/index.ts + 5 modules
var state_server = __webpack_require__(9748);
// EXTERNAL MODULE: ./node_modules/react-fast-compare/index.js
var react_fast_compare = __webpack_require__(2169);
var react_fast_compare_default = /*#__PURE__*/__webpack_require__.n(react_fast_compare);
// EXTERNAL MODULE: ./resources/scripts/components/elements/Can.tsx
var Can = __webpack_require__(7418);
// EXTERNAL MODULE: ./node_modules/@fortawesome/react-fontawesome/index.es.js + 1 modules
var index_es = __webpack_require__(4457);
// EXTERNAL MODULE: ./node_modules/@fortawesome/free-solid-svg-icons/index.es.js
var free_solid_svg_icons_index_es = __webpack_require__(7648);
// EXTERNAL MODULE: ./resources/scripts/plugins/useWebsocketEvent.ts
var useWebsocketEvent = __webpack_require__(2246);
// EXTERNAL MODULE: ./resources/scripts/components/server/events.ts
var events = __webpack_require__(9385);
// EXTERNAL MODULE: ./resources/scripts/lib/formatters.ts
var formatters = __webpack_require__(5872);
;// ./resources/scripts/components/server/UptimeDuration.tsx

/* harmony default export */ const UptimeDuration = (_ref => {
  let {
    uptime
  } = _ref;
  const days = Math.floor(uptime / (24 * 60 * 60));
  const hours = Math.floor(Math.floor(uptime) / 60 / 60 % 24);
  const remainder = Math.floor(uptime - hours * 60 * 60);
  const minutes = Math.floor(remainder / 60 % 60);
  const seconds = remainder % 60;
  if (days > 0) {
    return /*#__PURE__*/react.createElement(react.Fragment, null, days, "d ", hours, "h ", minutes, "m");
  }
  return /*#__PURE__*/react.createElement(react.Fragment, null, hours, "h ", minutes, "m ", seconds, "s");
});
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/defineProperty.js
var defineProperty = __webpack_require__(8175);
// EXTERNAL MODULE: ./node_modules/xterm/lib/xterm.js
var xterm = __webpack_require__(4489);
// EXTERNAL MODULE: ./node_modules/xterm-addon-fit/lib/xterm-addon-fit.js
var xterm_addon_fit = __webpack_require__(4077);
// EXTERNAL MODULE: ./node_modules/xterm-addon-search/lib/xterm-addon-search.js
var xterm_addon_search = __webpack_require__(9495);
// EXTERNAL MODULE: ./node_modules/xterm-addon-search-bar/lib/xterm-addon-search-bar.esm.js
var xterm_addon_search_bar_esm = __webpack_require__(2742);
// EXTERNAL MODULE: ./node_modules/xterm-addon-web-links/lib/xterm-addon-web-links.js
var xterm_addon_web_links = __webpack_require__(6465);
// EXTERNAL MODULE: ./node_modules/xterm-addon-unicode11/lib/xterm-addon-unicode11.js
var xterm_addon_unicode11 = __webpack_require__(6885);
;// ./resources/scripts/plugins/XtermScrollDownHelperAddon.ts


class ScrollDownHelperAddon {
  constructor() {
    (0,defineProperty/* default */.A)(this, "terminal", new xterm.Terminal());
    (0,defineProperty/* default */.A)(this, "element", void 0);
  }
  activate(terminal) {
    this.terminal = terminal;
    this.terminal.onScroll(() => {
      if (this.isScrolledDown()) {
        this.hide();
      }
    });
    this.terminal.onLineFeed(() => {
      if (!this.isScrolledDown()) {
        this.show();
      }
    });
    this.show();
  }
  dispose() {
    // ignore
  }
  show() {
    if (!this.terminal || !this.terminal.element) {
      return;
    }
    if (this.element) {
      this.element.style.visibility = 'visible';
      return;
    }
    this.terminal.element.style.position = 'relative';
    this.element = document.createElement('div');
    this.element.innerHTML = '<svg aria-hidden="true" focusable="false" data-prefix="fas" data-icon="arrow-down" class="svg-inline--fa fa-bell fa-w-14" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path fill="currentColor" d="M374.6 310.6l-160 160C208.4 476.9 200.2 480 192 480s-16.38-3.125-22.62-9.375l-160-160c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0L160 370.8V64c0-17.69 14.33-31.1 31.1-31.1S224 46.31 224 64v306.8l105.4-105.4c12.5-12.5 32.75-12.5 45.25 0S387.1 298.1 374.6 310.6z"/></svg>';
    this.element.style.position = 'absolute';
    this.element.style.right = '1.5rem';
    this.element.style.bottom = '.5rem';
    this.element.style.padding = '.5rem';
    this.element.style.fontSize = '1.25em';
    this.element.style.boxShadow = '0 2px 8px #000';
    this.element.style.backgroundColor = '#252526';
    this.element.style.zIndex = '999';
    this.element.style.cursor = 'pointer';
    this.element.addEventListener('click', () => {
      this.terminal.scrollToBottom();
    });
    this.terminal.element.appendChild(this.element);
  }
  hide() {
    if (this.element) {
      this.element.style.visibility = 'hidden';
    }
  }
  isScrolledDown() {
    return this.terminal.buffer.active.viewportY === this.terminal.buffer.active.baseY;
  }
}
// EXTERNAL MODULE: ./resources/scripts/components/elements/SpinnerOverlay.tsx
var SpinnerOverlay = __webpack_require__(4675);
// EXTERNAL MODULE: ./node_modules/debounce/index.js
var debounce = __webpack_require__(680);
// EXTERNAL MODULE: ./node_modules/classnames/index.js
var classnames = __webpack_require__(5755);
var classnames_default = /*#__PURE__*/__webpack_require__.n(classnames);
// EXTERNAL MODULE: ./node_modules/xterm/css/xterm.css
var css_xterm = __webpack_require__(3391);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js
var injectStylesIntoStyleTag = __webpack_require__(6186);
var injectStylesIntoStyleTag_default = /*#__PURE__*/__webpack_require__.n(injectStylesIntoStyleTag);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/styleDomAPI.js
var styleDomAPI = __webpack_require__(2155);
var styleDomAPI_default = /*#__PURE__*/__webpack_require__.n(styleDomAPI);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/insertBySelector.js
var insertBySelector = __webpack_require__(7433);
var insertBySelector_default = /*#__PURE__*/__webpack_require__.n(insertBySelector);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js
var setAttributesWithoutAttributes = __webpack_require__(8626);
var setAttributesWithoutAttributes_default = /*#__PURE__*/__webpack_require__.n(setAttributesWithoutAttributes);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/insertStyleElement.js
var insertStyleElement = __webpack_require__(8990);
var insertStyleElement_default = /*#__PURE__*/__webpack_require__.n(insertStyleElement);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/styleTagTransform.js
var styleTagTransform = __webpack_require__(9827);
var styleTagTransform_default = /*#__PURE__*/__webpack_require__.n(styleTagTransform);
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./resources/scripts/components/server/console/style.module.css
var style_module = __webpack_require__(6681);
;// ./resources/scripts/components/server/console/style.module.css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());
options.insert = insertBySelector_default().bind(null, "head");
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(style_module/* default */.A, options);




       /* harmony default export */ const console_style_module = (style_module/* default */.A && style_module/* default */.A.locals ? style_module/* default */.A.locals : undefined);

;// ./resources/scripts/components/server/console/Console.tsx

function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }















const theme = {
  background: '#0b0b0d',
  cursor: 'transparent',
  black: '#0b0b0d',
  red: '#EF4444',
  green: '#22C55E',
  yellow: '#FBBF24',
  blue: '#3B82F6',
  magenta: '#ab8bfa',
  cyan: '#06B6D4',
  white: '#E2E8F0',
  brightBlack: '#475569',
  brightRed: '#F87171',
  brightGreen: '#4ADE80',
  brightYellow: '#FDE047',
  brightBlue: '#60A5FA',
  brightMagenta: '#7f50f2',
  brightCyan: '#22D3EE',
  brightWhite: '#FFFFFF',
  selection: 'rgba(147, 51, 234, 0.45)'
};
const terminalProps = {
  disableStdin: true,
  cursorStyle: 'underline',
  allowTransparency: true,
  fontSize: 12,
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  theme: theme,
  convertEol: true,
  scrollback: 5000
};
/* harmony default export */ const Console = (() => {
  const TERMINAL_PRELUDE = '\u001b[1m\u001b[35mcontainer@pterodactyl~ \u001b[0m';
  const ref = (0,react.useRef)(null);
  const terminal = (0,react.useMemo)(() => new xterm.Terminal(_objectSpread({}, terminalProps)), []);
  const fitAddon = (0,react.useMemo)(() => new xterm_addon_fit.FitAddon(), []);
  const searchAddon = (0,react.useMemo)(() => new xterm_addon_search.SearchAddon(), []);
  const searchBar = (0,react.useMemo)(() => new xterm_addon_search_bar_esm/* SearchBarAddon */.E({
    searchAddon
  }), [searchAddon]);
  const webLinksAddon = (0,react.useMemo)(() => new xterm_addon_web_links.WebLinksAddon(), []);
  const unicode11Addon = (0,react.useMemo)(() => new xterm_addon_unicode11.Unicode11Addon(), []);
  const scrollDownHelperAddon = (0,react.useMemo)(() => new ScrollDownHelperAddon(), []);
  const {
    connected,
    instance
  } = state_server/* ServerContext */.P.useStoreState(state => state.socket);
  const serverId = state_server/* ServerContext */.P.useStoreState(state => state.server.data.id);
  const serverName = state_server/* ServerContext */.P.useStoreState(state => state.server.data.name);
  const isTransferring = state_server/* ServerContext */.P.useStoreState(state => state.server.data.isTransferring);
  const autoScrollRef = (0,react.useRef)(true);
  const zIndex = `
    .xterm-search-bar__addon {
        z-index: 10;
    }`;
  const handleConsoleOutput = function (line) {
    let prelude = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    const viewport = terminal.buffer.active.viewportY;
    terminal.writeln((prelude ? TERMINAL_PRELUDE : '') + line.replace(/(?:\r\n|\r|\n)$/im, '') + '\u001b[0m');
    if (autoScrollRef.current) {
      terminal.scrollToBottom();
    } else {
      terminal.scrollToLine(viewport);
    }
  };
  const handleTransferStatus = status => {
    switch (status) {
      case 'failure':
        terminal.writeln(TERMINAL_PRELUDE + 'Transfer has failed.\u001b[0m');
        return;
    }
  };
  const handleDaemonErrorOutput = line => terminal.writeln(TERMINAL_PRELUDE + '\u001b[1m\u001b[41m' + line.replace(/(?:\r\n|\r|\n)$/im, '') + '\u001b[0m');
  const handlePowerChangeEvent = state => terminal.writeln(TERMINAL_PRELUDE + 'Server marked as ' + state + '...\u001b[0m');

  // Mount terminal
  (0,react.useEffect)(() => {
    if (connected && ref.current && !terminal.element) {
      terminal.loadAddon(fitAddon);
      terminal.loadAddon(searchAddon);
      terminal.loadAddon(searchBar);
      terminal.loadAddon(webLinksAddon);
      terminal.loadAddon(unicode11Addon);
      terminal.loadAddon(scrollDownHelperAddon);
      terminal.open(ref.current);
      terminal.unicode.activeVersion = '11';

      // Safe initial fit with small delay for font & container calculation
      setTimeout(() => {
        try {
          fitAddon.fit();
        } catch (e) {
          // ignore
        }
      }, 60);
      searchBar.addNewStyle(zIndex);
      terminal.attachCustomKeyEventHandler(e => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
          document.execCommand('copy');
          return false;
        } else if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
          e.preventDefault();
          searchBar.show();
          return false;
        } else if (e.key === 'Escape') {
          searchBar.hidden();
        }
        return true;
      });
    }
  }, [terminal, connected]);

  // ResizeObserver for dynamic, reliable auto-fitting
  (0,react.useEffect)(() => {
    if (!ref.current) return;
    const observer = new ResizeObserver((0,debounce.debounce)(() => {
      if (terminal.element) {
        try {
          fitAddon.fit();
        } catch (e) {
          // ignore
        }
      }
    }, 80));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [terminal, fitAddon]);
  (0,react.useEffect)(() => () => terminal.dispose(), [terminal]);

  // Handle Clear Event
  (0,react.useEffect)(() => {
    const onClear = () => {
      terminal.clear();
    };
    window.addEventListener('clear-terminal', onClear);
    return () => window.removeEventListener('clear-terminal', onClear);
  }, [terminal]);

  // Handle Download Logs Event
  (0,react.useEffect)(() => {
    const onDownload = () => {
      try {
        const buffer = terminal.buffer.active;
        let text = '';
        for (let i = 0; i < buffer.length; i++) {
          const line = buffer.getLine(i);
          if (line) {
            text += line.translateToString(true) + '\n';
          }
        }
        const blob = new Blob([text], {
          type: 'text/plain;charset=utf-8'
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${serverName || 'server'}-console-${new Date().toISOString().slice(0, 10)}.log`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } catch (e) {
        console.error('Failed to download logs', e);
      }
    };
    window.addEventListener('download-terminal-logs', onDownload);
    return () => window.removeEventListener('download-terminal-logs', onDownload);
  }, [terminal, serverName]);

  // Handle Auto-Scroll Toggle Event
  (0,react.useEffect)(() => {
    const onToggleScroll = e => {
      if (e.detail !== undefined) {
        autoScrollRef.current = !!e.detail;
      } else {
        autoScrollRef.current = !autoScrollRef.current;
      }
      if (autoScrollRef.current) {
        terminal.scrollToBottom();
      }
    };
    window.addEventListener('toggle-autoscroll', onToggleScroll);
    return () => window.removeEventListener('toggle-autoscroll', onToggleScroll);
  }, [terminal]);

  // Socket listeners
  (0,react.useEffect)(() => {
    const listeners = {
      [events/* SocketEvent */.y.STATUS]: handlePowerChangeEvent,
      [events/* SocketEvent */.y.CONSOLE_OUTPUT]: handleConsoleOutput,
      [events/* SocketEvent */.y.INSTALL_OUTPUT]: handleConsoleOutput,
      [events/* SocketEvent */.y.TRANSFER_LOGS]: handleConsoleOutput,
      [events/* SocketEvent */.y.TRANSFER_STATUS]: handleTransferStatus,
      [events/* SocketEvent */.y.DAEMON_MESSAGE]: line => handleConsoleOutput(line, true),
      [events/* SocketEvent */.y.DAEMON_ERROR]: handleDaemonErrorOutput
    };
    if (connected && instance) {
      if (!isTransferring) {
        terminal.clear();
      }
      Object.keys(listeners).forEach(key => {
        instance.addListener(key, listeners[key]);
      });
      instance.send(events/* SocketRequest */.T.SEND_LOGS);
    }
    return () => {
      if (instance) {
        Object.keys(listeners).forEach(key => {
          instance.removeListener(key, listeners[key]);
        });
      }
    };
  }, [connected, instance]);
  return /*#__PURE__*/react.createElement("div", {
    className: classnames_default()(console_style_module.terminal, 'relative w-full h-full')
  }, /*#__PURE__*/react.createElement(SpinnerOverlay/* default */.A, {
    visible: !connected,
    size: 'large'
  }), /*#__PURE__*/react.createElement("div", {
    className: classnames_default()(console_style_module.container, 'w-full h-full')
  }, /*#__PURE__*/react.createElement("div", {
    id: console_style_module.terminal,
    ref: ref,
    className: 'w-full h-full'
  })));
});
// EXTERNAL MODULE: ./resources/scripts/components/elements/dialog/index.ts + 7 modules
var dialog = __webpack_require__(7995);
;// ./resources/scripts/components/server/features/index.ts


/**
 * Custom features should be registered here as lazy components so that they do
 * not impact the generated JS bundle size. They will be automatically loaded in
 * whenever they are actually loaded for the client (which may be never, depending
 * on the feature and the egg).
 */
const features = {
  eula: /*#__PURE__*/(0,react.lazy)(() => __webpack_require__.e(/* import() */ 118).then(__webpack_require__.bind(__webpack_require__, 118))),
  java_version: /*#__PURE__*/(0,react.lazy)(() => __webpack_require__.e(/* import() */ 987).then(__webpack_require__.bind(__webpack_require__, 6987))),
  gsl_token: /*#__PURE__*/(0,react.lazy)(() => __webpack_require__.e(/* import() */ 568).then(__webpack_require__.bind(__webpack_require__, 5568))),
  pid_limit: /*#__PURE__*/(0,react.lazy)(() => __webpack_require__.e(/* import() */ 925).then(__webpack_require__.bind(__webpack_require__, 5925))),
  steam_disk_space: /*#__PURE__*/(0,react.lazy)(() => __webpack_require__.e(/* import() */ 931).then(__webpack_require__.bind(__webpack_require__, 931))),
  hytale_oauth: /*#__PURE__*/(0,react.lazy)(() => __webpack_require__.e(/* import() */ 451).then(__webpack_require__.bind(__webpack_require__, 451)))
};
/* harmony default export */ const server_features = (features);
;// ./resources/scripts/lib/objects.ts
/**
 * Determines if the value provided to the function is an object type that
 * is not null.
 */
function isObject(val) {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

/**
 * Determines if an object is truly empty by looking at the keys present
 * and the prototype value.
 */
// eslint-disable-next-line @typescript-eslint/ban-types
function isEmptyObject(val) {
  return Object.keys(val).length === 0 && Object.getPrototypeOf(val) === Object.prototype;
}

/**
 * A helper function for use in TypeScript that returns all of the keys
 * for an object, but in a typed manner to make working with them a little
 * easier.
 */
// eslint-disable-next-line @typescript-eslint/ban-types
function getObjectKeys(o) {
  return Object.keys(o);
}

;// ./resources/scripts/components/server/features/Features.tsx



/* harmony default export */ const Features = (_ref => {
  let {
    enabled
  } = _ref;
  const mapped = (0,react.useMemo)(() => {
    return getObjectKeys(server_features).filter(key => enabled.map(v => v.toLowerCase()).includes(key.toLowerCase())).reduce((arr, key) => [...arr, [key, server_features[key]]], []);
  }, [enabled]);
  return /*#__PURE__*/react.createElement(react.Suspense, {
    fallback: null
  }, mapped.map(_ref2 => {
    let [key, Component] = _ref2;
    return /*#__PURE__*/react.createElement(Component, {
      key: key
    });
  }));
});
// EXTERNAL MODULE: ./resources/scripts/api/http.ts
var http = __webpack_require__(4134);
// EXTERNAL MODULE: ./resources/scripts/components/runtime/profile.ts
var runtime_profile = __webpack_require__(8958);
// EXTERNAL MODULE: ./resources/scripts/components/runtime/RuntimeIcon.tsx
var RuntimeIcon = __webpack_require__(4746);
// EXTERNAL MODULE: ./node_modules/swr/esm/index.js + 9 modules
var esm = __webpack_require__(6642);
// EXTERNAL MODULE: ./resources/scripts/api/server/getServerResourceUsage.ts
var getServerResourceUsage = __webpack_require__(290);
;// ./resources/scripts/components/runtime/useMinecraftStatus.ts


/* harmony default export */ const useMinecraftStatus = ((id, minecraft) => {
  const {
    data
  } = (0,esm/* default */.Ay)(minecraft ? ['minecraft-status', id] : null, () => (0,getServerResourceUsage/* default */.A)(id), {
    refreshInterval: 5000,
    revalidateOnFocus: false
  });
  return (data === null || data === void 0 ? void 0 : data.minecraft) || null;
});
;// ./resources/scripts/components/server/console/ServerConsoleContainer.tsx



















const ServerConsoleContainer = () => {
  var _installation$running;
  const server = state_server/* ServerContext */.P.useStoreState(s => s.server.data);
  const status = state_server/* ServerContext */.P.useStoreState(s => s.status.value);
  const {
    connected,
    instance
  } = state_server/* ServerContext */.P.useStoreState(s => s.socket);
  const setStatus = state_server/* ServerContext */.P.useStoreActions(s => s.status.setServerStatus);
  const [stats, setStats] = (0,react.useState)(null);
  const [command, setCommand] = (0,react.useState)('');
  const [autoScroll, setAutoScroll] = (0,react.useState)(true);
  const [copied, setCopied] = (0,react.useState)(false);
  const [killOpen, setKillOpen] = (0,react.useState)(false);
  const [pending, setPending] = (0,react.useState)(false);
  const [error, setError] = (0,react.useState)('');
  const installation = (0,useInstalledSoftware/* default */.A)(server.id, (0,runtime_profile/* runtimeProfile */.k)(server).minecraft);
  const profile = (0,runtime_profile/* runtimeProfile */.k)(server);
  const banner = server.bannerUrl || (profile.minecraft ? '/assets/eggs/minecraft_banner_new.png' : null);
  const minecraft = useMinecraftStatus(server.id, profile.minecraft);
  const allocation = server.allocations.find(a => a.isDefault) || server.allocations[0];
  const address = allocation ? `${allocation.alias || (0,formatters.ip)(allocation.ip)}:${allocation.port}` : 'No allocation';
  const running = status === 'running';
  const stopping = status === 'stopping';
  const canCommand = connected && (running || status === 'starting');
  const label = !connected ? 'Connecting' : status ? status.charAt(0).toUpperCase() + status.slice(1) : 'Loading';
  (0,useWebsocketEvent/* default */.A)(events/* SocketEvent */.y.STATS, data => {
    try {
      var _p$network, _p$network2;
      const p = JSON.parse(data);
      setStats({
        memory: p.memory_bytes || 0,
        cpu: p.cpu_absolute || 0,
        disk: p.disk_bytes || 0,
        uptime: p.uptime || 0,
        rx: ((_p$network = p.network) === null || _p$network === void 0 ? void 0 : _p$network.rx_bytes) || 0,
        tx: ((_p$network2 = p.network) === null || _p$network2 === void 0 ? void 0 : _p$network2.tx_bytes) || 0
      });
      if (['running', 'offline', 'starting', 'stopping'].includes(p.state)) setStatus(p.state);
    } catch (e) {
      console.error(e);
    }
  });
  (0,react.useEffect)(() => {
    if (connected && instance) instance.send(events/* SocketRequest */.T.SEND_STATS);
  }, [connected, instance]);
  (0,react.useEffect)(() => {
    if (!connected) setStats(null);
  }, [connected]);
  const power = signal => {
    if (!connected || pending) return;
    if (signal === 'kill') {
      setKillOpen(true);
      return;
    }
    sendPower(signal);
  };
  const sendPower = signal => {
    setPending(true);
    setError('');
    http/* default */.Ay.post(`/api/client/servers/${server.id}/power`, {
      signal
    }).catch(e => setError((0,http/* httpErrorToHuman */.Tn)(e))).finally(() => setPending(false));
  };
  const sendCommand = e => {
    e.preventDefault();
    if (!command.trim() || !instance || !canCommand) return;
    instance.send('send command', command);
    setCommand('');
  };
  const copyAddress = () => {
    if (allocation && copy_to_clipboard_default()(address)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  const limit = v => v ? (0,formatters/* bytesToString */.A)((0,formatters/* mbToBytes */.h)(v)) : 'Unlimited';
  const percent = (v, max) => max > 0 ? Math.min(100, Math.max(0, v / max * 100)) : 0;
  const resource = (title, icon, value, max, fill) => /*#__PURE__*/react.createElement("div", {
    className: 'bh-resource'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'bh-resource-label'
  }, /*#__PURE__*/react.createElement("span", null, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: icon
  }), title), /*#__PURE__*/react.createElement("span", null, max)), /*#__PURE__*/react.createElement("strong", null, value), /*#__PURE__*/react.createElement("div", {
    className: 'bh-meter'
  }, /*#__PURE__*/react.createElement("i", {
    style: {
      width: `${fill}%`
    }
  })));
  return /*#__PURE__*/react.createElement("div", {
    className: 'bh-server-page'
  }, /*#__PURE__*/react.createElement(dialog/* Dialog */.lG.Confirm, {
    open: killOpen,
    onClose: () => setKillOpen(false),
    title: 'Force stop server?',
    confirm: 'Force stop',
    onConfirmed: () => {
      setKillOpen(false);
      sendPower('kill');
    }
  }, "This immediately stops the process. Unsaved data may be lost."), /*#__PURE__*/react.createElement("section", {
    className: 'bh-server-heading'
  }, banner && /*#__PURE__*/react.createElement("img", {
    className: 'bh-heading-art',
    src: banner,
    alt: ''
  }), /*#__PURE__*/react.createElement("div", {
    className: 'bh-server-identity'
  }, /*#__PURE__*/react.createElement(RuntimeIcon/* default */.A, {
    kind: profile.kind,
    src: server.iconUrl,
    size: 48
  }), /*#__PURE__*/react.createElement("div", null, /*#__PURE__*/react.createElement("div", {
    className: 'bh-eyebrow'
  }, server.nestName || 'Server management'), /*#__PURE__*/react.createElement("h1", null, server.name), /*#__PURE__*/react.createElement("div", {
    className: 'bh-runtime-line'
  }, /*#__PURE__*/react.createElement("span", {
    title: server.installedSoftware ? `Installed jar: ${server.installedSoftware.path}` : undefined
  }, profile.minecraft ? server.installedSoftware ? profile.label : 'Minecraft' : profile.label), profile.minecraft && /*#__PURE__*/react.createElement("span", null, (minecraft === null || minecraft === void 0 ? void 0 : minecraft.available) && minecraft.version ? `Live: ${minecraft.version}` : (installation === null || installation === void 0 ? void 0 : (_installation$running = installation.running) === null || _installation$running === void 0 ? void 0 : _installation$running.available) && installation.running.version ? `Live: ${installation.running.version}` : profile.runtimeLabel), allocation && /*#__PURE__*/react.createElement("button", {
    type: 'button',
    className: 'bh-ip-badge',
    onClick: copyAddress
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faGlobe */.Bwz
  }), /*#__PURE__*/react.createElement("span", {
    className: 'bh-ip-value'
  }, address), /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: copied ? free_solid_svg_icons_index_es/* faCheck */.e68 : free_solid_svg_icons_index_es/* faCopy */.jPR,
    className: 'bh-ip-copy'
  }))))), /*#__PURE__*/react.createElement("div", {
    className: 'bh-heading-controls'
  }, /*#__PURE__*/react.createElement("span", {
    className: `bh-status bh-status-${connected ? status : 'connecting'}`
  }, /*#__PURE__*/react.createElement("i", null), label), /*#__PURE__*/react.createElement("div", {
    className: 'bh-power'
  }, /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'control.start'
  }, /*#__PURE__*/react.createElement("button", {
    className: 'bh-button bh-primary',
    disabled: !connected || status !== 'offline' || pending,
    onClick: () => power('start')
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faPlay */.ijD
  }), "Start")), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'control.restart'
  }, /*#__PURE__*/react.createElement("button", {
    className: 'bh-button',
    disabled: !connected || !status || status === 'offline' || stopping || pending,
    onClick: () => power('restart')
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faSyncAlt */.OtC
  }), "Restart")), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'control.stop'
  }, /*#__PURE__*/react.createElement("button", {
    className: 'bh-button bh-danger',
    disabled: !connected || !status || status === 'offline' || pending,
    onClick: () => power(stopping ? 'kill' : 'stop')
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faSquare */.Nfw
  }), stopping ? 'Force stop' : 'Stop'))))), error && /*#__PURE__*/react.createElement("div", {
    className: 'bh-error',
    role: 'alert'
  }, error), /*#__PURE__*/react.createElement("div", {
    className: 'bh-console-layout'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'bh-console-column'
  }, /*#__PURE__*/react.createElement("section", {
    className: 'bh-panel bh-console-panel'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'bh-panel-heading'
  }, /*#__PURE__*/react.createElement("h2", null, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faTerminal */.MNM
  }), "Console"), /*#__PURE__*/react.createElement("div", {
    className: 'bh-console-tools'
  }, /*#__PURE__*/react.createElement("label", {
    className: 'bh-auto-scroll'
  }, /*#__PURE__*/react.createElement("input", {
    type: 'checkbox',
    checked: autoScroll,
    onChange: e => {
      setAutoScroll(e.target.checked);
      window.dispatchEvent(new CustomEvent('toggle-autoscroll', {
        detail: e.target.checked
      }));
    }
  }), "Auto scroll"), /*#__PURE__*/react.createElement("button", {
    className: 'bh-icon-button',
    title: 'Clear console',
    "aria-label": 'Clear console',
    onClick: () => window.dispatchEvent(new CustomEvent('clear-terminal'))
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faTrashAlt */.BeE
  })), /*#__PURE__*/react.createElement("button", {
    className: 'bh-icon-button',
    title: 'Download logs',
    "aria-label": 'Download logs',
    onClick: () => window.dispatchEvent(new CustomEvent('download-terminal-logs'))
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faDownload */.cbP
  })))), /*#__PURE__*/react.createElement("div", {
    className: 'bh-terminal'
  }, /*#__PURE__*/react.createElement(Console, null)), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'control.console'
  }, /*#__PURE__*/react.createElement("form", {
    className: 'bh-command',
    onSubmit: sendCommand
  }, /*#__PURE__*/react.createElement("span", null, "\u203A"), /*#__PURE__*/react.createElement("input", {
    "aria-label": 'Server command',
    value: command,
    onChange: e => setCommand(e.target.value),
    disabled: !canCommand,
    placeholder: canCommand ? 'Enter a command…' : 'Start the server to send commands',
    autoComplete: 'off'
  }), /*#__PURE__*/react.createElement("button", {
    className: 'bh-button',
    disabled: !canCommand || !command.trim(),
    type: 'submit'
  }, "Send ", /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faArrowUp */.INu
  }))))), /*#__PURE__*/react.createElement("div", {
    className: `bh-summary-grid ${profile.minecraft ? 'bh-summary-minecraft' : ''}`
  }, profile.minecraft && /*#__PURE__*/react.createElement("div", {
    className: 'bh-panel bh-summary'
  }, /*#__PURE__*/react.createElement("span", null, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faUsers */.gdJ
  }), "Players"), /*#__PURE__*/react.createElement("strong", null, (minecraft === null || minecraft === void 0 ? void 0 : minecraft.available) ? `${minecraft.online} / ${minecraft.max}` : '—'), /*#__PURE__*/react.createElement("small", null, (minecraft === null || minecraft === void 0 ? void 0 : minecraft.available) ? 'Reported by server' : 'Status query unavailable')), /*#__PURE__*/react.createElement("div", {
    className: 'bh-panel bh-summary'
  }, /*#__PURE__*/react.createElement("span", null, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faArrowDown */.B0C
  }), "Network received"), /*#__PURE__*/react.createElement("strong", null, stats ? (0,formatters/* bytesToString */.A)(stats.rx) : '—'), /*#__PURE__*/react.createElement("small", null, "Total this session")), /*#__PURE__*/react.createElement("div", {
    className: 'bh-panel bh-summary'
  }, /*#__PURE__*/react.createElement("span", null, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faArrowUp */.INu
  }), "Network sent"), /*#__PURE__*/react.createElement("strong", null, stats ? (0,formatters/* bytesToString */.A)(stats.tx) : '—'), /*#__PURE__*/react.createElement("small", null, "Total this session")))), /*#__PURE__*/react.createElement("aside", {
    className: 'bh-details-column'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'bh-companion',
    "aria-hidden": 'true'
  }, /*#__PURE__*/react.createElement("span", {
    className: 'bh-companion-star'
  }, "\u2726"), /*#__PURE__*/react.createElement("img", {
    src: '/assets/egg-art-20261027/console-companion.png',
    alt: '',
    draggable: false
  }), /*#__PURE__*/react.createElement("span", {
    className: 'bh-companion-star bh-companion-star-small'
  }, "\u2727")), /*#__PURE__*/react.createElement("section", {
    className: 'bh-panel'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'bh-panel-heading'
  }, /*#__PURE__*/react.createElement("h2", null, "Resources"), /*#__PURE__*/react.createElement("span", {
    className: 'bh-caption'
  }, connected ? 'Live' : 'Waiting')), resource('CPU', free_solid_svg_icons_index_es/* faMicrochip */.YSV, stats ? `${stats.cpu.toFixed(1)}%` : '—', server.limits.cpu ? `${server.limits.cpu}%` : 'Unlimited', percent((stats === null || stats === void 0 ? void 0 : stats.cpu) || 0, server.limits.cpu)), resource('Memory', free_solid_svg_icons_index_es/* faMemory */.HqV, stats ? (0,formatters/* bytesToString */.A)(stats.memory) : '—', limit(server.limits.memory), percent((stats === null || stats === void 0 ? void 0 : stats.memory) || 0, (0,formatters/* mbToBytes */.h)(server.limits.memory))), resource('Storage', free_solid_svg_icons_index_es/* faHdd */.MBK, stats ? (0,formatters/* bytesToString */.A)(stats.disk) : '—', limit(server.limits.disk), percent((stats === null || stats === void 0 ? void 0 : stats.disk) || 0, (0,formatters/* mbToBytes */.h)(server.limits.disk)))), /*#__PURE__*/react.createElement("section", {
    className: 'bh-panel bh-connection'
  }, /*#__PURE__*/react.createElement("h2", null, "Connection"), /*#__PURE__*/react.createElement("span", {
    className: 'bh-caption'
  }, "Server address"), /*#__PURE__*/react.createElement("button", {
    className: 'bh-address',
    onClick: copyAddress,
    title: 'Copy server address'
  }, /*#__PURE__*/react.createElement("code", null, address), /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: copied ? free_solid_svg_icons_index_es/* faCheck */.e68 : free_solid_svg_icons_index_es/* faCopy */.jPR
  })), /*#__PURE__*/react.createElement("div", {
    className: 'bh-info-row'
  }, /*#__PURE__*/react.createElement("span", null, "Uptime"), /*#__PURE__*/react.createElement("strong", null, stats ? /*#__PURE__*/react.createElement(UptimeDuration, {
    uptime: stats.uptime / 1000
  }) : '—')), /*#__PURE__*/react.createElement("div", {
    className: 'bh-info-row'
  }, /*#__PURE__*/react.createElement("span", null, "Node"), /*#__PURE__*/react.createElement("strong", null, server.node)), /*#__PURE__*/react.createElement("div", {
    className: 'bh-info-row'
  }, /*#__PURE__*/react.createElement("span", null, "Runtime"), /*#__PURE__*/react.createElement("strong", null, profile.runtimeLabel)), /*#__PURE__*/react.createElement("div", {
    className: 'bh-info-row'
  }, /*#__PURE__*/react.createElement("span", null, "Egg"), /*#__PURE__*/react.createElement("strong", null, profile.egg))))), /*#__PURE__*/react.createElement(Features, {
    enabled: server.eggFeatures
  }));
};
/* harmony default export */ const console_ServerConsoleContainer = (/*#__PURE__*/(0,react.memo)(ServerConsoleContainer, (react_fast_compare_default())));
// EXTERNAL MODULE: ./node_modules/styled-components/dist/styled-components.browser.esm.js + 4 modules
var styled_components_browser_esm = __webpack_require__(4859);
;// ./resources/scripts/api/server/databases/getServerDatabases.ts

const rawDataToServerDatabase = data => {
  var _data$relationships$p, _data$relationships$p2;
  return {
    id: data.id,
    name: data.name,
    username: data.username,
    connectionString: `${data.host.address}:${data.host.port}`,
    allowConnectionsFrom: data.connections_from,
    password: (_data$relationships$p = data.relationships.password) === null || _data$relationships$p === void 0 ? void 0 : (_data$relationships$p2 = _data$relationships$p.attributes) === null || _data$relationships$p2 === void 0 ? void 0 : _data$relationships$p2.password
  };
};
/* harmony default export */ const getServerDatabases = (function (uuid) {
  let includePassword = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
  return new Promise((resolve, reject) => {
    http/* default */.Ay.get(`/api/client/servers/${uuid}/databases`, {
      params: includePassword ? {
        include: 'password'
      } : undefined
    }).then(response => resolve((response.data.data || []).map(item => rawDataToServerDatabase(item.attributes)))).catch(reject);
  });
});
// EXTERNAL MODULE: ./resources/scripts/components/FlashMessageRender.tsx
var FlashMessageRender = __webpack_require__(713);
// EXTERNAL MODULE: ./resources/scripts/components/elements/Modal.tsx
var Modal = __webpack_require__(6015);
// EXTERNAL MODULE: ./node_modules/formik/dist/formik.esm.js + 6 modules
var formik_esm = __webpack_require__(4768);
// EXTERNAL MODULE: ./resources/scripts/components/elements/Field.tsx
var Field = __webpack_require__(8332);
// EXTERNAL MODULE: ./node_modules/yup/es/index.js + 95 modules
var es = __webpack_require__(3617);
;// ./resources/scripts/api/server/databases/deleteServerDatabase.ts

/* harmony default export */ const deleteServerDatabase = ((uuid, database) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.delete(`/api/client/servers/${uuid}/databases/${database}`).then(() => resolve()).catch(reject);
  });
});
;// ./resources/scripts/api/server/databases/rotateDatabasePassword.ts


/* harmony default export */ const rotateDatabasePassword = ((uuid, database) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.post(`/api/client/servers/${uuid}/databases/${database}/rotate-password`).then(response => resolve(rawDataToServerDatabase(response.data.attributes))).catch(reject);
  });
});
// EXTERNAL MODULE: ./node_modules/easy-peasy/dist/easy-peasy.js
var easy_peasy = __webpack_require__(5298);
// EXTERNAL MODULE: ./resources/scripts/components/elements/Button.tsx
var Button = __webpack_require__(6454);
;// ./resources/scripts/components/server/databases/RotatePasswordButton.tsx







/* harmony default export */ const RotatePasswordButton = (_ref => {
  let {
    databaseId,
    onUpdate
  } = _ref;
  const [loading, setLoading] = (0,react.useState)(false);
  const {
    addFlash,
    clearFlashes
  } = (0,easy_peasy/* useStoreActions */.E9)(actions => actions.flashes);
  const server = state_server/* ServerContext */.P.useStoreState(state => state.server.data);
  if (!databaseId) {
    return null;
  }
  const rotate = () => {
    setLoading(true);
    clearFlashes();
    rotateDatabasePassword(server.uuid, databaseId).then(database => onUpdate(database)).catch(error => {
      console.error(error);
      addFlash({
        type: 'error',
        title: 'Error',
        message: (0,http/* httpErrorToHuman */.Tn)(error),
        key: 'database-connection-modal'
      });
    }).then(() => setLoading(false));
  };
  return /*#__PURE__*/react.createElement(_StyledButton, {
    isSecondary: true,
    color: 'primary',
    onClick: rotate,
    isLoading: loading
  }, "Rotate Password");
});
var _StyledButton = (0,styled_components_browser_esm/* default */.Ay)(Button/* default */.Ay).withConfig({
  displayName: "RotatePasswordButton___StyledButton",
  componentId: "sc-1vulp4w-0"
})({
  "marginRight": "0.5rem"
});
// EXTERNAL MODULE: ./resources/scripts/plugins/useFlash.ts
var useFlash = __webpack_require__(5161);
// EXTERNAL MODULE: ./resources/scripts/components/elements/Label.tsx
var Label = __webpack_require__(4950);
// EXTERNAL MODULE: ./resources/scripts/components/elements/Input.tsx
var Input = __webpack_require__(5960);
;// ./resources/scripts/components/elements/GreyRowBox.tsx

/* harmony default export */ const GreyRowBox = (styled_components_browser_esm/* default */.Ay.div.withConfig({
  displayName: "GreyRowBox",
  componentId: "sc-1xo9c6v-0"
})(["", ";", ";& .icon{", ";}"], {
  "display": "flex",
  "borderRadius": "0.25rem",
  "textDecoration": "none",
  "--tw-text-opacity": "1",
  "color": "rgba(201, 195, 217, var(--tw-text-opacity))",
  "alignItems": "center",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(36, 36, 39, var(--tw-bg-opacity))",
  "padding": "1rem",
  "borderWidth": "1px",
  "borderColor": "rgba(0, 0, 0, 0)",
  "transitionProperty": "background-color, border-color, color, fill, stroke",
  "transitionTimingFunction": "cubic-bezier(0.4, 0, 0.2, 1)",
  "transitionDuration": "150ms",
  "overflow": "hidden"
}, props => props.$hoverable !== false && {
  ":hover": {
    "--tw-border-opacity": "1",
    "borderColor": "rgba(68, 58, 92, var(--tw-border-opacity))"
  }
}, {
  "borderRadius": "9999px",
  "width": "4rem",
  "display": "flex",
  "alignItems": "center",
  "justifyContent": "center",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(68, 58, 92, var(--tw-bg-opacity))",
  "padding": "0.75rem"
}));
// EXTERNAL MODULE: ./resources/scripts/components/elements/Fade.tsx
var Fade = __webpack_require__(1164);
// EXTERNAL MODULE: ./node_modules/react-dom/index.js
var react_dom = __webpack_require__(2483);
;// ./resources/scripts/components/elements/Portal.tsx


/* harmony default export */ const Portal = (_ref => {
  let {
    children
  } = _ref;
  const element = (0,react.useRef)(document.getElementById('modal-portal'));
  return /*#__PURE__*/(0,react_dom.createPortal)(children, element.current);
});
;// ./resources/scripts/components/elements/CopyOnClick.tsx





const CopyOnClick = _ref => {
  let {
    text,
    showInNotification = true,
    children
  } = _ref;
  const [copied, setCopied] = (0,react.useState)(false);
  (0,react.useEffect)(() => {
    if (!copied) return;
    const timeout = setTimeout(() => {
      setCopied(false);
    }, 2500);
    return () => {
      clearTimeout(timeout);
    };
  }, [copied]);
  if (! /*#__PURE__*/react.isValidElement(children)) {
    throw new Error('Component passed to <CopyOnClick/> must be a valid React element.');
  }
  const child = !text ? react.Children.only(children) : /*#__PURE__*/react.cloneElement(react.Children.only(children), {
    // @ts-expect-error todo: check on this
    className: classnames_default()(children.props.className || '', 'cursor-pointer'),
    onClick: e => {
      copy_to_clipboard_default()(String(text));
      setCopied(true);
      if (typeof children.props.onClick === 'function') {
        children.props.onClick(e);
      }
    }
  });
  return /*#__PURE__*/react.createElement(react.Fragment, null, copied && /*#__PURE__*/react.createElement(Portal, null, /*#__PURE__*/react.createElement(Fade/* default */.A, {
    in: true,
    appear: true,
    timeout: 250,
    key: copied ? 'visible' : 'invisible'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'fixed z-50 bottom-0 right-0 m-4'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'rounded-md py-3 px-4 text-gray-200 bg-neutral-600/95 shadow'
  }, /*#__PURE__*/react.createElement("p", null, showInNotification ? `Copied "${String(text)}" to clipboard.` : 'Copied text to clipboard.'))))), child);
};
/* harmony default export */ const elements_CopyOnClick = (CopyOnClick);
;// ./resources/scripts/components/server/databases/DatabaseRow.tsx















































/* harmony default export */ const DatabaseRow = (_ref => {
  let {
    database,
    className
  } = _ref;
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const {
    addError,
    clearFlashes
  } = (0,useFlash/* default */.A)();
  const [visible, setVisible] = (0,react.useState)(false);
  const [connectionVisible, setConnectionVisible] = (0,react.useState)(false);
  const appendDatabase = state_server/* ServerContext */.P.useStoreActions(actions => actions.databases.appendDatabase);
  const removeDatabase = state_server/* ServerContext */.P.useStoreActions(actions => actions.databases.removeDatabase);
  const jdbcConnectionString = `jdbc:mysql://${database.username}${database.password ? `:${encodeURIComponent(database.password)}` : ''}@${database.connectionString}/${database.name}`;
  const schema = (0,es/* object */.Ik)().shape({
    confirm: (0,es/* string */.Yj)().required('The database name must be provided.').oneOf([database.name.split('_', 2)[1], database.name], 'The database name must be provided.')
  });
  const submit = (values, _ref2) => {
    let {
      setSubmitting
    } = _ref2;
    clearFlashes();
    deleteServerDatabase(uuid, database.id).then(() => {
      setVisible(false);
      setTimeout(() => removeDatabase(database.id), 150);
    }).catch(error => {
      console.error(error);
      setSubmitting(false);
      addError({
        key: 'database:delete',
        message: (0,http/* httpErrorToHuman */.Tn)(error)
      });
    });
  };
  return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(formik_esm/* Formik */.l1, {
    onSubmit: submit,
    initialValues: {
      confirm: ''
    },
    validationSchema: schema,
    isInitialValid: false
  }, _ref3 => {
    let {
      isSubmitting,
      isValid,
      resetForm
    } = _ref3;
    return /*#__PURE__*/react.createElement(Modal/* default */.A, {
      visible: visible,
      dismissable: !isSubmitting,
      showSpinnerOverlay: isSubmitting,
      onDismissed: () => {
        setVisible(false);
        resetForm();
      }
    }, /*#__PURE__*/react.createElement(_StyledFlashMessageRender, {
      byKey: 'database:delete'
    }), /*#__PURE__*/react.createElement(_StyledH, null, "Confirm database deletion"), /*#__PURE__*/react.createElement(_StyledP, null, "Deleting a database is a permanent action, it cannot be undone. This will permanently delete the ", /*#__PURE__*/react.createElement("strong", null, database.name), " database and remove all associated data."), /*#__PURE__*/react.createElement(_StyledForm, null, /*#__PURE__*/react.createElement(Field/* default */.A, {
      type: 'text',
      id: 'confirm_name',
      name: 'confirm',
      label: 'Confirm Database Name',
      description: 'Enter the database name to confirm deletion.'
    }), /*#__PURE__*/react.createElement(_StyledDiv, null, /*#__PURE__*/react.createElement(DatabaseRow_StyledButton, {
      type: 'button',
      isSecondary: true,
      onClick: () => setVisible(false)
    }, "Cancel"), /*#__PURE__*/react.createElement(Button/* default */.Ay, {
      type: 'submit',
      color: 'red',
      disabled: !isValid
    }, "Delete Database"))));
  }), /*#__PURE__*/react.createElement(Modal/* default */.A, {
    visible: connectionVisible,
    onDismissed: () => setConnectionVisible(false)
  }, /*#__PURE__*/react.createElement(_StyledFlashMessageRender2, {
    byKey: 'database-connection-modal'
  }), /*#__PURE__*/react.createElement(_StyledH2, null, "Database connection details"), /*#__PURE__*/react.createElement("div", null, /*#__PURE__*/react.createElement(Label/* default */.A, null, "Endpoint"), /*#__PURE__*/react.createElement(elements_CopyOnClick, {
    text: database.connectionString
  }, /*#__PURE__*/react.createElement(Input/* default */.A, {
    type: 'text',
    readOnly: true,
    value: database.connectionString
  }))), /*#__PURE__*/react.createElement(_StyledDiv2, null, /*#__PURE__*/react.createElement(Label/* default */.A, null, "Connections from"), /*#__PURE__*/react.createElement(Input/* default */.A, {
    type: 'text',
    readOnly: true,
    value: database.allowConnectionsFrom
  })), /*#__PURE__*/react.createElement(_StyledDiv3, null, /*#__PURE__*/react.createElement(Label/* default */.A, null, "Username"), /*#__PURE__*/react.createElement(elements_CopyOnClick, {
    text: database.username
  }, /*#__PURE__*/react.createElement(Input/* default */.A, {
    type: 'text',
    readOnly: true,
    value: database.username
  }))), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'database.view_password'
  }, /*#__PURE__*/react.createElement(_StyledDiv4, null, /*#__PURE__*/react.createElement(Label/* default */.A, null, "Password"), /*#__PURE__*/react.createElement(elements_CopyOnClick, {
    text: database.password,
    showInNotification: false
  }, /*#__PURE__*/react.createElement(Input/* default */.A, {
    type: 'text',
    readOnly: true,
    value: database.password
  })))), /*#__PURE__*/react.createElement(_StyledDiv5, null, /*#__PURE__*/react.createElement(Label/* default */.A, null, "JDBC Connection String"), /*#__PURE__*/react.createElement(elements_CopyOnClick, {
    text: jdbcConnectionString,
    showInNotification: false
  }, /*#__PURE__*/react.createElement(Input/* default */.A, {
    type: 'text',
    readOnly: true,
    value: jdbcConnectionString
  }))), /*#__PURE__*/react.createElement(_StyledDiv6, null, /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'database.update'
  }, /*#__PURE__*/react.createElement(RotatePasswordButton, {
    databaseId: database.id,
    onUpdate: appendDatabase
  })), /*#__PURE__*/react.createElement(Button/* default */.Ay, {
    isSecondary: true,
    onClick: () => setConnectionVisible(false)
  }, "Close"))), /*#__PURE__*/react.createElement(_StyledGreyRowBox, {
    $hoverable: false,
    className: className
  }, /*#__PURE__*/react.createElement(_StyledDiv7, null, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faDatabase */.hem,
    fixedWidth: true
  })), /*#__PURE__*/react.createElement(_StyledDiv8, null, /*#__PURE__*/react.createElement(elements_CopyOnClick, {
    text: database.name
  }, /*#__PURE__*/react.createElement(_StyledP2, null, database.name))), /*#__PURE__*/react.createElement(_StyledDiv9, null, /*#__PURE__*/react.createElement(elements_CopyOnClick, {
    text: database.connectionString
  }, /*#__PURE__*/react.createElement(_StyledP3, null, database.connectionString)), /*#__PURE__*/react.createElement(_StyledP4, null, "Endpoint")), /*#__PURE__*/react.createElement(_StyledDiv0, null, /*#__PURE__*/react.createElement(_StyledP5, null, database.allowConnectionsFrom), /*#__PURE__*/react.createElement(_StyledP6, null, "Connections from")), /*#__PURE__*/react.createElement(_StyledDiv1, null, /*#__PURE__*/react.createElement(elements_CopyOnClick, {
    text: database.username
  }, /*#__PURE__*/react.createElement(_StyledP7, null, database.username)), /*#__PURE__*/react.createElement(_StyledP8, null, "Username")), /*#__PURE__*/react.createElement(_StyledDiv10, null, /*#__PURE__*/react.createElement(_StyledButton2, {
    isSecondary: true,
    onClick: () => setConnectionVisible(true)
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faEye */.pS3,
    fixedWidth: true
  })), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'database.delete'
  }, /*#__PURE__*/react.createElement(Button/* default */.Ay, {
    color: 'red',
    isSecondary: true,
    onClick: () => setVisible(true)
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faTrashAlt */.BeE,
    fixedWidth: true
  }))))));
});
var _StyledFlashMessageRender = (0,styled_components_browser_esm/* default */.Ay)(FlashMessageRender/* default */.A).withConfig({
  displayName: "DatabaseRow___StyledFlashMessageRender",
  componentId: "sc-1t67zwr-0"
})({
  "marginBottom": "1.5rem"
});
var _StyledH = (0,styled_components_browser_esm/* default */.Ay)("h2").withConfig({
  displayName: "DatabaseRow___StyledH",
  componentId: "sc-1t67zwr-1"
})({
  "fontSize": "1.5rem",
  "lineHeight": "2rem",
  "marginBottom": "1.5rem"
});
var _StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "DatabaseRow___StyledP",
  componentId: "sc-1t67zwr-2"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem"
});
var _StyledForm = (0,styled_components_browser_esm/* default */.Ay)(formik_esm/* Form */.lV).withConfig({
  displayName: "DatabaseRow___StyledForm",
  componentId: "sc-1t67zwr-3"
})({
  "margin": "0px",
  "marginTop": "1.5rem"
});
var _StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "DatabaseRow___StyledDiv",
  componentId: "sc-1t67zwr-4"
})({
  "marginTop": "1.5rem",
  "textAlign": "right"
});
var DatabaseRow_StyledButton = (0,styled_components_browser_esm/* default */.Ay)(Button/* default */.Ay).withConfig({
  displayName: "DatabaseRow___StyledButton",
  componentId: "sc-1t67zwr-5"
})({
  "marginRight": "0.5rem"
});
var _StyledFlashMessageRender2 = (0,styled_components_browser_esm/* default */.Ay)(FlashMessageRender/* default */.A).withConfig({
  displayName: "DatabaseRow___StyledFlashMessageRender2",
  componentId: "sc-1t67zwr-6"
})({
  "marginBottom": "1.5rem"
});
var _StyledH2 = (0,styled_components_browser_esm/* default */.Ay)("h3").withConfig({
  displayName: "DatabaseRow___StyledH2",
  componentId: "sc-1t67zwr-7"
})({
  "marginBottom": "1.5rem",
  "fontSize": "1.5rem",
  "lineHeight": "2rem"
});
var _StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "DatabaseRow___StyledDiv2",
  componentId: "sc-1t67zwr-8"
})({
  "marginTop": "1.5rem"
});
var _StyledDiv3 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "DatabaseRow___StyledDiv3",
  componentId: "sc-1t67zwr-9"
})({
  "marginTop": "1.5rem"
});
var _StyledDiv4 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "DatabaseRow___StyledDiv4",
  componentId: "sc-1t67zwr-10"
})({
  "marginTop": "1.5rem"
});
var _StyledDiv5 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "DatabaseRow___StyledDiv5",
  componentId: "sc-1t67zwr-11"
})({
  "marginTop": "1.5rem"
});
var _StyledDiv6 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "DatabaseRow___StyledDiv6",
  componentId: "sc-1t67zwr-12"
})({
  "marginTop": "1.5rem",
  "textAlign": "right"
});
var _StyledGreyRowBox = (0,styled_components_browser_esm/* default */.Ay)(GreyRowBox).withConfig({
  displayName: "DatabaseRow___StyledGreyRowBox",
  componentId: "sc-1t67zwr-13"
})({
  "marginBottom": "0.5rem"
});
var _StyledDiv7 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "DatabaseRow___StyledDiv7",
  componentId: "sc-1t67zwr-14"
})({
  "display": "none",
  "@media (min-width: 768px)": {
    "display": "block"
  }
});
var _StyledDiv8 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "DatabaseRow___StyledDiv8",
  componentId: "sc-1t67zwr-15"
})({
  "flex": "1 1 0%",
  "marginLeft": "1rem"
});
var _StyledP2 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "DatabaseRow___StyledP2",
  componentId: "sc-1t67zwr-16"
})({
  "fontSize": "1.125rem",
  "lineHeight": "1.75rem"
});
var _StyledDiv9 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "DatabaseRow___StyledDiv9",
  componentId: "sc-1t67zwr-17"
})({
  "marginLeft": "2rem",
  "textAlign": "center",
  "display": "none",
  "@media (min-width: 768px)": {
    "display": "block"
  }
});
var _StyledP3 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "DatabaseRow___StyledP3",
  componentId: "sc-1t67zwr-18"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem"
});
var _StyledP4 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "DatabaseRow___StyledP4",
  componentId: "sc-1t67zwr-19"
})({
  "marginTop": "0.25rem",
  "fontSize": "0.625rem",
  "--tw-text-opacity": "1",
  "color": "rgba(68, 58, 92, var(--tw-text-opacity))",
  "textTransform": "uppercase",
  "userSelect": "none"
});
var _StyledDiv0 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "DatabaseRow___StyledDiv0",
  componentId: "sc-1t67zwr-20"
})({
  "marginLeft": "2rem",
  "textAlign": "center",
  "display": "none",
  "@media (min-width: 768px)": {
    "display": "block"
  }
});
var _StyledP5 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "DatabaseRow___StyledP5",
  componentId: "sc-1t67zwr-21"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem"
});
var _StyledP6 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "DatabaseRow___StyledP6",
  componentId: "sc-1t67zwr-22"
})({
  "marginTop": "0.25rem",
  "fontSize": "0.625rem",
  "--tw-text-opacity": "1",
  "color": "rgba(68, 58, 92, var(--tw-text-opacity))",
  "textTransform": "uppercase",
  "userSelect": "none"
});
var _StyledDiv1 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "DatabaseRow___StyledDiv1",
  componentId: "sc-1t67zwr-23"
})({
  "marginLeft": "2rem",
  "textAlign": "center",
  "display": "none",
  "@media (min-width: 768px)": {
    "display": "block"
  }
});
var _StyledP7 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "DatabaseRow___StyledP7",
  componentId: "sc-1t67zwr-24"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem"
});
var _StyledP8 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "DatabaseRow___StyledP8",
  componentId: "sc-1t67zwr-25"
})({
  "marginTop": "0.25rem",
  "fontSize": "0.625rem",
  "--tw-text-opacity": "1",
  "color": "rgba(68, 58, 92, var(--tw-text-opacity))",
  "textTransform": "uppercase",
  "userSelect": "none"
});
var _StyledDiv10 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "DatabaseRow___StyledDiv10",
  componentId: "sc-1t67zwr-26"
})({
  "marginLeft": "2rem"
});
var _StyledButton2 = (0,styled_components_browser_esm/* default */.Ay)(Button/* default */.Ay).withConfig({
  displayName: "DatabaseRow___StyledButton2",
  componentId: "sc-1t67zwr-27"
})({
  "marginRight": "0.5rem"
});
// EXTERNAL MODULE: ./resources/scripts/components/elements/Spinner.tsx
var Spinner = __webpack_require__(2259);
;// ./resources/scripts/api/server/databases/createServerDatabase.ts


/* harmony default export */ const createServerDatabase = ((uuid, data) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.post(`/api/client/servers/${uuid}/databases`, {
      database: data.databaseName,
      remote: data.connectionsFrom
    }, {
      params: {
        include: 'password'
      }
    }).then(response => resolve(rawDataToServerDatabase(response.data.attributes))).catch(reject);
  });
});
;// ./resources/scripts/components/server/databases/CreateDatabaseButton.tsx


















const schema = (0,es/* object */.Ik)().shape({
  databaseName: (0,es/* string */.Yj)().required('A database name must be provided.').min(3, 'Database name must be at least 3 characters.').max(48, 'Database name must not exceed 48 characters.').matches(/^[\w\-.]{3,48}$/, 'Database name should only contain alphanumeric characters, underscores, dashes, and/or periods.'),
  connectionsFrom: (0,es/* string */.Yj)().matches(/^[\w\-/.%:]+$/, 'A valid host address must be provided.')
});
/* harmony default export */ const CreateDatabaseButton = (() => {
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const {
    addError,
    clearFlashes
  } = (0,useFlash/* default */.A)();
  const [visible, setVisible] = (0,react.useState)(false);
  const appendDatabase = state_server/* ServerContext */.P.useStoreActions(actions => actions.databases.appendDatabase);
  const submit = (values, _ref) => {
    let {
      setSubmitting
    } = _ref;
    clearFlashes('database:create');
    createServerDatabase(uuid, {
      databaseName: values.databaseName,
      connectionsFrom: values.connectionsFrom || '%'
    }).then(database => {
      appendDatabase(database);
      setVisible(false);
    }).catch(error => {
      addError({
        key: 'database:create',
        message: (0,http/* httpErrorToHuman */.Tn)(error)
      });
      setSubmitting(false);
    });
  };
  return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(formik_esm/* Formik */.l1, {
    onSubmit: submit,
    initialValues: {
      databaseName: '',
      connectionsFrom: ''
    },
    validationSchema: schema
  }, _ref2 => {
    let {
      isSubmitting,
      resetForm
    } = _ref2;
    return /*#__PURE__*/react.createElement(Modal/* default */.A, {
      visible: visible,
      dismissable: !isSubmitting,
      showSpinnerOverlay: isSubmitting,
      onDismissed: () => {
        resetForm();
        setVisible(false);
      }
    }, /*#__PURE__*/react.createElement(CreateDatabaseButton_StyledFlashMessageRender, {
      byKey: 'database:create'
    }), /*#__PURE__*/react.createElement(CreateDatabaseButton_StyledH, null, "Create new database"), /*#__PURE__*/react.createElement(CreateDatabaseButton_StyledForm, null, /*#__PURE__*/react.createElement(Field/* default */.A, {
      type: 'string',
      id: 'database_name',
      name: 'databaseName',
      label: 'Database Name',
      description: 'A descriptive name for your database instance.'
    }), /*#__PURE__*/react.createElement(CreateDatabaseButton_StyledDiv, null, /*#__PURE__*/react.createElement(Field/* default */.A, {
      type: 'string',
      id: 'connections_from',
      name: 'connectionsFrom',
      label: 'Connections From',
      description: 'Where connections should be allowed from. Leave blank to allow connections from anywhere.'
    })), /*#__PURE__*/react.createElement(CreateDatabaseButton_StyledDiv2, null, /*#__PURE__*/react.createElement(CreateDatabaseButton_StyledButton, {
      type: 'button',
      isSecondary: true,
      onClick: () => setVisible(false)
    }, "Cancel"), /*#__PURE__*/react.createElement(CreateDatabaseButton_StyledButton2, {
      type: 'submit'
    }, "Create Database"))));
  }), /*#__PURE__*/react.createElement(Button/* default */.Ay, {
    onClick: () => setVisible(true)
  }, "New Database"));
});
var CreateDatabaseButton_StyledFlashMessageRender = (0,styled_components_browser_esm/* default */.Ay)(FlashMessageRender/* default */.A).withConfig({
  displayName: "CreateDatabaseButton___StyledFlashMessageRender",
  componentId: "sc-ejjof7-0"
})({
  "marginBottom": "1.5rem"
});
var CreateDatabaseButton_StyledH = (0,styled_components_browser_esm/* default */.Ay)("h2").withConfig({
  displayName: "CreateDatabaseButton___StyledH",
  componentId: "sc-ejjof7-1"
})({
  "fontSize": "1.5rem",
  "lineHeight": "2rem",
  "marginBottom": "1.5rem"
});
var CreateDatabaseButton_StyledForm = (0,styled_components_browser_esm/* default */.Ay)(formik_esm/* Form */.lV).withConfig({
  displayName: "CreateDatabaseButton___StyledForm",
  componentId: "sc-ejjof7-2"
})({
  "margin": "0px"
});
var CreateDatabaseButton_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "CreateDatabaseButton___StyledDiv",
  componentId: "sc-ejjof7-3"
})({
  "marginTop": "1.5rem"
});
var CreateDatabaseButton_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "CreateDatabaseButton___StyledDiv2",
  componentId: "sc-ejjof7-4"
})({
  "display": "flex",
  "flexWrap": "wrap",
  "justifyContent": "flex-end",
  "marginTop": "1.5rem"
});
var CreateDatabaseButton_StyledButton = (0,styled_components_browser_esm/* default */.Ay)(Button/* default */.Ay).withConfig({
  displayName: "CreateDatabaseButton___StyledButton",
  componentId: "sc-ejjof7-5"
})({
  "width": "100%",
  "@media (min-width: 640px)": {
    "width": "auto",
    "marginRight": "0.5rem"
  }
});
var CreateDatabaseButton_StyledButton2 = (0,styled_components_browser_esm/* default */.Ay)(Button/* default */.Ay).withConfig({
  displayName: "CreateDatabaseButton___StyledButton2",
  componentId: "sc-ejjof7-6"
})({
  "width": "100%",
  "marginTop": "1rem",
  "@media (min-width: 640px)": {
    "width": "auto",
    "marginTop": "0px"
  }
});
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/extends.js
var esm_extends = __webpack_require__(4180);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js
var objectWithoutProperties = __webpack_require__(8801);
// EXTERNAL MODULE: ./resources/scripts/components/elements/PageContentBlock.tsx
var PageContentBlock = __webpack_require__(3481);
;// ./resources/scripts/components/elements/ServerContentBlock.tsx





const ServerContentBlock = _ref => {
  let {
      title,
      children
    } = _ref,
    props = (0,objectWithoutProperties/* default */.A)(_ref, ["title", "children"]);
  const name = state_server/* ServerContext */.P.useStoreState(state => state.server.data.name);
  return /*#__PURE__*/react.createElement(PageContentBlock/* default */.A, (0,esm_extends/* default */.A)({
    title: `${name} | ${title}`
  }, props), children);
};
/* harmony default export */ const elements_ServerContentBlock = (ServerContentBlock);
// EXTERNAL MODULE: ./resources/scripts/plugins/useDeepMemoize.ts
var useDeepMemoize = __webpack_require__(3829);
;// ./resources/scripts/components/server/databases/DatabasesContainer.tsx


















/* harmony default export */ const DatabasesContainer = (() => {
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const databaseLimit = state_server/* ServerContext */.P.useStoreState(state => state.server.data.featureLimits.databases);
  const {
    addError,
    clearFlashes
  } = (0,useFlash/* default */.A)();
  const [loading, setLoading] = (0,react.useState)(true);
  const databases = (0,useDeepMemoize/* useDeepMemoize */.a)(state_server/* ServerContext */.P.useStoreState(state => state.databases.data));
  const setDatabases = state_server/* ServerContext */.P.useStoreActions(state => state.databases.setDatabases);
  (0,react.useEffect)(() => {
    setLoading(!databases.length);
    clearFlashes('databases');
    getServerDatabases(uuid).then(databases => setDatabases(databases)).catch(error => {
      console.error(error);
      addError({
        key: 'databases',
        message: (0,http/* httpErrorToHuman */.Tn)(error)
      });
    }).then(() => setLoading(false));
  }, []);
  return /*#__PURE__*/react.createElement(elements_ServerContentBlock, {
    title: 'Databases'
  }, /*#__PURE__*/react.createElement(DatabasesContainer_StyledFlashMessageRender, {
    byKey: 'databases'
  }), !databases.length && loading ? /*#__PURE__*/react.createElement(Spinner/* default */.A, {
    size: 'large',
    centered: true
  }) : /*#__PURE__*/react.createElement(Fade/* default */.A, {
    timeout: 150
  }, /*#__PURE__*/react.createElement(react.Fragment, null, databases.length > 0 ? databases.map((database, index) => /*#__PURE__*/react.createElement(DatabaseRow, {
    key: database.id,
    database: database,
    className: index > 0 ? 'mt-1' : undefined
  })) : /*#__PURE__*/react.createElement(DatabasesContainer_StyledP, null, databaseLimit > 0 ? 'It looks like you have no databases.' : 'Databases cannot be created for this server.'), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'database.create'
  }, /*#__PURE__*/react.createElement(DatabasesContainer_StyledDiv, null, databaseLimit > 0 && databases.length > 0 && /*#__PURE__*/react.createElement(DatabasesContainer_StyledP2, null, databases.length, " of ", databaseLimit, " databases have been allocated to this server."), databaseLimit > 0 && databaseLimit !== databases.length && /*#__PURE__*/react.createElement(_StyledCreateDatabaseButton, null))))));
});
var DatabasesContainer_StyledFlashMessageRender = (0,styled_components_browser_esm/* default */.Ay)(FlashMessageRender/* default */.A).withConfig({
  displayName: "DatabasesContainer___StyledFlashMessageRender",
  componentId: "sc-1hfwugg-0"
})({
  "marginBottom": "1rem"
});
var DatabasesContainer_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "DatabasesContainer___StyledP",
  componentId: "sc-1hfwugg-1"
})({
  "textAlign": "center",
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))"
});
var DatabasesContainer_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "DatabasesContainer___StyledDiv",
  componentId: "sc-1hfwugg-2"
})({
  "marginTop": "1.5rem",
  "display": "flex",
  "alignItems": "center",
  "justifyContent": "flex-end"
});
var DatabasesContainer_StyledP2 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "DatabasesContainer___StyledP2",
  componentId: "sc-1hfwugg-3"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))",
  "marginBottom": "1rem",
  "@media (min-width: 640px)": {
    "marginRight": "1.5rem",
    "marginBottom": "0px"
  }
});
var _StyledCreateDatabaseButton = (0,styled_components_browser_esm/* default */.Ay)(CreateDatabaseButton).withConfig({
  displayName: "DatabasesContainer___StyledCreateDatabaseButton",
  componentId: "sc-1hfwugg-4"
})({
  "display": "flex",
  "justifyContent": "flex-end",
  "marginTop": "1.5rem"
});
// EXTERNAL MODULE: ./resources/scripts/api/server/schedules/getServerSchedules.ts
var getServerSchedules = __webpack_require__(4488);
// EXTERNAL MODULE: ./node_modules/react-router-dom/esm/react-router-dom.js
var react_router_dom = __webpack_require__(7275);
// EXTERNAL MODULE: ./node_modules/date-fns/esm/index.js + 272 modules
var date_fns_esm = __webpack_require__(953);
// EXTERNAL MODULE: ./resources/scripts/components/server/schedules/ScheduleCronRow.tsx
var ScheduleCronRow = __webpack_require__(7016);
;// ./resources/scripts/components/server/schedules/ScheduleRow.tsx











/* harmony default export */ const ScheduleRow = (_ref => {
  let {
    schedule
  } = _ref;
  return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(ScheduleRow_StyledDiv, null, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faCalendarAlt */.BEE,
    fixedWidth: true
  })), /*#__PURE__*/react.createElement(ScheduleRow_StyledDiv2, null, /*#__PURE__*/react.createElement("p", null, schedule.name), /*#__PURE__*/react.createElement(ScheduleRow_StyledP, null, "Last run at: ", schedule.lastRunAt ? (0,date_fns_esm/* format */.GPZ)(schedule.lastRunAt, "MMM do 'at' h:mma") : 'never')), /*#__PURE__*/react.createElement("div", null, /*#__PURE__*/react.createElement(ScheduleRow_StyledP2, {
    $_css: [{
      "paddingTop": "0.25rem",
      "paddingBottom": "0.25rem",
      "paddingLeft": "0.75rem",
      "paddingRight": "0.75rem",
      "borderRadius": "0.25rem",
      "fontSize": "0.75rem",
      "lineHeight": "1rem",
      "textTransform": "uppercase",
      "--tw-text-opacity": "1",
      "color": "rgba(255, 255, 255, var(--tw-text-opacity))",
      "@media (min-width: 640px)": {
        "display": "none"
      }
    }, schedule.isActive ? {
      "--tw-bg-opacity": "1",
      "backgroundColor": "rgba(5, 150, 105, var(--tw-bg-opacity))"
    } : {
      "--tw-bg-opacity": "1",
      "backgroundColor": "rgba(121, 110, 148, var(--tw-bg-opacity))"
    }]
  }, schedule.isActive ? 'Active' : 'Inactive')), /*#__PURE__*/react.createElement(_StyledScheduleCronRow, {
    cron: schedule.cron
  }), /*#__PURE__*/react.createElement("div", null, /*#__PURE__*/react.createElement(ScheduleRow_StyledP3, {
    $_css2: [{
      "paddingTop": "0.25rem",
      "paddingBottom": "0.25rem",
      "paddingLeft": "0.75rem",
      "paddingRight": "0.75rem",
      "borderRadius": "0.25rem",
      "fontSize": "0.75rem",
      "lineHeight": "1rem",
      "textTransform": "uppercase",
      "--tw-text-opacity": "1",
      "color": "rgba(255, 255, 255, var(--tw-text-opacity))",
      "display": "none",
      "@media (min-width: 640px)": {
        "display": "block"
      }
    }, schedule.isActive && !schedule.isProcessing ? {
      "--tw-bg-opacity": "1",
      "backgroundColor": "rgba(5, 150, 105, var(--tw-bg-opacity))"
    } : {
      "--tw-bg-opacity": "1",
      "backgroundColor": "rgba(121, 110, 148, var(--tw-bg-opacity))"
    }]
  }, schedule.isProcessing ? 'Processing' : schedule.isActive ? 'Active' : 'Inactive')));
});
var ScheduleRow_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleRow___StyledDiv",
  componentId: "sc-iuk2mh-0"
})({
  "display": "none",
  "@media (min-width: 768px)": {
    "display": "block"
  }
});
var ScheduleRow_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleRow___StyledDiv2",
  componentId: "sc-iuk2mh-1"
})({
  "flex": "1 1 0%",
  "@media (min-width: 768px)": {
    "marginLeft": "1rem"
  }
});
var ScheduleRow_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "ScheduleRow___StyledP",
  componentId: "sc-iuk2mh-2"
})({
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(121, 110, 148, var(--tw-text-opacity))"
});
var ScheduleRow_StyledP2 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "ScheduleRow___StyledP2",
  componentId: "sc-iuk2mh-3"
})(["", ""], p => p.$_css);
var _StyledScheduleCronRow = (0,styled_components_browser_esm/* default */.Ay)(ScheduleCronRow/* default */.A).withConfig({
  displayName: "ScheduleRow___StyledScheduleCronRow",
  componentId: "sc-iuk2mh-4"
})({
  "marginLeft": "auto",
  "marginRight": "auto",
  "width": "100%",
  "marginTop": "1rem",
  "@media (min-width: 640px)": {
    "marginLeft": "2rem",
    "marginRight": "2rem",
    "width": "auto",
    "marginTop": "0px"
  }
});
var ScheduleRow_StyledP3 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "ScheduleRow___StyledP3",
  componentId: "sc-iuk2mh-5"
})(["", ""], p => p.$_css2);
// EXTERNAL MODULE: ./resources/scripts/components/server/schedules/EditScheduleModal.tsx + 2 modules
var EditScheduleModal = __webpack_require__(9097);
// EXTERNAL MODULE: ./resources/scripts/components/elements/button/index.ts + 3 modules
var elements_button = __webpack_require__(5715);
;// ./resources/scripts/components/server/schedules/ScheduleContainer.tsx


















/* harmony default export */ const ScheduleContainer = (() => {
  const match = (0,react_router_dom/* useRouteMatch */.W5)();
  const history = (0,react_router_dom/* useHistory */.W6)();
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const {
    clearFlashes,
    addError
  } = (0,useFlash/* default */.A)();
  const [loading, setLoading] = (0,react.useState)(true);
  const [visible, setVisible] = (0,react.useState)(false);
  const schedules = state_server/* ServerContext */.P.useStoreState(state => state.schedules.data);
  const setSchedules = state_server/* ServerContext */.P.useStoreActions(actions => actions.schedules.setSchedules);
  (0,react.useEffect)(() => {
    clearFlashes('schedules');
    (0,getServerSchedules/* default */.Ay)(uuid).then(schedules => setSchedules(schedules)).catch(error => {
      addError({
        message: (0,http/* httpErrorToHuman */.Tn)(error),
        key: 'schedules'
      });
      console.error(error);
    }).then(() => setLoading(false));
  }, []);
  return /*#__PURE__*/react.createElement(elements_ServerContentBlock, {
    title: 'Schedules'
  }, /*#__PURE__*/react.createElement(ScheduleContainer_StyledFlashMessageRender, {
    byKey: 'schedules'
  }), !schedules.length && loading ? /*#__PURE__*/react.createElement(Spinner/* default */.A, {
    size: 'large',
    centered: true
  }) : /*#__PURE__*/react.createElement(react.Fragment, null, schedules.length === 0 ? /*#__PURE__*/react.createElement(ScheduleContainer_StyledP, null, "There are no schedules configured for this server.") : schedules.map(schedule => /*#__PURE__*/react.createElement(ScheduleContainer_StyledGreyRowBox, {
    as: 'a',
    key: schedule.id,
    href: `${match.url}/${schedule.id}`,
    onClick: e => {
      e.preventDefault();
      history.push(`${match.url}/${schedule.id}`);
    }
  }, /*#__PURE__*/react.createElement(ScheduleRow, {
    schedule: schedule
  }))), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'schedule.create'
  }, /*#__PURE__*/react.createElement(ScheduleContainer_StyledDiv, null, /*#__PURE__*/react.createElement(EditScheduleModal/* default */.A, {
    visible: visible,
    onModalDismissed: () => setVisible(false)
  }), /*#__PURE__*/react.createElement(elements_button/* Button */.$, {
    type: 'button',
    onClick: () => setVisible(true)
  }, "Create schedule")))));
});
var ScheduleContainer_StyledFlashMessageRender = (0,styled_components_browser_esm/* default */.Ay)(FlashMessageRender/* default */.A).withConfig({
  displayName: "ScheduleContainer___StyledFlashMessageRender",
  componentId: "sc-dlqnx9-0"
})({
  "marginBottom": "1rem"
});
var ScheduleContainer_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "ScheduleContainer___StyledP",
  componentId: "sc-dlqnx9-1"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "textAlign": "center",
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))"
});
var ScheduleContainer_StyledGreyRowBox = (0,styled_components_browser_esm/* default */.Ay)(GreyRowBox).withConfig({
  displayName: "ScheduleContainer___StyledGreyRowBox",
  componentId: "sc-dlqnx9-2"
})({
  "cursor": "pointer",
  "marginBottom": "0.5rem",
  "flexWrap": "wrap"
});
var ScheduleContainer_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ScheduleContainer___StyledDiv",
  componentId: "sc-dlqnx9-3"
})({
  "marginTop": "2rem",
  "display": "flex",
  "justifyContent": "flex-end"
});
;// ./resources/scripts/api/server/users/getServerSubusers.ts

const rawDataToServerSubuser = data => ({
  uuid: data.attributes.uuid,
  username: data.attributes.username,
  email: data.attributes.email,
  image: data.attributes.image,
  twoFactorEnabled: data.attributes['2fa_enabled'],
  createdAt: new Date(data.attributes.created_at),
  permissions: data.attributes.permissions || [],
  can: permission => (data.attributes.permissions || []).indexOf(permission) >= 0
});
/* harmony default export */ const getServerSubusers = (uuid => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.get(`/api/client/servers/${uuid}/users`).then(_ref => {
      let {
        data
      } = _ref;
      return resolve((data.data || []).map(rawDataToServerSubuser));
    }).catch(reject);
  });
});
;// ./resources/scripts/api/server/users/createOrUpdateSubuser.ts

function createOrUpdateSubuser_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function createOrUpdateSubuser_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? createOrUpdateSubuser_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : createOrUpdateSubuser_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }


/* harmony default export */ const createOrUpdateSubuser = ((uuid, params, subuser) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.post(`/api/client/servers/${uuid}/users${subuser ? `/${subuser.uuid}` : ''}`, createOrUpdateSubuser_objectSpread({}, params)).then(data => resolve(rawDataToServerSubuser(data.data))).catch(reject);
  });
});
// EXTERNAL MODULE: ./resources/scripts/plugins/usePermissions.ts
var usePermissions = __webpack_require__(2971);
// EXTERNAL MODULE: ./resources/scripts/plugins/useDeepCompareMemo.ts
var useDeepCompareMemo = __webpack_require__(5360);
;// ./resources/scripts/components/elements/TitledGreyBox.tsx








const TitledGreyBox = _ref => {
  let {
    icon,
    title,
    children,
    className
  } = _ref;
  return /*#__PURE__*/react.createElement(TitledGreyBox_StyledDiv, {
    className: className
  }, /*#__PURE__*/react.createElement(TitledGreyBox_StyledDiv2, null, typeof title === 'string' ? /*#__PURE__*/react.createElement(TitledGreyBox_StyledP, null, icon && /*#__PURE__*/react.createElement(_StyledFontAwesomeIcon, {
    icon: icon
  }), title) : title), /*#__PURE__*/react.createElement(TitledGreyBox_StyledDiv3, null, children));
};
/* harmony default export */ const elements_TitledGreyBox = (/*#__PURE__*/(0,react.memo)(TitledGreyBox, (react_fast_compare_default())));
var TitledGreyBox_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "TitledGreyBox___StyledDiv",
  componentId: "sc-gvsoy-0"
})({
  "borderRadius": "0.25rem",
  "--tw-shadow": "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
  "boxShadow": "var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(36, 36, 39, var(--tw-bg-opacity))"
});
var TitledGreyBox_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "TitledGreyBox___StyledDiv2",
  componentId: "sc-gvsoy-1"
})({
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(16, 16, 18, var(--tw-bg-opacity))",
  "borderTopLeftRadius": "0.25rem",
  "borderTopRightRadius": "0.25rem",
  "padding": "0.75rem",
  "borderBottomWidth": "1px",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(9, 6, 15, var(--tw-border-opacity))"
});
var TitledGreyBox_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "TitledGreyBox___StyledP",
  componentId: "sc-gvsoy-2"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "textTransform": "uppercase"
});
var _StyledFontAwesomeIcon = (0,styled_components_browser_esm/* default */.Ay)(index_es/* FontAwesomeIcon */.g).withConfig({
  displayName: "TitledGreyBox___StyledFontAwesomeIcon",
  componentId: "sc-gvsoy-3"
})({
  "marginRight": "0.5rem",
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))"
});
var TitledGreyBox_StyledDiv3 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "TitledGreyBox___StyledDiv3",
  componentId: "sc-gvsoy-4"
})({
  "padding": "0.75rem"
});
;// ./resources/scripts/components/server/users/PermissionTitleBox.tsx







const PermissionTitleBox = /*#__PURE__*/(0,react.memo)(_ref => {
  let {
    isEditable,
    title,
    permissions,
    className,
    children
  } = _ref;
  const [{
    value
  },, {
    setValue
  }] = (0,formik_esm/* useField */.Mt)('permissions');
  const onCheckboxClicked = (0,react.useCallback)(e => {
    if (e.currentTarget.checked) {
      setValue([...value, ...permissions.filter(p => !value.includes(p))]);
    } else {
      setValue(value.filter(p => !permissions.includes(p)));
    }
  }, [permissions, value]);
  return /*#__PURE__*/react.createElement(elements_TitledGreyBox, {
    title: /*#__PURE__*/react.createElement(PermissionTitleBox_StyledDiv, null, /*#__PURE__*/react.createElement(PermissionTitleBox_StyledP, null, title), isEditable && /*#__PURE__*/react.createElement(Input/* default */.A, {
      type: 'checkbox',
      checked: permissions.every(p => value.includes(p)),
      onChange: onCheckboxClicked
    })),
    className: className
  }, children);
}, (react_fast_compare_default()));
/* harmony default export */ const users_PermissionTitleBox = (PermissionTitleBox);
var PermissionTitleBox_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "PermissionTitleBox___StyledDiv",
  componentId: "sc-1du1vcb-0"
})({
  "display": "flex",
  "alignItems": "center"
});
var PermissionTitleBox_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "PermissionTitleBox___StyledP",
  componentId: "sc-1du1vcb-1"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "textTransform": "uppercase",
  "flex": "1 1 0%"
});
// EXTERNAL MODULE: ./resources/scripts/hoc/asModal.tsx
var asModal = __webpack_require__(5577);
;// ./resources/scripts/components/elements/Checkbox.tsx





const Checkbox = _ref => {
  let {
      name,
      value,
      className
    } = _ref,
    props = (0,objectWithoutProperties/* default */.A)(_ref, ["name", "value", "className"]);
  return /*#__PURE__*/react.createElement(formik_esm/* Field */.D0, {
    name: name
  }, _ref2 => {
    let {
      field,
      form
    } = _ref2;
    if (!Array.isArray(field.value)) {
      console.error('Attempting to mount a checkbox using a field value that is not an array.');
      return null;
    }
    return /*#__PURE__*/react.createElement(Input/* default */.A, (0,esm_extends/* default */.A)({}, field, props, {
      className: className,
      type: 'checkbox',
      checked: (field.value || []).includes(value),
      onClick: () => form.setFieldTouched(field.name, true),
      onChange: e => {
        const set = new Set(field.value);
        set.has(value) ? set.delete(value) : set.add(value);
        field.onChange(e);
        form.setFieldValue(field.name, Array.from(set));
      }
    }));
  });
};
/* harmony default export */ const elements_Checkbox = (Checkbox);
;// ./resources/scripts/components/server/users/PermissionRow.tsx





const Container = /*#__PURE__*/styled_components_browser_esm/* default */.Ay.label.withConfig({
  displayName: "PermissionRow__Container",
  componentId: "sc-1h899cn-0"
})(["", ";text-transform:none;&:not(.disabled){", ";&:hover{", ";}}&:not(:first-of-type){", ";}&.disabled{", ";& input[type='checkbox']:not(:checked){", ";}}"], {
  "display": "flex",
  "alignItems": "center",
  "borderWidth": "1px",
  "borderColor": "rgba(0, 0, 0, 0)",
  "borderRadius": "0.25rem",
  "transitionProperty": "background-color, border-color, color, fill, stroke",
  "transitionTimingFunction": "cubic-bezier(0.4, 0, 0.2, 1)",
  "transitionDuration": "75ms",
  "@media (min-width: 768px)": {
    "padding": "0.5rem"
  }
}, {
  "cursor": "pointer"
}, {
  "--tw-border-opacity": "1",
  "borderColor": "rgba(68, 58, 92, var(--tw-border-opacity))",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(22, 22, 24, var(--tw-bg-opacity))"
}, {
  "marginTop": "1rem",
  "@media (min-width: 640px)": {
    "marginTop": "0.5rem"
  }
}, {
  "opacity": "0.5"
}, {
  "borderWidth": "0px"
});
const PermissionRow = _ref => {
  let {
    permission,
    disabled
  } = _ref;
  const [key, pkey] = permission.split('.', 2);
  const permissions = (0,easy_peasy/* useStoreState */.O$)(state => state.permissions.data);
  return /*#__PURE__*/react.createElement(Container, {
    htmlFor: `permission_${permission}`,
    className: disabled ? 'disabled' : undefined
  }, /*#__PURE__*/react.createElement(PermissionRow_StyledDiv, {
    $_css: {
      "padding": "0.5rem"
    }
  }, /*#__PURE__*/react.createElement(_StyledCheckbox, {
    id: `permission_${permission}`,
    name: 'permissions',
    value: permission,
    disabled: disabled,
    $_css2: {
      "width": "1.25rem",
      "height": "1.25rem",
      "marginRight": "0.5rem"
    }
  })), /*#__PURE__*/react.createElement(PermissionRow_StyledDiv2, {
    $_css3: {
      "flex": "1 1 0%"
    }
  }, /*#__PURE__*/react.createElement(_StyledLabel, {
    as: 'p',
    $_css4: {
      "fontWeight": "500"
    }
  }, pkey), permissions[key].keys[pkey].length > 0 && /*#__PURE__*/react.createElement(PermissionRow_StyledP, {
    $_css5: {
      "fontSize": "0.75rem",
      "lineHeight": "1rem",
      "--tw-text-opacity": "1",
      "color": "rgba(121, 110, 148, var(--tw-text-opacity))",
      "marginTop": "0.25rem"
    }
  }, permissions[key].keys[pkey])));
};
/* harmony default export */ const users_PermissionRow = (PermissionRow);
var PermissionRow_StyledDiv = /*#__PURE__*/(0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "PermissionRow___StyledDiv",
  componentId: "sc-1h899cn-1"
})(["", ""], p => p.$_css);
var _StyledCheckbox = /*#__PURE__*/(0,styled_components_browser_esm/* default */.Ay)(elements_Checkbox).withConfig({
  displayName: "PermissionRow___StyledCheckbox",
  componentId: "sc-1h899cn-2"
})(["", ""], p => p.$_css2);
var PermissionRow_StyledDiv2 = /*#__PURE__*/(0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "PermissionRow___StyledDiv2",
  componentId: "sc-1h899cn-3"
})(["", ""], p => p.$_css3);
var _StyledLabel = /*#__PURE__*/(0,styled_components_browser_esm/* default */.Ay)(Label/* default */.A).withConfig({
  displayName: "PermissionRow___StyledLabel",
  componentId: "sc-1h899cn-4"
})(["", ""], p => p.$_css4);
var PermissionRow_StyledP = /*#__PURE__*/(0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "PermissionRow___StyledP",
  componentId: "sc-1h899cn-5"
})(["", ""], p => p.$_css5);
// EXTERNAL MODULE: ./resources/scripts/context/ModalContext.ts
var ModalContext = __webpack_require__(9723);
;// ./resources/scripts/components/server/users/EditSubuserModal.tsx




























const EditSubuserModal = _ref => {
  let {
    subuser
  } = _ref;
  const ref = (0,react.useRef)(null);
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const appendSubuser = state_server/* ServerContext */.P.useStoreActions(actions => actions.subusers.appendSubuser);
  const {
    clearFlashes,
    clearAndAddHttpError
  } = (0,easy_peasy/* useStoreActions */.E9)(actions => actions.flashes);
  const {
    dismiss,
    setPropOverrides
  } = (0,react.useContext)(ModalContext/* default */.A);
  const isRootAdmin = (0,easy_peasy/* useStoreState */.O$)(state => state.user.data.rootAdmin);
  const permissions = (0,easy_peasy/* useStoreState */.O$)(state => state.permissions.data);
  // The currently logged in user's permissions. We're going to filter out any permissions
  // that they should not need.
  const loggedInPermissions = state_server/* ServerContext */.P.useStoreState(state => state.server.permissions);
  const [canEditUser] = (0,usePermissions/* usePermissions */.S)(subuser ? ['user.update'] : ['user.create']);

  // The permissions that can be modified by this user.
  const editablePermissions = (0,useDeepCompareMemo/* useDeepCompareMemo */.l)(() => {
    const cleaned = Object.keys(permissions).map(key => Object.keys(permissions[key].keys).map(pkey => `${key}.${pkey}`));
    const list = [].concat.apply([], Object.values(cleaned));
    if (isRootAdmin || loggedInPermissions.length === 1 && loggedInPermissions[0] === '*') {
      return list;
    }
    return list.filter(key => loggedInPermissions.indexOf(key) >= 0);
  }, [isRootAdmin, permissions, loggedInPermissions]);
  const submit = values => {
    setPropOverrides({
      showSpinnerOverlay: true
    });
    clearFlashes('user:edit');
    createOrUpdateSubuser(uuid, values, subuser).then(subuser => {
      appendSubuser(subuser);
      dismiss();
    }).catch(error => {
      console.error(error);
      setPropOverrides(null);
      clearAndAddHttpError({
        key: 'user:edit',
        error
      });
      if (ref.current) {
        ref.current.scrollIntoView();
      }
    });
  };
  (0,react.useEffect)(() => () => {
    clearFlashes('user:edit');
  }, []);
  return /*#__PURE__*/react.createElement(formik_esm/* Formik */.l1, {
    onSubmit: submit,
    initialValues: {
      email: (subuser === null || subuser === void 0 ? void 0 : subuser.email) || '',
      permissions: (subuser === null || subuser === void 0 ? void 0 : subuser.permissions) || []
    },
    validationSchema: (0,es/* object */.Ik)().shape({
      email: (0,es/* string */.Yj)().max(191, 'Email addresses must not exceed 191 characters.').email('A valid email address must be provided.').required('A valid email address must be provided.'),
      permissions: (0,es/* array */.YO)().of((0,es/* string */.Yj)())
    })
  }, /*#__PURE__*/react.createElement(formik_esm/* Form */.lV, null, /*#__PURE__*/react.createElement(EditSubuserModal_StyledDiv, null, /*#__PURE__*/react.createElement(EditSubuserModal_StyledH, {
    ref: ref
  }, subuser ? `${canEditUser ? 'Modify' : 'View'} permissions for ${subuser.email}` : 'Create new subuser'), /*#__PURE__*/react.createElement("div", null, /*#__PURE__*/react.createElement(EditSubuserModal_StyledButton, {
    type: 'submit'
  }, subuser ? 'Save' : 'Invite User'))), /*#__PURE__*/react.createElement(EditSubuserModal_StyledFlashMessageRender, {
    byKey: 'user:edit'
  }), !isRootAdmin && loggedInPermissions[0] !== '*' && /*#__PURE__*/react.createElement(EditSubuserModal_StyledDiv2, null, /*#__PURE__*/react.createElement(EditSubuserModal_StyledP, null, "Only permissions which your account is currently assigned may be selected when creating or modifying other users.")), !subuser && /*#__PURE__*/react.createElement(EditSubuserModal_StyledDiv3, null, /*#__PURE__*/react.createElement(Field/* default */.A, {
    name: 'email',
    label: 'User Email',
    description: 'Enter the email address of the user you wish to invite as a subuser for this server.'
  })), /*#__PURE__*/react.createElement(EditSubuserModal_StyledDiv4, null, Object.keys(permissions).filter(key => key !== 'websocket').map((key, index) => /*#__PURE__*/react.createElement(_StyledPermissionTitleBox, {
    key: `permission_${key}`,
    title: key,
    isEditable: canEditUser,
    permissions: Object.keys(permissions[key].keys).map(pkey => `${key}.${pkey}`),
    $_css: index > 0 ? {
      "marginTop": "1rem"
    } : undefined
  }, /*#__PURE__*/react.createElement(EditSubuserModal_StyledP2, null, permissions[key].description), Object.keys(permissions[key].keys).map(pkey => /*#__PURE__*/react.createElement(users_PermissionRow, {
    key: `permission_${key}.${pkey}`,
    permission: `${key}.${pkey}`,
    disabled: !canEditUser || editablePermissions.indexOf(`${key}.${pkey}`) < 0
  }))))), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: subuser ? 'user.update' : 'user.create'
  }, /*#__PURE__*/react.createElement(EditSubuserModal_StyledDiv5, null, /*#__PURE__*/react.createElement(EditSubuserModal_StyledButton2, {
    type: 'submit'
  }, subuser ? 'Save' : 'Invite User')))));
};
/* harmony default export */ const users_EditSubuserModal = ((0,asModal/* default */.A)({
  top: false
})(EditSubuserModal));
var EditSubuserModal_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "EditSubuserModal___StyledDiv",
  componentId: "sc-1hon03w-0"
})({
  "display": "flex",
  "justifyContent": "space-between"
});
var EditSubuserModal_StyledH = (0,styled_components_browser_esm/* default */.Ay)("h2").withConfig({
  displayName: "EditSubuserModal___StyledH",
  componentId: "sc-1hon03w-1"
})({
  "fontSize": "1.5rem",
  "lineHeight": "2rem"
});
var EditSubuserModal_StyledButton = (0,styled_components_browser_esm/* default */.Ay)(Button/* default */.Ay).withConfig({
  displayName: "EditSubuserModal___StyledButton",
  componentId: "sc-1hon03w-2"
})({
  "width": "100%",
  "@media (min-width: 640px)": {
    "width": "auto"
  }
});
var EditSubuserModal_StyledFlashMessageRender = (0,styled_components_browser_esm/* default */.Ay)(FlashMessageRender/* default */.A).withConfig({
  displayName: "EditSubuserModal___StyledFlashMessageRender",
  componentId: "sc-1hon03w-3"
})({
  "marginTop": "1rem"
});
var EditSubuserModal_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "EditSubuserModal___StyledDiv2",
  componentId: "sc-1hon03w-4"
})({
  "marginTop": "1rem",
  "paddingLeft": "1rem",
  "paddingTop": "0.5rem",
  "paddingBottom": "0.5rem",
  "borderLeftWidth": "4px",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(127, 80, 242, var(--tw-border-opacity))"
});
var EditSubuserModal_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "EditSubuserModal___StyledP",
  componentId: "sc-1hon03w-5"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))"
});
var EditSubuserModal_StyledDiv3 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "EditSubuserModal___StyledDiv3",
  componentId: "sc-1hon03w-6"
})({
  "marginTop": "1.5rem"
});
var EditSubuserModal_StyledDiv4 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "EditSubuserModal___StyledDiv4",
  componentId: "sc-1hon03w-7"
})({
  "marginTop": "1.5rem",
  "marginBottom": "1.5rem"
});
var _StyledPermissionTitleBox = (0,styled_components_browser_esm/* default */.Ay)(users_PermissionTitleBox).withConfig({
  displayName: "EditSubuserModal___StyledPermissionTitleBox",
  componentId: "sc-1hon03w-8"
})(["", ""], p => p.$_css);
var EditSubuserModal_StyledP2 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "EditSubuserModal___StyledP2",
  componentId: "sc-1hon03w-9"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "--tw-text-opacity": "1",
  "color": "rgba(121, 110, 148, var(--tw-text-opacity))",
  "marginBottom": "1rem"
});
var EditSubuserModal_StyledDiv5 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "EditSubuserModal___StyledDiv5",
  componentId: "sc-1hon03w-10"
})({
  "paddingBottom": "1.5rem",
  "display": "flex",
  "justifyContent": "flex-end"
});
var EditSubuserModal_StyledButton2 = (0,styled_components_browser_esm/* default */.Ay)(Button/* default */.Ay).withConfig({
  displayName: "EditSubuserModal___StyledButton2",
  componentId: "sc-1hon03w-11"
})({
  "width": "100%",
  "@media (min-width: 640px)": {
    "width": "auto"
  }
});
;// ./resources/scripts/components/server/users/AddSubuserButton.tsx



/* harmony default export */ const AddSubuserButton = (() => {
  const [visible, setVisible] = (0,react.useState)(false);
  return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(users_EditSubuserModal, {
    visible: visible,
    onModalDismissed: () => setVisible(false)
  }), /*#__PURE__*/react.createElement(elements_button/* Button */.$, {
    onClick: () => setVisible(true)
  }, "New User"));
});
// EXTERNAL MODULE: ./resources/scripts/components/elements/ConfirmationModal.tsx
var ConfirmationModal = __webpack_require__(9490);
;// ./resources/scripts/api/server/users/deleteSubuser.ts

/* harmony default export */ const deleteSubuser = ((uuid, userId) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.delete(`/api/client/servers/${uuid}/users/${userId}`).then(() => resolve()).catch(reject);
  });
});
;// ./resources/scripts/components/server/users/RemoveSubuserButton.tsx









/* harmony default export */ const RemoveSubuserButton = (_ref => {
  let {
    subuser
  } = _ref;
  const [loading, setLoading] = (0,react.useState)(false);
  const [showConfirmation, setShowConfirmation] = (0,react.useState)(false);
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const removeSubuser = state_server/* ServerContext */.P.useStoreActions(actions => actions.subusers.removeSubuser);
  const {
    addError,
    clearFlashes
  } = (0,easy_peasy/* useStoreActions */.E9)(actions => actions.flashes);
  const doDeletion = () => {
    setLoading(true);
    clearFlashes('users');
    deleteSubuser(uuid, subuser.uuid).then(() => {
      setLoading(false);
      removeSubuser(subuser.uuid);
    }).catch(error => {
      console.error(error);
      addError({
        key: 'users',
        message: (0,http/* httpErrorToHuman */.Tn)(error)
      });
      setShowConfirmation(false);
    });
  };
  return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(ConfirmationModal/* default */.A, {
    title: 'Delete this subuser?',
    buttonText: 'Yes, remove subuser',
    visible: showConfirmation,
    showSpinnerOverlay: loading,
    onConfirmed: () => doDeletion(),
    onModalDismissed: () => setShowConfirmation(false)
  }, "Are you sure you wish to remove this subuser? They will have all access to this server revoked immediately."), /*#__PURE__*/react.createElement(RemoveSubuserButton_StyledButton, {
    type: 'button',
    "aria-label": 'Delete subuser',
    onClick: () => setShowConfirmation(true)
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faTrashAlt */.BeE
  })));
});
var RemoveSubuserButton_StyledButton = (0,styled_components_browser_esm/* default */.Ay)("button").withConfig({
  displayName: "RemoveSubuserButton___StyledButton",
  componentId: "sc-1dpwt78-0"
})({
  "display": "block",
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "padding": "0.5rem",
  "--tw-text-opacity": "1",
  "color": "rgba(68, 58, 92, var(--tw-text-opacity))",
  ":hover": {
    "--tw-text-opacity": "1",
    "color": "rgba(220, 38, 38, var(--tw-text-opacity))"
  },
  "transitionProperty": "background-color, border-color, color, fill, stroke",
  "transitionTimingFunction": "cubic-bezier(0.4, 0, 0.2, 1)",
  "transitionDuration": "150ms"
});
;// ./resources/scripts/components/server/users/UserRow.tsx





















/* harmony default export */ const UserRow = (_ref => {
  let {
    subuser
  } = _ref;
  const uuid = (0,easy_peasy/* useStoreState */.O$)(state => state.user.data.uuid);
  const [visible, setVisible] = (0,react.useState)(false);
  return /*#__PURE__*/react.createElement(UserRow_StyledGreyRowBox, null, /*#__PURE__*/react.createElement(users_EditSubuserModal, {
    subuser: subuser,
    visible: visible,
    onModalDismissed: () => setVisible(false)
  }), /*#__PURE__*/react.createElement(UserRow_StyledDiv, null, /*#__PURE__*/react.createElement(_StyledImg, {
    src: `${subuser.image}?s=400`
  })), /*#__PURE__*/react.createElement(UserRow_StyledDiv2, null, /*#__PURE__*/react.createElement(UserRow_StyledP, null, subuser.email)), /*#__PURE__*/react.createElement(UserRow_StyledDiv3, null, /*#__PURE__*/react.createElement(UserRow_StyledP2, null, "\xA0", /*#__PURE__*/react.createElement(UserRow_StyledFontAwesomeIcon, {
    icon: subuser.twoFactorEnabled ? free_solid_svg_icons_index_es/* faUserLock */.aAJ : free_solid_svg_icons_index_es/* faUnlockAlt */.HEq,
    fixedWidth: true,
    $_css: !subuser.twoFactorEnabled ? {
      "--tw-text-opacity": "1",
      "color": "rgba(248, 113, 113, var(--tw-text-opacity))"
    } : undefined
  }), "\xA0"), /*#__PURE__*/react.createElement(UserRow_StyledP3, null, "2FA Enabled")), /*#__PURE__*/react.createElement(UserRow_StyledDiv4, null, /*#__PURE__*/react.createElement(UserRow_StyledP4, null, subuser.permissions.filter(permission => permission !== 'websocket.connect').length), /*#__PURE__*/react.createElement(UserRow_StyledP5, null, "Permissions")), subuser.uuid !== uuid && /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'user.update'
  }, /*#__PURE__*/react.createElement(UserRow_StyledButton, {
    type: 'button',
    "aria-label": 'Edit subuser',
    onClick: () => setVisible(true)
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faPencilAlt */.cNj
  }))), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'user.delete'
  }, /*#__PURE__*/react.createElement(RemoveSubuserButton, {
    subuser: subuser
  }))));
});
var UserRow_StyledGreyRowBox = (0,styled_components_browser_esm/* default */.Ay)(GreyRowBox).withConfig({
  displayName: "UserRow___StyledGreyRowBox",
  componentId: "sc-hg2wjz-0"
})({
  "marginBottom": "0.5rem"
});
var UserRow_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "UserRow___StyledDiv",
  componentId: "sc-hg2wjz-1"
})({
  "width": "2.5rem",
  "height": "2.5rem",
  "borderRadius": "9999px",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(255, 255, 255, var(--tw-bg-opacity))",
  "borderWidth": "2px",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(22, 22, 24, var(--tw-border-opacity))",
  "overflow": "hidden",
  "display": "none",
  "@media (min-width: 768px)": {
    "display": "block"
  }
});
var _StyledImg = (0,styled_components_browser_esm/* default */.Ay)("img").withConfig({
  displayName: "UserRow___StyledImg",
  componentId: "sc-hg2wjz-2"
})({
  "width": "100%",
  "height": "100%"
});
var UserRow_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "UserRow___StyledDiv2",
  componentId: "sc-hg2wjz-3"
})({
  "marginLeft": "1rem",
  "flex": "1 1 0%",
  "overflow": "hidden"
});
var UserRow_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "UserRow___StyledP",
  componentId: "sc-hg2wjz-4"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "overflow": "hidden",
  "textOverflow": "ellipsis",
  "whiteSpace": "nowrap"
});
var UserRow_StyledDiv3 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "UserRow___StyledDiv3",
  componentId: "sc-hg2wjz-5"
})({
  "marginLeft": "1rem"
});
var UserRow_StyledP2 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "UserRow___StyledP2",
  componentId: "sc-hg2wjz-6"
})({
  "fontWeight": "500",
  "textAlign": "center"
});
var UserRow_StyledFontAwesomeIcon = (0,styled_components_browser_esm/* default */.Ay)(index_es/* FontAwesomeIcon */.g).withConfig({
  displayName: "UserRow___StyledFontAwesomeIcon",
  componentId: "sc-hg2wjz-7"
})(["", ""], p => p.$_css);
var UserRow_StyledP3 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "UserRow___StyledP3",
  componentId: "sc-hg2wjz-8"
})({
  "fontSize": "0.625rem",
  "--tw-text-opacity": "1",
  "color": "rgba(68, 58, 92, var(--tw-text-opacity))",
  "textTransform": "uppercase",
  "display": "none",
  "@media (min-width: 768px)": {
    "display": "block"
  }
});
var UserRow_StyledDiv4 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "UserRow___StyledDiv4",
  componentId: "sc-hg2wjz-9"
})({
  "marginLeft": "1rem",
  "display": "none",
  "@media (min-width: 768px)": {
    "display": "block"
  }
});
var UserRow_StyledP4 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "UserRow___StyledP4",
  componentId: "sc-hg2wjz-10"
})({
  "fontWeight": "500",
  "textAlign": "center"
});
var UserRow_StyledP5 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "UserRow___StyledP5",
  componentId: "sc-hg2wjz-11"
})({
  "fontSize": "0.625rem",
  "--tw-text-opacity": "1",
  "color": "rgba(68, 58, 92, var(--tw-text-opacity))",
  "textTransform": "uppercase"
});
var UserRow_StyledButton = (0,styled_components_browser_esm/* default */.Ay)("button").withConfig({
  displayName: "UserRow___StyledButton",
  componentId: "sc-hg2wjz-12"
})({
  "display": "block",
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "padding": "0.25rem",
  "--tw-text-opacity": "1",
  "color": "rgba(68, 58, 92, var(--tw-text-opacity))",
  ":hover": {
    "--tw-text-opacity": "1",
    "color": "rgba(236, 233, 245, var(--tw-text-opacity))"
  },
  "transitionProperty": "background-color, border-color, color, fill, stroke",
  "transitionTimingFunction": "cubic-bezier(0.4, 0, 0.2, 1)",
  "transitionDuration": "150ms",
  "marginLeft": "1rem",
  "marginRight": "1rem",
  "@media (min-width: 768px)": {
    "padding": "0.5rem"
  }
});
;// ./resources/scripts/components/server/users/UsersContainer.tsx














/* harmony default export */ const UsersContainer = (() => {
  const [loading, setLoading] = (0,react.useState)(true);
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const subusers = state_server/* ServerContext */.P.useStoreState(state => state.subusers.data);
  const setSubusers = state_server/* ServerContext */.P.useStoreActions(actions => actions.subusers.setSubusers);
  const permissions = (0,easy_peasy/* useStoreState */.O$)(state => state.permissions.data);
  const getPermissions = (0,easy_peasy/* useStoreActions */.E9)(actions => actions.permissions.getPermissions);
  const {
    addError,
    clearFlashes
  } = (0,easy_peasy/* useStoreActions */.E9)(actions => actions.flashes);
  (0,react.useEffect)(() => {
    clearFlashes('users');
    getServerSubusers(uuid).then(subusers => {
      setSubusers(subusers);
      setLoading(false);
    }).catch(error => {
      console.error(error);
      addError({
        key: 'users',
        message: (0,http/* httpErrorToHuman */.Tn)(error)
      });
    });
  }, []);
  (0,react.useEffect)(() => {
    getPermissions().catch(error => {
      addError({
        key: 'users',
        message: (0,http/* httpErrorToHuman */.Tn)(error)
      });
      console.error(error);
    });
  }, []);
  if (!subusers.length && (loading || !Object.keys(permissions).length)) {
    return /*#__PURE__*/react.createElement(Spinner/* default */.A, {
      size: 'large',
      centered: true
    });
  }
  return /*#__PURE__*/react.createElement(elements_ServerContentBlock, {
    title: 'Users'
  }, /*#__PURE__*/react.createElement(UsersContainer_StyledFlashMessageRender, {
    byKey: 'users'
  }), !subusers.length ? /*#__PURE__*/react.createElement(UsersContainer_StyledP, null, "It looks like you don't have any subusers.") : subusers.map(subuser => /*#__PURE__*/react.createElement(UserRow, {
    key: subuser.uuid,
    subuser: subuser
  })), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'user.create'
  }, /*#__PURE__*/react.createElement(UsersContainer_StyledDiv, null, /*#__PURE__*/react.createElement(AddSubuserButton, null))));
});
var UsersContainer_StyledFlashMessageRender = (0,styled_components_browser_esm/* default */.Ay)(FlashMessageRender/* default */.A).withConfig({
  displayName: "UsersContainer___StyledFlashMessageRender",
  componentId: "sc-rg2v3f-0"
})({
  "marginBottom": "1rem"
});
var UsersContainer_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "UsersContainer___StyledP",
  componentId: "sc-rg2v3f-1"
})({
  "textAlign": "center",
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))"
});
var UsersContainer_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "UsersContainer___StyledDiv",
  componentId: "sc-rg2v3f-2"
})({
  "display": "flex",
  "justifyContent": "flex-end",
  "marginTop": "1.5rem"
});
// EXTERNAL MODULE: ./resources/scripts/components/elements/FormikFieldWrapper.tsx + 2 modules
var FormikFieldWrapper = __webpack_require__(9438);
// EXTERNAL MODULE: ./resources/scripts/api/transformers.ts
var transformers = __webpack_require__(6018);
;// ./resources/scripts/api/server/backups/createServerBackup.ts


/* harmony default export */ const createServerBackup = (async (uuid, params) => {
  const {
    data
  } = await http/* default */.Ay.post(`/api/client/servers/${uuid}/backups`, {
    name: params.name,
    ignored: params.ignored,
    is_locked: params.isLocked
  });
  return (0,transformers/* rawDataToServerBackup */.d0)(data);
});
;// ./resources/scripts/api/swr/getServerBackups.ts





const Context = /*#__PURE__*/(0,react.createContext)({
  page: 1,
  setPage: () => 1
});
/* harmony default export */ const getServerBackups = (() => {
  const {
    page
  } = (0,react.useContext)(Context);
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  return (0,esm/* default */.Ay)(['server:backups', uuid, page], async () => {
    const {
      data
    } = await http/* default */.Ay.get(`/api/client/servers/${uuid}/backups`, {
      params: {
        page
      }
    });
    return {
      items: (data.data || []).map(transformers/* rawDataToServerBackup */.d0),
      pagination: (0,http/* getPaginationSet */.po)(data.meta.pagination),
      backupCount: data.meta.backup_count
    };
  });
});
// EXTERNAL MODULE: ./resources/scripts/components/elements/FormikSwitch.tsx
var FormikSwitch = __webpack_require__(2084);
;// ./resources/scripts/components/server/backups/CreateBackupButton.tsx








function CreateBackupButton_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function CreateBackupButton_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? CreateBackupButton_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : CreateBackupButton_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }















const ModalContent = _ref => {
  let props = (0,esm_extends/* default */.A)({}, _ref);
  const {
    isSubmitting
  } = (0,formik_esm/* useFormikContext */.j7)();
  return /*#__PURE__*/react.createElement(Modal/* default */.A, (0,esm_extends/* default */.A)({}, props, {
    showSpinnerOverlay: isSubmitting
  }), /*#__PURE__*/react.createElement(formik_esm/* Form */.lV, null, /*#__PURE__*/react.createElement(CreateBackupButton_StyledFlashMessageRender, {
    byKey: 'backups:create'
  }), /*#__PURE__*/react.createElement(CreateBackupButton_StyledH, null, "Create server backup"), /*#__PURE__*/react.createElement(Field/* default */.A, {
    name: 'name',
    label: 'Backup name',
    description: 'If provided, the name that should be used to reference this backup.'
  }), /*#__PURE__*/react.createElement(CreateBackupButton_StyledDiv, null, /*#__PURE__*/react.createElement(FormikFieldWrapper/* default */.A, {
    name: 'ignored',
    label: 'Ignored Files & Directories',
    description: `
                            Enter the files or folders to ignore while generating this backup. Leave blank to use
                            the contents of the .pteroignore file in the root of the server directory if present.
                            Wildcard matching of files and folders is supported in addition to negating a rule by
                            prefixing the path with an exclamation point.
                        `
  }, /*#__PURE__*/react.createElement(formik_esm/* Field */.D0, {
    as: Input/* Textarea */.T,
    name: 'ignored',
    rows: 6
  }))), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'backup.delete'
  }, /*#__PURE__*/react.createElement(CreateBackupButton_StyledDiv2, null, /*#__PURE__*/react.createElement(FormikSwitch/* default */.A, {
    name: 'isLocked',
    label: 'Locked',
    description: 'Prevents this backup from being deleted until explicitly unlocked.'
  }))), /*#__PURE__*/react.createElement(CreateBackupButton_StyledDiv3, null, /*#__PURE__*/react.createElement(Button/* default */.Ay, {
    type: 'submit',
    disabled: isSubmitting
  }, "Start backup"))));
};
/* harmony default export */ const CreateBackupButton = (() => {
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const {
    clearFlashes,
    clearAndAddHttpError
  } = (0,useFlash/* default */.A)();
  const [visible, setVisible] = (0,react.useState)(false);
  const {
    mutate
  } = getServerBackups();
  (0,react.useEffect)(() => {
    clearFlashes('backups:create');
  }, [visible]);
  const submit = (values, _ref2) => {
    let {
      setSubmitting
    } = _ref2;
    clearFlashes('backups:create');
    createServerBackup(uuid, values).then(backup => {
      mutate(data => CreateBackupButton_objectSpread(CreateBackupButton_objectSpread({}, data), {}, {
        items: data.items.concat(backup),
        backupCount: data.backupCount + 1
      }), false);
      setVisible(false);
    }).catch(error => {
      clearAndAddHttpError({
        key: 'backups:create',
        error
      });
      setSubmitting(false);
    });
  };
  return /*#__PURE__*/react.createElement(react.Fragment, null, visible && /*#__PURE__*/react.createElement(formik_esm/* Formik */.l1, {
    onSubmit: submit,
    initialValues: {
      name: '',
      ignored: '',
      isLocked: false
    },
    validationSchema: (0,es/* object */.Ik)().shape({
      name: (0,es/* string */.Yj)().max(191),
      ignored: (0,es/* string */.Yj)(),
      isLocked: (0,es/* boolean */.zM)()
    })
  }, /*#__PURE__*/react.createElement(ModalContent, {
    appear: true,
    visible: visible,
    onDismissed: () => setVisible(false)
  })), /*#__PURE__*/react.createElement(CreateBackupButton_StyledButton, {
    onClick: () => setVisible(true)
  }, "Create backup"));
});
var CreateBackupButton_StyledFlashMessageRender = (0,styled_components_browser_esm/* default */.Ay)(FlashMessageRender/* default */.A).withConfig({
  displayName: "CreateBackupButton___StyledFlashMessageRender",
  componentId: "sc-da8bqw-0"
})({
  "marginBottom": "1rem"
});
var CreateBackupButton_StyledH = (0,styled_components_browser_esm/* default */.Ay)("h2").withConfig({
  displayName: "CreateBackupButton___StyledH",
  componentId: "sc-da8bqw-1"
})({
  "fontSize": "1.5rem",
  "lineHeight": "2rem",
  "marginBottom": "1.5rem"
});
var CreateBackupButton_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "CreateBackupButton___StyledDiv",
  componentId: "sc-da8bqw-2"
})({
  "marginTop": "1.5rem"
});
var CreateBackupButton_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "CreateBackupButton___StyledDiv2",
  componentId: "sc-da8bqw-3"
})({
  "marginTop": "1.5rem",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(36, 36, 39, var(--tw-bg-opacity))",
  "borderWidth": "1px",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(22, 22, 24, var(--tw-border-opacity))",
  "--tw-shadow": "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)",
  "boxShadow": "var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)",
  "padding": "1rem",
  "borderRadius": "0.25rem"
});
var CreateBackupButton_StyledDiv3 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "CreateBackupButton___StyledDiv3",
  componentId: "sc-da8bqw-4"
})({
  "display": "flex",
  "justifyContent": "flex-end",
  "marginTop": "1.5rem"
});
var CreateBackupButton_StyledButton = (0,styled_components_browser_esm/* default */.Ay)(Button/* default */.Ay).withConfig({
  displayName: "CreateBackupButton___StyledButton",
  componentId: "sc-da8bqw-5"
})({
  "width": "100%",
  "@media (min-width: 640px)": {
    "width": "auto"
  }
});
;// ./resources/scripts/components/elements/DropdownMenu.tsx




const DropdownButtonRow = /*#__PURE__*/styled_components_browser_esm/* default */.Ay.button.withConfig({
  displayName: "DropdownMenu__DropdownButtonRow",
  componentId: "sc-1ojgpy2-0"
})(["", ";transition:150ms background-color ease;&:hover{", ";}"], {
  "padding": "0.5rem",
  "display": "flex",
  "alignItems": "center",
  "borderRadius": "0.25rem",
  "width": "100%",
  "--tw-text-opacity": "1",
  "color": "rgba(201, 195, 217, var(--tw-text-opacity))"
}, props => props.danger ? {
  "--tw-text-opacity": "1",
  "color": "rgba(252, 165, 165, var(--tw-text-opacity))",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(127, 29, 29, var(--tw-bg-opacity))"
} : {
  "--tw-text-opacity": "1",
  "color": "rgba(236, 233, 245, var(--tw-text-opacity))",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(36, 36, 39, var(--tw-bg-opacity))"
});
class DropdownMenu extends react.PureComponent {
  constructor() {
    super(...arguments);
    (0,defineProperty/* default */.A)(this, "menu", /*#__PURE__*/(0,react.createRef)());
    (0,defineProperty/* default */.A)(this, "toggle", /*#__PURE__*/(0,react.createRef)());
    (0,defineProperty/* default */.A)(this, "state", {
      posX: 0,
      posY: 0,
      visible: false
    });
    (0,defineProperty/* default */.A)(this, "position", () => {
      const menu = this.menu.current;
      if (!menu) return;
      const width = menu.getBoundingClientRect().width;
      const height = menu.getBoundingClientRect().height;
      const left = Math.max(8, Math.min(this.state.posX - width, window.innerWidth - width - 8));
      const top = this.state.posY + 6 + height > window.innerHeight - 8 ? Math.max(8, this.state.posY - height - 6) : this.state.posY + 6;
      menu.style.left = `${Math.round(left)}px`;
      menu.style.top = `${Math.round(top)}px`;
    });
    (0,defineProperty/* default */.A)(this, "removeListeners", () => {
      document.removeEventListener('mousedown', this.outside, true);
      document.removeEventListener('contextmenu', this.outside, true);
      document.removeEventListener('keydown', this.keyboard);
      window.removeEventListener('resize', this.close);
      window.removeEventListener('scroll', this.scrolled, true);
    });
    (0,defineProperty/* default */.A)(this, "close", () => this.setState({
      visible: false
    }));
    (0,defineProperty/* default */.A)(this, "outside", e => {
      var _this$menu$current, _this$toggle$current;
      if (!((_this$menu$current = this.menu.current) === null || _this$menu$current === void 0 ? void 0 : _this$menu$current.contains(e.target)) && !((_this$toggle$current = this.toggle.current) === null || _this$toggle$current === void 0 ? void 0 : _this$toggle$current.contains(e.target))) this.close();
    });
    (0,defineProperty/* default */.A)(this, "scrolled", e => {
      var _this$menu$current2;
      if (!((_this$menu$current2 = this.menu.current) === null || _this$menu$current2 === void 0 ? void 0 : _this$menu$current2.contains(e.target))) this.close();
    });
    (0,defineProperty/* default */.A)(this, "keyboard", e => {
      if (e.key === 'Escape') {
        var _this$toggle$current2, _this$toggle$current3;
        this.close();
        (_this$toggle$current2 = this.toggle.current) === null || _this$toggle$current2 === void 0 ? void 0 : (_this$toggle$current3 = _this$toggle$current2.querySelector('button')) === null || _this$toggle$current3 === void 0 ? void 0 : _this$toggle$current3.focus();
      }
    });
    (0,defineProperty/* default */.A)(this, "triggerMenu", (posX, posY) => {
      var _this$toggle$current4;
      const rect = (_this$toggle$current4 = this.toggle.current) === null || _this$toggle$current4 === void 0 ? void 0 : _this$toggle$current4.getBoundingClientRect();
      this.setState(s => {
        var _ref;
        return {
          posX: posX || (rect === null || rect === void 0 ? void 0 : rect.right) || 8,
          posY: (_ref = posY !== null && posY !== void 0 ? posY : rect === null || rect === void 0 ? void 0 : rect.bottom) !== null && _ref !== void 0 ? _ref : 8,
          visible: !s.visible
        };
      });
    });
    (0,defineProperty/* default */.A)(this, "onClickHandler", e => {
      var _this$toggle$current5;
      e.preventDefault();
      e.stopPropagation();
      this.triggerMenu(e.clientX, (_this$toggle$current5 = this.toggle.current) === null || _this$toggle$current5 === void 0 ? void 0 : _this$toggle$current5.getBoundingClientRect().bottom);
    });
  }
  componentWillUnmount() {
    this.removeListeners();
  }
  componentDidUpdate(_props, before) {
    if (this.state.visible && !before.visible) {
      this.position();
      document.addEventListener('mousedown', this.outside, true);
      document.addEventListener('contextmenu', this.outside, true);
      document.addEventListener('keydown', this.keyboard);
      window.addEventListener('resize', this.close);
      window.addEventListener('scroll', this.scrolled, true);
    } else if (!this.state.visible && before.visible) this.removeListeners();
  }
  render() {
    return /*#__PURE__*/react.createElement("div", {
      ref: this.toggle
    }, this.props.renderToggle(this.onClickHandler), this.state.visible && typeof document !== 'undefined' && /*#__PURE__*/(0,react_dom.createPortal)(/*#__PURE__*/react.createElement("div", {
      className: 'bh-dropdown-menu',
      ref: this.menu,
      onClick: e => {
        e.stopPropagation();
        this.close();
      },
      style: {
        position: 'fixed',
        left: this.state.posX,
        top: this.state.posY,
        width: 192,
        maxWidth: 'calc(100vw - 16px)',
        maxHeight: 'calc(100dvh - 16px)'
      }
    }, this.props.children), document.body));
  }
}
/* harmony default export */ const elements_DropdownMenu = (DropdownMenu);
;// ./resources/scripts/api/server/backups/getBackupDownloadUrl.ts

/* harmony default export */ const getBackupDownloadUrl = ((uuid, backup) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.get(`/api/client/servers/${uuid}/backups/${backup}/download`).then(_ref => {
      let {
        data
      } = _ref;
      return resolve(data.attributes.url);
    }).catch(reject);
  });
});
;// ./resources/scripts/api/server/backups/deleteBackup.ts

/* harmony default export */ const deleteBackup = ((uuid, backup) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.delete(`/api/client/servers/${uuid}/backups/${backup}`).then(() => resolve()).catch(reject);
  });
});
;// ./resources/scripts/api/server/backups/index.ts

const restoreServerBackup = async (uuid, backup, truncate) => {
  await http/* default */.Ay.post(`/api/client/servers/${uuid}/backups/${backup}/restore`, {
    truncate
  });
};
;// ./resources/scripts/components/server/backups/BackupContextMenu.tsx














function BackupContextMenu_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function BackupContextMenu_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? BackupContextMenu_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : BackupContextMenu_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }















/* harmony default export */ const BackupContextMenu = (_ref => {
  let {
    backup
  } = _ref;
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const setServerFromState = state_server/* ServerContext */.P.useStoreActions(actions => actions.server.setServerFromState);
  const [modal, setModal] = (0,react.useState)('');
  const [loading, setLoading] = (0,react.useState)(false);
  const [truncate, setTruncate] = (0,react.useState)(false);
  const {
    clearFlashes,
    clearAndAddHttpError
  } = (0,useFlash/* default */.A)();
  const {
    mutate
  } = getServerBackups();
  const doDownload = () => {
    setLoading(true);
    clearFlashes('backups');
    getBackupDownloadUrl(uuid, backup.uuid).then(url => {
      // @ts-expect-error this is valid
      window.location = url;
    }).catch(error => {
      console.error(error);
      clearAndAddHttpError({
        key: 'backups',
        error
      });
    }).then(() => setLoading(false));
  };
  const doDeletion = () => {
    setLoading(true);
    clearFlashes('backups');
    deleteBackup(uuid, backup.uuid).then(() => mutate(data => BackupContextMenu_objectSpread(BackupContextMenu_objectSpread({}, data), {}, {
      items: data.items.filter(b => b.uuid !== backup.uuid),
      backupCount: data.backupCount - 1
    }), false)).catch(error => {
      console.error(error);
      clearAndAddHttpError({
        key: 'backups',
        error
      });
      setLoading(false);
      setModal('');
    });
  };
  const doRestorationAction = () => {
    setLoading(true);
    clearFlashes('backups');
    restoreServerBackup(uuid, backup.uuid, truncate).then(() => setServerFromState(s => BackupContextMenu_objectSpread(BackupContextMenu_objectSpread({}, s), {}, {
      status: 'restoring_backup'
    }))).catch(error => {
      console.error(error);
      clearAndAddHttpError({
        key: 'backups',
        error
      });
    }).then(() => setLoading(false)).then(() => setModal(''));
  };
  const onLockToggle = () => {
    if (backup.isLocked && modal !== 'unlock') {
      return setModal('unlock');
    }
    http/* default */.Ay.post(`/api/client/servers/${uuid}/backups/${backup.uuid}/lock`).then(() => mutate(data => BackupContextMenu_objectSpread(BackupContextMenu_objectSpread({}, data), {}, {
      items: data.items.map(b => b.uuid !== backup.uuid ? b : BackupContextMenu_objectSpread(BackupContextMenu_objectSpread({}, b), {}, {
        isLocked: !b.isLocked
      }))
    }), false)).catch(error => alert((0,http/* httpErrorToHuman */.Tn)(error))).then(() => setModal(''));
  };
  return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(dialog/* Dialog */.lG.Confirm, {
    open: modal === 'unlock',
    onClose: () => setModal(''),
    title: `Unlock "${backup.name}"`,
    onConfirmed: onLockToggle
  }, "This backup will no longer be protected from automated or accidental deletions."), /*#__PURE__*/react.createElement(dialog/* Dialog */.lG.Confirm, {
    open: modal === 'restore',
    onClose: () => setModal(''),
    confirm: 'Restore',
    title: `Restore "${backup.name}"`,
    onConfirmed: () => doRestorationAction()
  }, /*#__PURE__*/react.createElement("p", null, "Your server will be stopped. You will not be able to control the power state, access the file manager, or create additional backups until completed."), /*#__PURE__*/react.createElement(BackupContextMenu_StyledP, null, /*#__PURE__*/react.createElement(BackupContextMenu_StyledLabel, {
    htmlFor: 'restore_truncate'
  }, /*#__PURE__*/react.createElement(_StyledInput, {
    type: 'checkbox',
    id: 'restore_truncate',
    value: 'true',
    checked: truncate,
    onChange: () => setTruncate(s => !s)
  }), "Delete all files before restoring backup."))), /*#__PURE__*/react.createElement(dialog/* Dialog */.lG.Confirm, {
    title: `Delete "${backup.name}"`,
    confirm: 'Continue',
    open: modal === 'delete',
    onClose: () => setModal(''),
    onConfirmed: doDeletion
  }, "This is a permanent operation. The backup cannot be recovered once deleted."), /*#__PURE__*/react.createElement(SpinnerOverlay/* default */.A, {
    visible: loading,
    fixed: true
  }), backup.isSuccessful ? /*#__PURE__*/react.createElement(elements_DropdownMenu, {
    renderToggle: onClick => /*#__PURE__*/react.createElement(BackupContextMenu_StyledButton, {
      onClick: onClick
    }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
      icon: free_solid_svg_icons_index_es/* faEllipsisH */.vHW
    }))
  }, /*#__PURE__*/react.createElement(BackupContextMenu_StyledDiv, null, /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'backup.download'
  }, /*#__PURE__*/react.createElement(DropdownButtonRow, {
    onClick: doDownload
  }, /*#__PURE__*/react.createElement(BackupContextMenu_StyledFontAwesomeIcon, {
    fixedWidth: true,
    icon: free_solid_svg_icons_index_es/* faCloudDownloadAlt */.uqk
  }), /*#__PURE__*/react.createElement(_StyledSpan, null, "Download"))), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'backup.restore'
  }, /*#__PURE__*/react.createElement(DropdownButtonRow, {
    onClick: () => setModal('restore')
  }, /*#__PURE__*/react.createElement(_StyledFontAwesomeIcon2, {
    fixedWidth: true,
    icon: free_solid_svg_icons_index_es/* faBoxOpen */.LJS
  }), /*#__PURE__*/react.createElement(_StyledSpan2, null, "Restore"))), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'backup.delete'
  }, /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(DropdownButtonRow, {
    onClick: onLockToggle
  }, /*#__PURE__*/react.createElement(_StyledFontAwesomeIcon3, {
    fixedWidth: true,
    icon: backup.isLocked ? free_solid_svg_icons_index_es/* faUnlock */.KKb : free_solid_svg_icons_index_es/* faLock */.DW4
  }), backup.isLocked ? 'Unlock' : 'Lock'), !backup.isLocked && /*#__PURE__*/react.createElement(DropdownButtonRow, {
    danger: true,
    onClick: () => setModal('delete')
  }, /*#__PURE__*/react.createElement(_StyledFontAwesomeIcon4, {
    fixedWidth: true,
    icon: free_solid_svg_icons_index_es/* faTrashAlt */.BeE
  }), /*#__PURE__*/react.createElement(_StyledSpan3, null, "Delete")))))) : /*#__PURE__*/react.createElement(BackupContextMenu_StyledButton2, {
    onClick: () => setModal('delete')
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faTrashAlt */.BeE
  })));
});
var BackupContextMenu_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "BackupContextMenu___StyledP",
  componentId: "sc-1p494ba-0"
})({
  "marginTop": "1rem",
  "marginBottom": "-0.5rem",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(36, 36, 39, var(--tw-bg-opacity))",
  "padding": "0.75rem",
  "borderRadius": "0.25rem"
});
var BackupContextMenu_StyledLabel = (0,styled_components_browser_esm/* default */.Ay)("label").withConfig({
  displayName: "BackupContextMenu___StyledLabel",
  componentId: "sc-1p494ba-1"
})({
  "fontSize": "1rem",
  "lineHeight": "1.5rem",
  "display": "flex",
  "alignItems": "center",
  "cursor": "pointer"
});
var _StyledInput = (0,styled_components_browser_esm/* default */.Ay)(Input/* default */.A).withConfig({
  displayName: "BackupContextMenu___StyledInput",
  componentId: "sc-1p494ba-2"
})({
  "--tw-text-opacity": "1",
  "color": "rgba(239, 68, 68, var(--tw-text-opacity)) !important",
  "width": "1.25rem !important",
  "height": "1.25rem !important",
  "marginRight": "0.5rem"
});
var BackupContextMenu_StyledButton = (0,styled_components_browser_esm/* default */.Ay)("button").withConfig({
  displayName: "BackupContextMenu___StyledButton",
  componentId: "sc-1p494ba-3"
})({
  "--tw-text-opacity": "1",
  "color": "rgba(201, 195, 217, var(--tw-text-opacity))",
  "transitionProperty": "background-color, border-color, color, fill, stroke",
  "transitionTimingFunction": "cubic-bezier(0.4, 0, 0.2, 1)",
  "transitionDuration": "150ms",
  ":hover": {
    "--tw-text-opacity": "1",
    "color": "rgba(236, 233, 245, var(--tw-text-opacity))"
  },
  "padding": "0.5rem"
});
var BackupContextMenu_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "BackupContextMenu___StyledDiv",
  componentId: "sc-1p494ba-4"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem"
});
var BackupContextMenu_StyledFontAwesomeIcon = (0,styled_components_browser_esm/* default */.Ay)(index_es/* FontAwesomeIcon */.g).withConfig({
  displayName: "BackupContextMenu___StyledFontAwesomeIcon",
  componentId: "sc-1p494ba-5"
})({
  "fontSize": "0.75rem",
  "lineHeight": "1rem"
});
var _StyledSpan = (0,styled_components_browser_esm/* default */.Ay)("span").withConfig({
  displayName: "BackupContextMenu___StyledSpan",
  componentId: "sc-1p494ba-6"
})({
  "marginLeft": "0.5rem"
});
var _StyledFontAwesomeIcon2 = (0,styled_components_browser_esm/* default */.Ay)(index_es/* FontAwesomeIcon */.g).withConfig({
  displayName: "BackupContextMenu___StyledFontAwesomeIcon2",
  componentId: "sc-1p494ba-7"
})({
  "fontSize": "0.75rem",
  "lineHeight": "1rem"
});
var _StyledSpan2 = (0,styled_components_browser_esm/* default */.Ay)("span").withConfig({
  displayName: "BackupContextMenu___StyledSpan2",
  componentId: "sc-1p494ba-8"
})({
  "marginLeft": "0.5rem"
});
var _StyledFontAwesomeIcon3 = (0,styled_components_browser_esm/* default */.Ay)(index_es/* FontAwesomeIcon */.g).withConfig({
  displayName: "BackupContextMenu___StyledFontAwesomeIcon3",
  componentId: "sc-1p494ba-9"
})({
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "marginRight": "0.5rem"
});
var _StyledFontAwesomeIcon4 = (0,styled_components_browser_esm/* default */.Ay)(index_es/* FontAwesomeIcon */.g).withConfig({
  displayName: "BackupContextMenu___StyledFontAwesomeIcon4",
  componentId: "sc-1p494ba-10"
})({
  "fontSize": "0.75rem",
  "lineHeight": "1rem"
});
var _StyledSpan3 = (0,styled_components_browser_esm/* default */.Ay)("span").withConfig({
  displayName: "BackupContextMenu___StyledSpan3",
  componentId: "sc-1p494ba-11"
})({
  "marginLeft": "0.5rem"
});
var BackupContextMenu_StyledButton2 = (0,styled_components_browser_esm/* default */.Ay)("button").withConfig({
  displayName: "BackupContextMenu___StyledButton2",
  componentId: "sc-1p494ba-12"
})({
  "--tw-text-opacity": "1",
  "color": "rgba(201, 195, 217, var(--tw-text-opacity))",
  "transitionProperty": "background-color, border-color, color, fill, stroke",
  "transitionTimingFunction": "cubic-bezier(0.4, 0, 0.2, 1)",
  "transitionDuration": "150ms",
  ":hover": {
    "--tw-text-opacity": "1",
    "color": "rgba(236, 233, 245, var(--tw-text-opacity))"
  },
  "padding": "0.5rem"
});
;// ./resources/scripts/components/server/backups/BackupRow.tsx

















function BackupRow_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function BackupRow_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? BackupRow_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : BackupRow_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }












/* harmony default export */ const BackupRow = (_ref => {
  let {
    backup,
    className
  } = _ref;
  const {
    mutate
  } = getServerBackups();
  (0,useWebsocketEvent/* default */.A)(`${events/* SocketEvent */.y.BACKUP_COMPLETED}:${backup.uuid}`, data => {
    try {
      const parsed = JSON.parse(data);
      mutate(data => BackupRow_objectSpread(BackupRow_objectSpread({}, data), {}, {
        items: data.items.map(b => b.uuid !== backup.uuid ? b : BackupRow_objectSpread(BackupRow_objectSpread({}, b), {}, {
          isSuccessful: parsed.is_successful || true,
          checksum: (parsed.checksum_type || '') + ':' + (parsed.checksum || ''),
          bytes: parsed.file_size || 0,
          completedAt: new Date()
        }))
      }), false);
    } catch (e) {
      console.warn(e);
    }
  });
  return /*#__PURE__*/react.createElement(BackupRow_StyledGreyRowBox, {
    className: className
  }, /*#__PURE__*/react.createElement(BackupRow_StyledDiv, null, /*#__PURE__*/react.createElement(BackupRow_StyledDiv2, null, backup.completedAt !== null ? backup.isLocked ? /*#__PURE__*/react.createElement(BackupRow_StyledFontAwesomeIcon, {
    icon: free_solid_svg_icons_index_es/* faLock */.DW4
  }) : /*#__PURE__*/react.createElement(BackupRow_StyledFontAwesomeIcon2, {
    icon: free_solid_svg_icons_index_es/* faArchive */.Oh6
  }) : /*#__PURE__*/react.createElement(Spinner/* default */.A, {
    size: 'small'
  })), /*#__PURE__*/react.createElement(BackupRow_StyledDiv3, null, /*#__PURE__*/react.createElement(BackupRow_StyledDiv4, null, backup.completedAt !== null && !backup.isSuccessful && /*#__PURE__*/react.createElement(BackupRow_StyledSpan, null, "Failed"), /*#__PURE__*/react.createElement(BackupRow_StyledP, null, backup.name), backup.completedAt !== null && backup.isSuccessful && /*#__PURE__*/react.createElement(BackupRow_StyledSpan2, null, (0,formatters/* bytesToString */.A)(backup.bytes))), /*#__PURE__*/react.createElement(BackupRow_StyledP2, null, backup.checksum))), /*#__PURE__*/react.createElement(BackupRow_StyledDiv5, null, /*#__PURE__*/react.createElement(BackupRow_StyledP3, {
    title: (0,date_fns_esm/* format */.GPZ)(backup.createdAt, 'ddd, MMMM do, yyyy HH:mm:ss')
  }, (0,date_fns_esm/* formatDistanceToNow */.mor)(backup.createdAt, {
    includeSeconds: true,
    addSuffix: true
  })), /*#__PURE__*/react.createElement(BackupRow_StyledP4, null, "Created")), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: ['backup.download', 'backup.restore', 'backup.delete'],
    matchAny: true
  }, /*#__PURE__*/react.createElement(BackupRow_StyledDiv6, {
    style: {
      marginRight: '-0.5rem'
    }
  }, !backup.completedAt ? /*#__PURE__*/react.createElement(BackupRow_StyledDiv7, null, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faEllipsisH */.vHW
  })) : /*#__PURE__*/react.createElement(BackupContextMenu, {
    backup: backup
  }))));
});
var BackupRow_StyledGreyRowBox = (0,styled_components_browser_esm/* default */.Ay)(GreyRowBox).withConfig({
  displayName: "BackupRow___StyledGreyRowBox",
  componentId: "sc-1lzi0pw-0"
})({
  "flexWrap": "wrap",
  "alignItems": "center",
  "@media (min-width: 768px)": {
    "flexWrap": "nowrap"
  }
});
var BackupRow_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "BackupRow___StyledDiv",
  componentId: "sc-1lzi0pw-1"
})({
  "display": "flex",
  "alignItems": "center",
  "overflow": "hidden",
  "textOverflow": "ellipsis",
  "whiteSpace": "nowrap",
  "width": "100%",
  "@media (min-width: 768px)": {
    "flex": "1 1 0%"
  }
});
var BackupRow_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "BackupRow___StyledDiv2",
  componentId: "sc-1lzi0pw-2"
})({
  "marginRight": "1rem"
});
var BackupRow_StyledFontAwesomeIcon = (0,styled_components_browser_esm/* default */.Ay)(index_es/* FontAwesomeIcon */.g).withConfig({
  displayName: "BackupRow___StyledFontAwesomeIcon",
  componentId: "sc-1lzi0pw-3"
})({
  "--tw-text-opacity": "1",
  "color": "rgba(245, 158, 11, var(--tw-text-opacity))"
});
var BackupRow_StyledFontAwesomeIcon2 = (0,styled_components_browser_esm/* default */.Ay)(index_es/* FontAwesomeIcon */.g).withConfig({
  displayName: "BackupRow___StyledFontAwesomeIcon2",
  componentId: "sc-1lzi0pw-4"
})({
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))"
});
var BackupRow_StyledDiv3 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "BackupRow___StyledDiv3",
  componentId: "sc-1lzi0pw-5"
})({
  "display": "flex",
  "flexDirection": "column",
  "overflow": "hidden",
  "textOverflow": "ellipsis",
  "whiteSpace": "nowrap"
});
var BackupRow_StyledDiv4 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "BackupRow___StyledDiv4",
  componentId: "sc-1lzi0pw-6"
})({
  "display": "flex",
  "alignItems": "center",
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "marginBottom": "0.25rem"
});
var BackupRow_StyledSpan = (0,styled_components_browser_esm/* default */.Ay)("span").withConfig({
  displayName: "BackupRow___StyledSpan",
  componentId: "sc-1lzi0pw-7"
})({
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(239, 68, 68, var(--tw-bg-opacity))",
  "paddingTop": "1px",
  "paddingBottom": "1px",
  "paddingLeft": "0.5rem",
  "paddingRight": "0.5rem",
  "borderRadius": "9999px",
  "--tw-text-opacity": "1",
  "color": "rgba(255, 255, 255, var(--tw-text-opacity))",
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "textTransform": "uppercase",
  "borderWidth": "1px",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(220, 38, 38, var(--tw-border-opacity))",
  "marginRight": "0.5rem"
});
var BackupRow_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "BackupRow___StyledP",
  componentId: "sc-1lzi0pw-8"
})({
  "overflowWrap": "break-word",
  "overflow": "hidden",
  "textOverflow": "ellipsis",
  "whiteSpace": "nowrap"
});
var BackupRow_StyledSpan2 = (0,styled_components_browser_esm/* default */.Ay)("span").withConfig({
  displayName: "BackupRow___StyledSpan2",
  componentId: "sc-1lzi0pw-9"
})({
  "marginLeft": "0.75rem",
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))",
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "fontWeight": "200",
  "display": "none",
  "@media (min-width: 640px)": {
    "display": "inline"
  }
});
var BackupRow_StyledP2 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "BackupRow___StyledP2",
  componentId: "sc-1lzi0pw-10"
})({
  "marginTop": "0.25rem",
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(121, 110, 148, var(--tw-text-opacity))",
  "fontFamily": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace",
  "overflow": "hidden",
  "textOverflow": "ellipsis",
  "whiteSpace": "nowrap",
  "@media (min-width: 768px)": {
    "marginTop": "0px"
  }
});
var BackupRow_StyledDiv5 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "BackupRow___StyledDiv5",
  componentId: "sc-1lzi0pw-11"
})({
  "flex": "1 1 0%",
  "marginTop": "1rem",
  "@media (min-width: 768px)": {
    "flex": "none",
    "width": "12rem",
    "marginTop": "0px",
    "marginLeft": "2rem",
    "textAlign": "center"
  }
});
var BackupRow_StyledP3 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "BackupRow___StyledP3",
  componentId: "sc-1lzi0pw-12"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem"
});
var BackupRow_StyledP4 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "BackupRow___StyledP4",
  componentId: "sc-1lzi0pw-13"
})({
  "fontSize": "0.625rem",
  "--tw-text-opacity": "1",
  "color": "rgba(68, 58, 92, var(--tw-text-opacity))",
  "textTransform": "uppercase",
  "marginTop": "0.25rem"
});
var BackupRow_StyledDiv6 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "BackupRow___StyledDiv6",
  componentId: "sc-1lzi0pw-14"
})({
  "marginTop": "1rem",
  "marginLeft": "1.5rem",
  "@media (min-width: 768px)": {
    "marginTop": "0px"
  }
});
var BackupRow_StyledDiv7 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "BackupRow___StyledDiv7",
  componentId: "sc-1lzi0pw-15"
})({
  "padding": "0.5rem",
  "visibility": "hidden"
});
// EXTERNAL MODULE: ./resources/scripts/components/elements/Pagination.tsx
var Pagination = __webpack_require__(1898);
;// ./resources/scripts/components/server/backups/BackupContainer.tsx


















const BackupContainer = () => {
  const {
    page,
    setPage
  } = (0,react.useContext)(Context);
  const {
    clearFlashes,
    clearAndAddHttpError
  } = (0,useFlash/* default */.A)();
  const {
    data: backups,
    error,
    isValidating
  } = getServerBackups();
  const backupLimit = state_server/* ServerContext */.P.useStoreState(state => state.server.data.featureLimits.backups);
  (0,react.useEffect)(() => {
    if (!error) {
      clearFlashes('backups');
      return;
    }
    clearAndAddHttpError({
      error,
      key: 'backups'
    });
  }, [error]);
  if (!backups || error && isValidating) {
    return /*#__PURE__*/react.createElement(Spinner/* default */.A, {
      size: 'large',
      centered: true
    });
  }
  return /*#__PURE__*/react.createElement(elements_ServerContentBlock, {
    title: 'Backups'
  }, /*#__PURE__*/react.createElement(BackupContainer_StyledFlashMessageRender, {
    byKey: 'backups'
  }), /*#__PURE__*/react.createElement(Pagination/* default */.A, {
    data: backups,
    onPageSelect: setPage
  }, _ref => {
    let {
      items
    } = _ref;
    return !items.length ?
    // Don't show any error messages if the server has no backups and the user cannot
    // create additional ones for the server.
    !backupLimit ? null : /*#__PURE__*/react.createElement(BackupContainer_StyledP, null, page > 1 ? "Looks like we've run out of backups to show you, try going back a page." : 'It looks like there are no backups currently stored for this server.') : items.map((backup, index) => /*#__PURE__*/react.createElement(_StyledBackupRow, {
      key: backup.uuid,
      backup: backup,
      $_css: index > 0 ? {
        "marginTop": "0.5rem"
      } : undefined
    }));
  }), backupLimit === 0 && /*#__PURE__*/react.createElement(BackupContainer_StyledP2, null, "Backups cannot be created for this server because the backup limit is set to 0."), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'backup.create'
  }, /*#__PURE__*/react.createElement(BackupContainer_StyledDiv, null, backupLimit > 0 && backups.backupCount > 0 && /*#__PURE__*/react.createElement(BackupContainer_StyledP3, null, backups.backupCount, " of ", backupLimit, " backups have been created for this server."), backupLimit > 0 && backupLimit > backups.backupCount && /*#__PURE__*/react.createElement(_StyledCreateBackupButton, null))));
};
/* harmony default export */ const backups_BackupContainer = (() => {
  const [page, setPage] = (0,react.useState)(1);
  return /*#__PURE__*/react.createElement(Context.Provider, {
    value: {
      page,
      setPage
    }
  }, /*#__PURE__*/react.createElement(BackupContainer, null));
});
var BackupContainer_StyledFlashMessageRender = (0,styled_components_browser_esm/* default */.Ay)(FlashMessageRender/* default */.A).withConfig({
  displayName: "BackupContainer___StyledFlashMessageRender",
  componentId: "sc-1vjo0fh-0"
})({
  "marginBottom": "1rem"
});
var BackupContainer_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "BackupContainer___StyledP",
  componentId: "sc-1vjo0fh-1"
})({
  "textAlign": "center",
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))"
});
var _StyledBackupRow = (0,styled_components_browser_esm/* default */.Ay)(BackupRow).withConfig({
  displayName: "BackupContainer___StyledBackupRow",
  componentId: "sc-1vjo0fh-2"
})(["", ""], p => p.$_css);
var BackupContainer_StyledP2 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "BackupContainer___StyledP2",
  componentId: "sc-1vjo0fh-3"
})({
  "textAlign": "center",
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))"
});
var BackupContainer_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "BackupContainer___StyledDiv",
  componentId: "sc-1vjo0fh-4"
})({
  "marginTop": "1.5rem",
  "alignItems": "center",
  "justifyContent": "flex-end",
  "@media (min-width: 640px)": {
    "display": "flex"
  }
});
var BackupContainer_StyledP3 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "BackupContainer___StyledP3",
  componentId: "sc-1vjo0fh-5"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))",
  "marginBottom": "1rem",
  "@media (min-width: 640px)": {
    "marginRight": "1.5rem",
    "marginBottom": "0px"
  }
});
var _StyledCreateBackupButton = (0,styled_components_browser_esm/* default */.Ay)(CreateBackupButton).withConfig({
  displayName: "BackupContainer___StyledCreateBackupButton",
  componentId: "sc-1vjo0fh-6"
})({
  "width": "100%",
  "@media (min-width: 640px)": {
    "width": "auto"
  }
});
// EXTERNAL MODULE: ./resources/scripts/components/elements/InputSpinner.tsx
var InputSpinner = __webpack_require__(9825);
;// ./resources/scripts/api/server/network/setServerAllocationNotes.ts


/* harmony default export */ const setServerAllocationNotes = (async (uuid, id, notes) => {
  const {
    data
  } = await http/* default */.Ay.post(`/api/client/servers/${uuid}/network/allocations/${id}`, {
    notes
  });
  return (0,transformers/* rawDataToServerAllocation */.bH)(data);
});
// EXTERNAL MODULE: ./resources/scripts/components/elements/Icon.tsx
var Icon = __webpack_require__(7393);
;// ./resources/scripts/api/server/network/deleteServerAllocation.ts

/* harmony default export */ const deleteServerAllocation = (async (uuid, id) => await http/* default */.Ay.delete(`/api/client/servers/${uuid}/network/allocations/${id}`));
;// ./resources/scripts/api/swr/getServerAllocations.ts




/* harmony default export */ const getServerAllocations = (() => {
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  return (0,esm/* default */.Ay)(['server:allocations', uuid], async () => {
    const {
      data
    } = await http/* default */.Ay.get(`/api/client/servers/${uuid}/network/allocations`);
    return (data.data || []).map(transformers/* rawDataToServerAllocation */.bH);
  }, {
    revalidateOnFocus: false,
    revalidateOnMount: false
  });
});
;// ./resources/scripts/components/server/network/DeleteAllocationButton.tsx


function DeleteAllocationButton_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function DeleteAllocationButton_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? DeleteAllocationButton_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : DeleteAllocationButton_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }









const DeleteAllocationButton = _ref => {
  let {
    allocation
  } = _ref;
  const [confirm, setConfirm] = (0,react.useState)(false);
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const setServerFromState = state_server/* ServerContext */.P.useStoreActions(actions => actions.server.setServerFromState);
  const {
    mutate
  } = getServerAllocations();
  const {
    clearFlashes,
    clearAndAddHttpError
  } = (0,useFlash/* useFlashKey */.H)('server:network');
  const deleteAllocation = () => {
    clearFlashes();
    mutate(data => data === null || data === void 0 ? void 0 : data.filter(a => a.id !== allocation), false);
    setServerFromState(s => DeleteAllocationButton_objectSpread(DeleteAllocationButton_objectSpread({}, s), {}, {
      allocations: s.allocations.filter(a => a.id !== allocation)
    }));
    deleteServerAllocation(uuid, allocation).catch(error => {
      clearAndAddHttpError(error);
      mutate();
    });
  };
  return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(dialog/* Dialog */.lG.Confirm, {
    open: confirm,
    onClose: () => setConfirm(false),
    title: 'Remove Allocation',
    confirm: 'Delete',
    onConfirmed: deleteAllocation
  }, "This allocation will be immediately removed from your server."), /*#__PURE__*/react.createElement(elements_button/* Button */.$.Danger, {
    variant: elements_button/* Button */.$.Variants.Secondary,
    size: elements_button/* Button */.$.Sizes.Small,
    shape: elements_button/* Button */.$.Shapes.IconSquare,
    type: 'button',
    onClick: () => setConfirm(true)
  }, /*#__PURE__*/react.createElement(_StyledIcon, {
    icon: free_solid_svg_icons_index_es/* faTrashAlt */.BeE
  })));
};
/* harmony default export */ const network_DeleteAllocationButton = (DeleteAllocationButton);
var _StyledIcon = (0,styled_components_browser_esm/* default */.Ay)(Icon/* default */.A).withConfig({
  displayName: "DeleteAllocationButton___StyledIcon",
  componentId: "sc-gh508q-0"
})({
  "width": "0.75rem",
  "height": "auto"
});
;// ./resources/scripts/api/server/network/setPrimaryServerAllocation.ts


/* harmony default export */ const setPrimaryServerAllocation = (async (uuid, id) => {
  const {
    data
  } = await http/* default */.Ay.post(`/api/client/servers/${uuid}/network/allocations/${id}/primary`);
  return (0,transformers/* rawDataToServerAllocation */.bH)(data);
});
;// ./resources/scripts/components/elements/Code.tsx


/* harmony default export */ const Code = (_ref => {
  let {
    dark,
    className,
    children
  } = _ref;
  return /*#__PURE__*/react.createElement("code", {
    className: classnames_default()('font-mono text-sm px-2 py-1 inline-block rounded', className, {
      'bg-neutral-700': !dark,
      'bg-neutral-900 text-gray-100': dark
    })
  }, children);
});
;// ./resources/scripts/components/server/network/AllocationRow.tsx


function AllocationRow_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function AllocationRow_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? AllocationRow_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : AllocationRow_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }



















const AllocationRow_Label = /*#__PURE__*/styled_components_browser_esm/* default */.Ay.label.withConfig({
  displayName: "AllocationRow__Label",
  componentId: "sc-yy3pdt-0"
})(["", ""], {
  "textTransform": "uppercase",
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "marginTop": "0.25rem",
  "--tw-text-opacity": "1",
  "color": "rgba(121, 110, 148, var(--tw-text-opacity))",
  "display": "block",
  "paddingLeft": "0.25rem",
  "paddingRight": "0.25rem",
  "userSelect": "none",
  "transitionProperty": "background-color, border-color, color, fill, stroke",
  "transitionTimingFunction": "cubic-bezier(0.4, 0, 0.2, 1)",
  "transitionDuration": "150ms"
});
const AllocationRow = _ref => {
  let {
    allocation
  } = _ref;
  const [loading, setLoading] = (0,react.useState)(false);
  const {
    clearFlashes,
    clearAndAddHttpError
  } = (0,useFlash/* useFlashKey */.H)('server:network');
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const {
    mutate
  } = getServerAllocations();
  const onNotesChanged = (0,react.useCallback)((id, notes) => {
    mutate(data => data === null || data === void 0 ? void 0 : data.map(a => a.id === id ? AllocationRow_objectSpread(AllocationRow_objectSpread({}, a), {}, {
      notes
    }) : a), false);
  }, []);
  const setAllocationNotes = (0,debounce.debounce)(notes => {
    setLoading(true);
    clearFlashes();
    setServerAllocationNotes(uuid, allocation.id, notes).then(() => onNotesChanged(allocation.id, notes)).catch(error => clearAndAddHttpError(error)).then(() => setLoading(false));
  }, 750);
  const setPrimaryAllocation = () => {
    clearFlashes();
    mutate(data => data === null || data === void 0 ? void 0 : data.map(a => AllocationRow_objectSpread(AllocationRow_objectSpread({}, a), {}, {
      isDefault: a.id === allocation.id
    })), false);
    setPrimaryServerAllocation(uuid, allocation.id).catch(error => {
      clearAndAddHttpError(error);
      mutate();
    });
  };
  return /*#__PURE__*/react.createElement(GreyRowBox, {
    $hoverable: false,
    className: 'flex-wrap md:flex-nowrap mt-2'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'flex items-center w-full md:w-auto'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'pl-4 pr-6 text-neutral-400'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faNetworkWired */.Ni$
  })), /*#__PURE__*/react.createElement("div", {
    className: 'mr-4 flex-1 md:w-40'
  }, allocation.alias ? /*#__PURE__*/react.createElement(elements_CopyOnClick, {
    text: allocation.alias
  }, /*#__PURE__*/react.createElement(Code, {
    dark: true,
    className: 'w-40 truncate'
  }, allocation.alias)) : /*#__PURE__*/react.createElement(elements_CopyOnClick, {
    text: (0,formatters.ip)(allocation.ip)
  }, /*#__PURE__*/react.createElement(Code, {
    dark: true
  }, (0,formatters.ip)(allocation.ip))), /*#__PURE__*/react.createElement(AllocationRow_Label, null, allocation.alias ? 'Hostname' : 'IP Address')), /*#__PURE__*/react.createElement("div", {
    className: 'w-16 md:w-24 overflow-hidden'
  }, /*#__PURE__*/react.createElement(Code, {
    dark: true
  }, allocation.port), /*#__PURE__*/react.createElement(AllocationRow_Label, null, "Port"))), /*#__PURE__*/react.createElement("div", {
    className: 'mt-4 w-full md:mt-0 md:flex-1 md:w-auto'
  }, /*#__PURE__*/react.createElement(InputSpinner/* default */.A, {
    visible: loading
  }, /*#__PURE__*/react.createElement(Input/* Textarea */.T, {
    className: 'bg-neutral-800 hover:border-neutral-600 border-transparent',
    placeholder: 'Notes',
    defaultValue: allocation.notes || undefined,
    onChange: e => setAllocationNotes(e.currentTarget.value)
  }))), /*#__PURE__*/react.createElement("div", {
    className: 'flex justify-end space-x-4 mt-4 w-full md:mt-0 md:w-48'
  }, allocation.isDefault ? /*#__PURE__*/react.createElement(elements_button/* Button */.$, {
    size: elements_button/* Button */.$.Sizes.Small,
    className: '!text-gray-50 !bg-blue-600',
    disabled: true
  }, "Primary") : /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'allocation.delete'
  }, /*#__PURE__*/react.createElement(network_DeleteAllocationButton, {
    allocation: allocation.id
  })), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'allocation.update'
  }, /*#__PURE__*/react.createElement(elements_button/* Button */.$.Text, {
    size: elements_button/* Button */.$.Sizes.Small,
    onClick: setPrimaryAllocation
  }, "Make Primary")))));
};
/* harmony default export */ const network_AllocationRow = (/*#__PURE__*/(0,react.memo)(AllocationRow, (react_fast_compare_default())));
;// ./resources/scripts/api/server/network/createServerAllocation.ts


/* harmony default export */ const createServerAllocation = (async uuid => {
  const {
    data
  } = await http/* default */.Ay.post(`/api/client/servers/${uuid}/network/allocations`);
  return (0,transformers/* rawDataToServerAllocation */.bH)(data);
});
// EXTERNAL MODULE: ./resources/scripts/plugins/useDeepCompareEffect.ts
var useDeepCompareEffect = __webpack_require__(8419);
;// ./resources/scripts/components/server/network/NetworkContainer.tsx




function NetworkContainer_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function NetworkContainer_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? NetworkContainer_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : NetworkContainer_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }













const NetworkContainer = () => {
  const [loading, setLoading] = (0,react.useState)(false);
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const allocationLimit = state_server/* ServerContext */.P.useStoreState(state => state.server.data.featureLimits.allocations);
  const allocations = state_server/* ServerContext */.P.useStoreState(state => state.server.data.allocations, (react_fast_compare_default()));
  const setServerFromState = state_server/* ServerContext */.P.useStoreActions(actions => actions.server.setServerFromState);
  const {
    clearFlashes,
    clearAndAddHttpError
  } = (0,useFlash/* useFlashKey */.H)('server:network');
  const {
    data,
    error,
    mutate
  } = getServerAllocations();
  (0,react.useEffect)(() => {
    mutate(allocations);
  }, []);
  (0,react.useEffect)(() => {
    clearAndAddHttpError(error);
  }, [error]);
  (0,useDeepCompareEffect/* useDeepCompareEffect */.I)(() => {
    if (!data) return;
    setServerFromState(state => NetworkContainer_objectSpread(NetworkContainer_objectSpread({}, state), {}, {
      allocations: data
    }));
  }, [data]);
  const onCreateAllocation = () => {
    clearFlashes();
    setLoading(true);
    createServerAllocation(uuid).then(allocation => {
      setServerFromState(s => NetworkContainer_objectSpread(NetworkContainer_objectSpread({}, s), {}, {
        allocations: s.allocations.concat(allocation)
      }));
      return mutate(data === null || data === void 0 ? void 0 : data.concat(allocation), false);
    }).catch(error => clearAndAddHttpError(error)).then(() => setLoading(false));
  };
  return /*#__PURE__*/react.createElement(elements_ServerContentBlock, {
    showFlashKey: 'server:network',
    title: 'Network'
  }, !data ? /*#__PURE__*/react.createElement(Spinner/* default */.A, {
    size: 'large',
    centered: true
  }) : /*#__PURE__*/react.createElement(react.Fragment, null, data.map(allocation => /*#__PURE__*/react.createElement(network_AllocationRow, {
    key: `${allocation.ip}:${allocation.port}`,
    allocation: allocation
  })), allocationLimit > 0 && /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'allocation.create'
  }, /*#__PURE__*/react.createElement(SpinnerOverlay/* default */.A, {
    visible: loading
  }), /*#__PURE__*/react.createElement(NetworkContainer_StyledDiv, null, /*#__PURE__*/react.createElement(NetworkContainer_StyledP, null, "You are currently using ", data.length, " of ", allocationLimit, " allowed allocations for this server."), allocationLimit > data.length && /*#__PURE__*/react.createElement(NetworkContainer_StyledButton, {
    color: 'primary',
    onClick: onCreateAllocation
  }, "Create Allocation")))));
};
/* harmony default export */ const network_NetworkContainer = (NetworkContainer);
var NetworkContainer_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "NetworkContainer___StyledDiv",
  componentId: "sc-1covx0t-0"
})({
  "marginTop": "1.5rem",
  "alignItems": "center",
  "justifyContent": "flex-end",
  "@media (min-width: 640px)": {
    "display": "flex"
  }
});
var NetworkContainer_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "NetworkContainer___StyledP",
  componentId: "sc-1covx0t-1"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))",
  "marginBottom": "1rem",
  "@media (min-width: 640px)": {
    "marginRight": "1.5rem",
    "marginBottom": "0px"
  }
});
var NetworkContainer_StyledButton = (0,styled_components_browser_esm/* default */.Ay)(Button/* default */.Ay).withConfig({
  displayName: "NetworkContainer___StyledButton",
  componentId: "sc-1covx0t-2"
})({
  "width": "100%",
  "@media (min-width: 640px)": {
    "width": "auto"
  }
});
// EXTERNAL MODULE: ./resources/scripts/components/elements/Switch.tsx
var Switch = __webpack_require__(3246);
// EXTERNAL MODULE: ./resources/scripts/api/server/updateStartupVariable.ts
var updateStartupVariable = __webpack_require__(7952);
// EXTERNAL MODULE: ./resources/scripts/api/swr/getServerStartup.ts
var getServerStartup = __webpack_require__(1071);
// EXTERNAL MODULE: ./resources/scripts/components/elements/Select.tsx
var Select = __webpack_require__(4254);
;// ./resources/scripts/components/server/startup/VariableBox.tsx

function VariableBox_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function VariableBox_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? VariableBox_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : VariableBox_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }














const VariableBox = _ref => {
  var _variable$rules$find, _variable$serverValue, _variable$serverValue2;
  let {
    variable
  } = _ref;
  const FLASH_KEY = `server:startup:${variable.envVariable}`;
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const [loading, setLoading] = (0,react.useState)(false);
  const [canEdit] = (0,usePermissions/* usePermissions */.S)(['startup.update']);
  const {
    clearFlashes,
    clearAndAddHttpError
  } = (0,useFlash/* default */.A)();
  const {
    mutate
  } = (0,getServerStartup/* default */.A)(uuid);
  const setVariableValue = (0,debounce.debounce)(value => {
    setLoading(true);
    clearFlashes(FLASH_KEY);
    (0,updateStartupVariable/* default */.A)(uuid, variable.envVariable, value).then(_ref2 => {
      let [response, invocation] = _ref2;
      return mutate(data => VariableBox_objectSpread(VariableBox_objectSpread({}, data), {}, {
        invocation,
        variables: (data.variables || []).map(v => v.envVariable === response.envVariable ? response : v)
      }), false);
    }).catch(error => {
      console.error(error);
      clearAndAddHttpError({
        error,
        key: FLASH_KEY
      });
    }).then(() => setLoading(false));
  }, 500);
  const useSwitch = variable.rules.some(v => v === 'boolean' || v === 'in:0,1' || v === 'in:1,0' || v === 'in:true,false' || v === 'in:false,true');
  const isStringSwitch = variable.rules.some(v => v === 'string');
  const selectValues = ((_variable$rules$find = variable.rules.find(v => v.startsWith('in:'))) === null || _variable$rules$find === void 0 ? void 0 : _variable$rules$find.split(',')) || [];
  return /*#__PURE__*/react.createElement(elements_TitledGreyBox, {
    title: /*#__PURE__*/react.createElement("p", {
      className: "text-sm uppercase"
    }, !variable.isEditable && /*#__PURE__*/react.createElement("span", {
      className: "bg-neutral-700 text-xs py-1 px-2 rounded-full mr-2 mb-1"
    }, "Read Only"), variable.name)
  }, /*#__PURE__*/react.createElement(FlashMessageRender/* default */.A, {
    byKey: FLASH_KEY,
    className: "mb-2 md:mb-4"
  }), /*#__PURE__*/react.createElement(InputSpinner/* default */.A, {
    visible: loading
  }, useSwitch ? /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(Switch/* default */.A, {
    readOnly: !canEdit || !variable.isEditable,
    name: variable.envVariable,
    defaultChecked: isStringSwitch ? variable.serverValue === 'true' : variable.serverValue === '1',
    onChange: () => {
      if (canEdit && variable.isEditable) {
        if (isStringSwitch) {
          setVariableValue(variable.serverValue === 'true' ? 'false' : 'true');
        } else {
          setVariableValue(variable.serverValue === '1' ? '0' : '1');
        }
      }
    }
  })) : /*#__PURE__*/react.createElement(react.Fragment, null, selectValues.length > 0 ? /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(Select/* default */.A, {
    onChange: e => setVariableValue(e.target.value),
    name: variable.envVariable,
    defaultValue: (_variable$serverValue = variable.serverValue) !== null && _variable$serverValue !== void 0 ? _variable$serverValue : variable.defaultValue,
    disabled: !canEdit || !variable.isEditable
  }, selectValues.map(selectValue => /*#__PURE__*/react.createElement("option", {
    key: selectValue.replace('in:', ''),
    value: selectValue.replace('in:', '')
  }, selectValue.replace('in:', ''))))) : /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(Input/* default */.A, {
    onKeyUp: e => {
      if (canEdit && variable.isEditable) {
        setVariableValue(e.currentTarget.value);
      }
    },
    readOnly: !canEdit || !variable.isEditable,
    name: variable.envVariable,
    defaultValue: (_variable$serverValue2 = variable.serverValue) !== null && _variable$serverValue2 !== void 0 ? _variable$serverValue2 : '',
    placeholder: variable.defaultValue
  })))), /*#__PURE__*/react.createElement("p", {
    className: "mt-1 text-xs text-neutral-300"
  }, variable.description));
};
/* harmony default export */ const startup_VariableBox = (/*#__PURE__*/(0,react.memo)(VariableBox, (react_fast_compare_default())));
// EXTERNAL MODULE: ./resources/scripts/components/elements/ScreenBlock.tsx
var ScreenBlock = __webpack_require__(5859);
// EXTERNAL MODULE: ./resources/scripts/api/server/setSelectedDockerImage.ts
var setSelectedDockerImage = __webpack_require__(766);
;// ./resources/scripts/components/server/startup/StartupCommandEditor.tsx



function StartupCommandEditor(_ref) {
  let {
    uuid,
    refresh
  } = _ref;
  const [allowed] = (0,usePermissions/* usePermissions */.S)('startup.update');
  const [command, setCommand] = (0,react.useState)('');
  const [original, setOriginal] = (0,react.useState)('');
  const [ready, setReady] = (0,react.useState)(false);
  const [busy, setBusy] = (0,react.useState)(false);
  const [error, setError] = (0,react.useState)('');
  const [message, setMessage] = (0,react.useState)('');
  (0,react.useEffect)(() => {
    let active = true;
    http/* default */.Ay.get(`/api/client/servers/${uuid}/startup`).then(_ref2 => {
      let {
        data
      } = _ref2;
      if (active) {
        setCommand(data.meta.raw_startup_command);
        setOriginal(data.meta.raw_startup_command);
        setReady(true);
      }
    }).catch(e => {
      if (active) setError((0,http/* httpErrorToHuman */.Tn)(e));
    });
    return () => {
      active = false;
    };
  }, [uuid]);
  const save = function () {
    let reset = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
    setBusy(true);
    setError('');
    setMessage('');
    http/* default */.Ay.put(`/api/client/servers/${uuid}/startup/command`, reset ? {
      reset: true
    } : {
      command
    }).then(_ref3 => {
      let {
        data
      } = _ref3;
      setCommand(data.raw_startup_command);
      setOriginal(data.raw_startup_command);
      setMessage('Saved. The command takes effect on the next server restart.');
      refresh();
    }).catch(e => setError((0,http/* httpErrorToHuman */.Tn)(e))).finally(() => setBusy(false));
  };
  if (!allowed) return null;
  return /*#__PURE__*/react.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/react.createElement("label", {
    htmlFor: 'custom-startup-command'
  }, "Custom startup command"), /*#__PURE__*/react.createElement("textarea", {
    id: 'custom-startup-command',
    value: command,
    disabled: !ready || busy,
    maxLength: 10000,
    onChange: e => {
      setCommand(e.target.value);
      setMessage('');
    },
    rows: 6,
    style: {
      width: '100%',
      marginTop: 8,
      padding: 12,
      fontFamily: 'monospace',
      fontSize: 12,
      resize: 'vertical',
      background: '#09090b',
      color: '#e4e4e7',
      border: '1px solid #303034',
      borderRadius: 6
    }
  }), /*#__PURE__*/react.createElement("p", {
    style: {
      fontSize: 12,
      marginTop: 8
    }
  }, "Use the container environment variables, for example ${STARTUP_FILE}. Python dependencies must be listed in your requirements file or Extra Python Packages."), /*#__PURE__*/react.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      marginTop: 12
    }
  }, /*#__PURE__*/react.createElement("button", {
    type: 'button',
    className: 'bh-button bh-primary',
    disabled: !ready || busy || !command.trim() || command === original,
    onClick: () => save()
  }, busy ? 'Saving…' : 'Save command'), /*#__PURE__*/react.createElement("button", {
    type: 'button',
    className: 'bh-button',
    disabled: !ready || busy,
    onClick: () => save(true)
  }, "Reset to Egg default")), error && /*#__PURE__*/react.createElement("p", {
    className: 'bh-error',
    role: 'alert'
  }, error), message && /*#__PURE__*/react.createElement("p", {
    role: 'status',
    style: {
      marginTop: 10,
      fontSize: 12
    }
  }, message));
}
;// ./resources/scripts/components/server/startup/StartupContainer.tsx










function StartupContainer_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function StartupContainer_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? StartupContainer_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : StartupContainer_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }

















const StartupContainer = () => {
  const [loading, setLoading] = (0,react.useState)(false);
  const {
    clearFlashes,
    clearAndAddHttpError
  } = (0,useFlash/* default */.A)();
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const variables = state_server/* ServerContext */.P.useStoreState(_ref => {
    let {
      server
    } = _ref;
    return {
      variables: server.data.variables,
      invocation: server.data.invocation,
      dockerImage: server.data.dockerImage
    };
  }, (react_fast_compare_default()));
  const {
    data,
    error,
    isValidating,
    mutate
  } = (0,getServerStartup/* default */.A)(uuid, StartupContainer_objectSpread(StartupContainer_objectSpread({}, variables), {}, {
    dockerImages: {
      [variables.dockerImage]: variables.dockerImage
    }
  }));
  const setServerFromState = state_server/* ServerContext */.P.useStoreActions(actions => actions.server.setServerFromState);
  const isCustomImage = data && !Object.values(data.dockerImages).map(v => v.toLowerCase()).includes(variables.dockerImage.toLowerCase());
  (0,react.useEffect)(() => {
    // Since we're passing in initial data this will not trigger on mount automatically. We
    // want to always fetch fresh information from the API however when we're loading the startup
    // information.
    mutate();
  }, []);
  (0,useDeepCompareEffect/* useDeepCompareEffect */.I)(() => {
    if (!data) return;
    setServerFromState(s => StartupContainer_objectSpread(StartupContainer_objectSpread({}, s), {}, {
      invocation: data.invocation,
      variables: data.variables
    }));
  }, [data]);
  const updateSelectedDockerImage = (0,react.useCallback)(v => {
    setLoading(true);
    clearFlashes('startup:image');
    const image = v.currentTarget.value;
    (0,setSelectedDockerImage/* default */.A)(uuid, image).then(() => setServerFromState(s => StartupContainer_objectSpread(StartupContainer_objectSpread({}, s), {}, {
      dockerImage: image
    }))).catch(error => {
      console.error(error);
      clearAndAddHttpError({
        key: 'startup:image',
        error
      });
    }).then(() => setLoading(false));
  }, [uuid]);
  return !data ? !error || error && isValidating ? /*#__PURE__*/react.createElement(Spinner/* default */.A, {
    centered: true,
    size: Spinner/* default */.A.Size.LARGE
  }) : /*#__PURE__*/react.createElement(ScreenBlock/* ServerError */.gP, {
    title: 'Oops!',
    message: (0,http/* httpErrorToHuman */.Tn)(error),
    onRetry: () => mutate()
  }) : /*#__PURE__*/react.createElement(elements_ServerContentBlock, {
    title: 'Startup Settings',
    showFlashKey: 'startup:image'
  }, /*#__PURE__*/react.createElement(StartupContainer_StyledDiv, null, /*#__PURE__*/react.createElement(_StyledTitledGreyBox, {
    title: 'Startup Command'
  }, /*#__PURE__*/react.createElement(StartupContainer_StyledDiv2, null, /*#__PURE__*/react.createElement(StartupContainer_StyledP, null, data.invocation), /*#__PURE__*/react.createElement(StartupCommandEditor, {
    uuid: uuid,
    refresh: () => {
      mutate();
    }
  }))), /*#__PURE__*/react.createElement(_StyledTitledGreyBox2, {
    title: 'Docker Image'
  }, Object.keys(data.dockerImages).length > 1 && !isCustomImage ? /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(InputSpinner/* default */.A, {
    visible: loading
  }, /*#__PURE__*/react.createElement(Select/* default */.A, {
    disabled: Object.keys(data.dockerImages).length < 2,
    onChange: updateSelectedDockerImage,
    defaultValue: variables.dockerImage
  }, Object.keys(data.dockerImages).map(key => /*#__PURE__*/react.createElement("option", {
    key: data.dockerImages[key],
    value: data.dockerImages[key]
  }, key)))), /*#__PURE__*/react.createElement(StartupContainer_StyledP2, null, "This is an advanced feature allowing you to select a Docker image to use when running this server instance.")) : /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(Input/* default */.A, {
    disabled: true,
    readOnly: true,
    value: variables.dockerImage
  }), isCustomImage && /*#__PURE__*/react.createElement(StartupContainer_StyledP3, null, "This ", "server's", " Docker image has been manually set by an administrator and cannot be changed through this UI.")))), /*#__PURE__*/react.createElement(StartupContainer_StyledH, null, "Variables"), /*#__PURE__*/react.createElement(StartupContainer_StyledDiv3, null, data.variables.map(variable => /*#__PURE__*/react.createElement(startup_VariableBox, {
    key: variable.envVariable,
    variable: variable
  }))));
};
/* harmony default export */ const startup_StartupContainer = (StartupContainer);
var StartupContainer_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "StartupContainer___StyledDiv",
  componentId: "sc-163imy2-0"
})({
  "@media (min-width: 768px)": {
    "display": "flex"
  }
});
var _StyledTitledGreyBox = (0,styled_components_browser_esm/* default */.Ay)(elements_TitledGreyBox).withConfig({
  displayName: "StartupContainer___StyledTitledGreyBox",
  componentId: "sc-163imy2-1"
})({
  "flex": "1 1 0%"
});
var StartupContainer_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "StartupContainer___StyledDiv2",
  componentId: "sc-163imy2-2"
})({
  "paddingLeft": "0.25rem",
  "paddingRight": "0.25rem",
  "paddingTop": "0.5rem",
  "paddingBottom": "0.5rem"
});
var StartupContainer_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "StartupContainer___StyledP",
  componentId: "sc-163imy2-3"
})({
  "fontFamily": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(16, 16, 18, var(--tw-bg-opacity))",
  "borderRadius": "0.25rem",
  "paddingTop": "0.5rem",
  "paddingBottom": "0.5rem",
  "paddingLeft": "1rem",
  "paddingRight": "1rem"
});
var _StyledTitledGreyBox2 = (0,styled_components_browser_esm/* default */.Ay)(elements_TitledGreyBox).withConfig({
  displayName: "StartupContainer___StyledTitledGreyBox2",
  componentId: "sc-163imy2-4"
})({
  "flex": "1 1 0%",
  "marginTop": "2rem",
  "@media (min-width: 768px)": {
    "marginTop": "0px",
    "marginLeft": "2.5rem"
  },
  "@media (min-width: 1024px)": {
    "flex": "none",
    "width": "33.333333%"
  }
});
var StartupContainer_StyledP2 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "StartupContainer___StyledP2",
  componentId: "sc-163imy2-5"
})({
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))",
  "marginTop": "0.5rem"
});
var StartupContainer_StyledP3 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "StartupContainer___StyledP3",
  componentId: "sc-163imy2-6"
})({
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))",
  "marginTop": "0.5rem"
});
var StartupContainer_StyledH = (0,styled_components_browser_esm/* default */.Ay)("h3").withConfig({
  displayName: "StartupContainer___StyledH",
  componentId: "sc-163imy2-7"
})({
  "marginTop": "2rem",
  "marginBottom": "0.5rem",
  "fontSize": "1.5rem",
  "lineHeight": "2rem"
});
var StartupContainer_StyledDiv3 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "StartupContainer___StyledDiv3",
  componentId: "sc-163imy2-8"
})({
  "display": "grid",
  "gap": "2rem",
  "@media (min-width: 768px)": {
    "gridTemplateColumns": "repeat(2, minmax(0, 1fr))"
  }
});
;// ./resources/scripts/components/server/files/fileDrop.ts
const isFileDrop = data => {
  var _data$files;
  return !!data && (Array.from(data.types || []).some(type => type.toLowerCase() === 'files') || ((_data$files = data.files) === null || _data$files === void 0 ? void 0 : _data$files.length) > 0);
};
const installFileDrop = (target, callbacks) => {
  const capture = {
    capture: true
  };
  let depth = 0;
  const reset = () => {
    depth = 0;
    callbacks.hover(false);
  };
  const enter = event => {
    if (!isFileDrop(event.dataTransfer)) return;
    event.preventDefault();
    depth++;
    callbacks.hover(true);
  };
  const over = event => {
    if (!isFileDrop(event.dataTransfer)) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
    callbacks.hover(true);
  };
  const leave = event => {
    if (!isFileDrop(event.dataTransfer)) return;
    event.preventDefault();
    depth = Math.max(0, depth - 1);
    if (!depth) callbacks.hover(false);
  };
  const drop = event => {
    var _transfer$files;
    if (!isFileDrop(event.dataTransfer)) return;
    event.preventDefault();
    event.stopPropagation();
    reset();
    const transfer = event.dataTransfer;
    const folder = Array.from(transfer.items || []).some(item => {
      var _item$webkitGetAsEntr, _item$webkitGetAsEntr2;
      return (_item$webkitGetAsEntr = item.webkitGetAsEntry) === null || _item$webkitGetAsEntr === void 0 ? void 0 : (_item$webkitGetAsEntr2 = _item$webkitGetAsEntr.call(item)) === null || _item$webkitGetAsEntr2 === void 0 ? void 0 : _item$webkitGetAsEntr2.isDirectory;
    });
    if (folder) {
      callbacks.folder();
      return;
    }
    if ((_transfer$files = transfer.files) === null || _transfer$files === void 0 ? void 0 : _transfer$files.length) callbacks.files(transfer.files);
  };
  const key = event => {
    if (event.key === 'Escape') reset();
  };
  target.addEventListener('dragenter', enter, capture);
  target.addEventListener('dragover', over, capture);
  target.addEventListener('dragleave', leave, capture);
  target.addEventListener('drop', drop, capture);
  target.addEventListener('dragend', reset);
  target.addEventListener('blur', reset);
  target.addEventListener('keydown', key);
  return () => {
    target.removeEventListener('dragenter', enter, capture);
    target.removeEventListener('dragover', over, capture);
    target.removeEventListener('dragleave', leave, capture);
    target.removeEventListener('drop', drop, capture);
    target.removeEventListener('dragend', reset);
    target.removeEventListener('blur', reset);
    target.removeEventListener('keydown', key);
  };
};
;// ./resources/scripts/components/server/files/uploadProgress.ts
const uploadPercent = function (loaded, total) {
  let completed = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
  if (completed) return 100;
  if (!Number.isFinite(loaded) || !Number.isFinite(total) || total <= 0) return 0;
  return Math.max(0, Math.min(99, Math.floor(loaded / total * 100)));
};
;// ./resources/scripts/components/server/files/FileManagerStatus.tsx




const UploadRing = _ref => {
  let {
    percent
  } = _ref;
  return /*#__PURE__*/react.createElement("svg", {
    className: 'bh-upload-ring',
    viewBox: '0 0 36 36',
    "aria-hidden": 'true'
  }, /*#__PURE__*/react.createElement("circle", {
    cx: 18,
    cy: 18,
    r: 15,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 3,
    opacity: 0.2
  }), /*#__PURE__*/react.createElement("circle", {
    cx: 18,
    cy: 18,
    r: 15,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 3,
    strokeLinecap: 'round',
    strokeDasharray: Math.PI * 30,
    strokeDashoffset: Math.PI * 30 * (1 - percent / 100),
    transform: 'rotate(-90 18 18)'
  }));
};
/* harmony default export */ const FileManagerStatus = (() => {
  const uploads = state_server/* ServerContext */.P.useStoreState(state => state.files.uploads);
  const cancel = state_server/* ServerContext */.P.useStoreActions(actions => actions.files.cancelFileUpload);
  const entries = Object.entries(uploads);
  if (!entries.length) return null;
  const pending = entries.filter(_ref2 => {
    let [, file] = _ref2;
    return !file.completed;
  }).length;
  return /*#__PURE__*/react.createElement("section", {
    className: 'bh-upload-panel',
    "aria-label": 'File uploads'
  }, /*#__PURE__*/react.createElement("header", null, /*#__PURE__*/react.createElement("strong", null, pending ? `Uploading ${pending} file${pending === 1 ? '' : 's'}` : 'Upload complete'), /*#__PURE__*/react.createElement("span", {
    "aria-live": 'polite'
  }, pending ? 'Keep this page open until finished' : 'File list refreshed')), entries.map(_ref3 => {
    let [name, file] = _ref3;
    const percent = uploadPercent(file.loaded, file.total, file.completed);
    const phase = file.completed ? 'Uploaded' : file.loaded >= file.total ? 'Processing on server…' : 'Uploading…';
    return /*#__PURE__*/react.createElement("div", {
      className: 'bh-upload-row',
      key: name
    }, /*#__PURE__*/react.createElement("div", {
      role: 'progressbar',
      "aria-label": `Upload ${name}`,
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": percent,
      "aria-valuetext": `${percent}% — ${phase}`
    }, /*#__PURE__*/react.createElement(UploadRing, {
      percent: percent
    })), /*#__PURE__*/react.createElement("div", {
      className: 'bh-upload-info'
    }, /*#__PURE__*/react.createElement("strong", {
      title: name
    }, name), /*#__PURE__*/react.createElement("span", null, phase, " \xB7 ", (0,formatters/* bytesToString */.A)(Math.min(file.loaded, file.total)), " / ", (0,formatters/* bytesToString */.A)(file.total))), /*#__PURE__*/react.createElement("b", null, percent, "%"), !file.completed && /*#__PURE__*/react.createElement("button", {
      type: 'button',
      onClick: () => cancel(name),
      "aria-label": `Cancel upload ${name}`,
      title: 'Cancel upload'
    }, "\xD7"));
  }));
});
// EXTERNAL MODULE: ./resources/scripts/helpers.ts
var helpers = __webpack_require__(6562);
// EXTERNAL MODULE: ./node_modules/pathe/dist/index.mjs + 1 modules
var dist = __webpack_require__(5595);
;// ./resources/scripts/api/server/files/renameFiles.ts

/* harmony default export */ const renameFiles = ((uuid, directory, files) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.put(`/api/client/servers/${uuid}/files/rename`, {
      root: directory,
      files
    }).then(() => resolve()).catch(reject);
  });
});
// EXTERNAL MODULE: ./resources/scripts/plugins/useFileManagerSwr.ts + 1 modules
var useFileManagerSwr = __webpack_require__(2910);
;// ./resources/scripts/components/server/files/RenameFileModal.tsx










function RenameFileModal_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function RenameFileModal_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? RenameFileModal_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : RenameFileModal_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }










const RenameFileModal = _ref => {
  let {
      files,
      useMoveTerminology
    } = _ref,
    props = (0,objectWithoutProperties/* default */.A)(_ref, ["files", "useMoveTerminology"]);
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const {
    mutate
  } = (0,useFileManagerSwr/* default */.A)();
  const {
    clearFlashes,
    clearAndAddHttpError
  } = (0,useFlash/* default */.A)();
  const directory = state_server/* ServerContext */.P.useStoreState(state => state.files.directory);
  const setSelectedFiles = state_server/* ServerContext */.P.useStoreActions(actions => actions.files.setSelectedFiles);
  const submit = (_ref2, _ref3) => {
    let {
      name
    } = _ref2;
    let {
      setSubmitting
    } = _ref3;
    clearFlashes('files');
    const len = name.split('/').length;
    if (files.length === 1) {
      if (!useMoveTerminology && len === 1) {
        // Rename the file within this directory.
        mutate(data => data.map(f => f.name === files[0] ? RenameFileModal_objectSpread(RenameFileModal_objectSpread({}, f), {}, {
          name
        }) : f), false);
      } else if (useMoveTerminology || len > 1) {
        // Remove the file from this directory since they moved it elsewhere.
        mutate(data => data.filter(f => f.name !== files[0]), false);
      }
    }
    let data;
    if (useMoveTerminology && files.length > 1) {
      data = files.map(f => ({
        from: f,
        to: (0,dist/* join */.fj)(name, f)
      }));
    } else {
      data = files.map(f => ({
        from: f,
        to: name
      }));
    }
    renameFiles(uuid, directory, data).then(() => files.length > 0 ? mutate() : Promise.resolve()).then(() => setSelectedFiles([])).catch(error => {
      mutate();
      setSubmitting(false);
      clearAndAddHttpError({
        key: 'files',
        error
      });
    }).then(() => props.onDismissed());
  };
  return /*#__PURE__*/react.createElement(formik_esm/* Formik */.l1, {
    onSubmit: submit,
    initialValues: {
      name: files.length > 1 ? '' : files[0] || ''
    }
  }, _ref4 => {
    let {
      isSubmitting,
      values
    } = _ref4;
    return /*#__PURE__*/react.createElement(Modal/* default */.A, (0,esm_extends/* default */.A)({}, props, {
      dismissable: !isSubmitting,
      showSpinnerOverlay: isSubmitting
    }), /*#__PURE__*/react.createElement(RenameFileModal_StyledForm, null, /*#__PURE__*/react.createElement(RenameFileModal_StyledDiv, {
      $_css: [{
        "display": "flex",
        "flexWrap": "wrap"
      }, useMoveTerminology ? {
        "alignItems": "center"
      } : {
        "alignItems": "flex-end"
      }]
    }, /*#__PURE__*/react.createElement(RenameFileModal_StyledDiv2, null, /*#__PURE__*/react.createElement(Field/* default */.A, {
      type: 'string',
      id: 'file_name',
      name: 'name',
      label: 'File Name',
      description: useMoveTerminology ? 'Enter the new name and directory of this file or folder, relative to the current directory.' : undefined,
      autoFocus: true
    })), /*#__PURE__*/react.createElement(RenameFileModal_StyledDiv3, null, /*#__PURE__*/react.createElement(RenameFileModal_StyledButton, null, useMoveTerminology ? 'Move' : 'Rename'))), useMoveTerminology && /*#__PURE__*/react.createElement(RenameFileModal_StyledP, null, /*#__PURE__*/react.createElement(_StyledStrong, null, "New location:"), "\xA0/home/container/", (0,dist/* join */.fj)(directory, values.name).replace(/^(\.\.\/|\/)+/, ''))));
  });
};
/* harmony default export */ const files_RenameFileModal = (RenameFileModal);
var RenameFileModal_StyledForm = (0,styled_components_browser_esm/* default */.Ay)(formik_esm/* Form */.lV).withConfig({
  displayName: "RenameFileModal___StyledForm",
  componentId: "sc-b95smr-0"
})({
  "margin": "0px"
});
var RenameFileModal_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "RenameFileModal___StyledDiv",
  componentId: "sc-b95smr-1"
})(["", ""], p => p.$_css);
var RenameFileModal_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "RenameFileModal___StyledDiv2",
  componentId: "sc-b95smr-2"
})({
  "width": "100%",
  "@media (min-width: 640px)": {
    "flex": "1 1 0%",
    "marginRight": "1rem"
  }
});
var RenameFileModal_StyledDiv3 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "RenameFileModal___StyledDiv3",
  componentId: "sc-b95smr-3"
})({
  "width": "100%",
  "marginTop": "1rem",
  "@media (min-width: 640px)": {
    "width": "auto",
    "marginTop": "0px"
  }
});
var RenameFileModal_StyledButton = (0,styled_components_browser_esm/* default */.Ay)(Button/* default */.Ay).withConfig({
  displayName: "RenameFileModal___StyledButton",
  componentId: "sc-b95smr-4"
})({
  "width": "100%"
});
var RenameFileModal_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "RenameFileModal___StyledP",
  componentId: "sc-b95smr-5"
})({
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "marginTop": "0.5rem",
  "--tw-text-opacity": "1",
  "color": "rgba(121, 110, 148, var(--tw-text-opacity))"
});
var _StyledStrong = (0,styled_components_browser_esm/* default */.Ay)("strong").withConfig({
  displayName: "RenameFileModal___StyledStrong",
  componentId: "sc-b95smr-6"
})({
  "--tw-text-opacity": "1",
  "color": "rgba(201, 195, 217, var(--tw-text-opacity))"
});
;// ./resources/scripts/api/server/files/deleteFiles.ts

/* harmony default export */ const deleteFiles = ((uuid, directory, files) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.post(`/api/client/servers/${uuid}/files/delete`, {
      root: directory,
      files
    }).then(() => resolve()).catch(reject);
  });
});
;// ./resources/scripts/api/server/files/copyFile.ts

/* harmony default export */ const copyFile = ((uuid, location) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.post(`/api/client/servers/${uuid}/files/copy`, {
      location
    }).then(() => resolve()).catch(reject);
  });
});
;// ./resources/scripts/api/server/files/getFileDownloadUrl.ts

/* harmony default export */ const getFileDownloadUrl = ((uuid, file) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.get(`/api/client/servers/${uuid}/files/download`, {
      params: {
        file
      }
    }).then(_ref => {
      let {
        data
      } = _ref;
      return resolve(data.attributes.url);
    }).catch(reject);
  });
});
;// ./resources/scripts/plugins/useEventListener.ts

/* harmony default export */ const useEventListener = ((eventName, handler, options) => {
  const savedHandler = (0,react.useRef)(null);
  (0,react.useEffect)(() => {
    savedHandler.current = handler;
  }, [handler]);
  (0,react.useEffect)(() => {
    const isSupported = window && window.addEventListener;
    if (!isSupported) return;
    const eventListener = event => savedHandler.current(event);
    window.addEventListener(eventName, eventListener, options);
    return () => {
      window.removeEventListener(eventName, eventListener);
    };
  }, [eventName, window]);
});
;// ./resources/scripts/api/server/files/compressFiles.ts


/* harmony default export */ const compressFiles = (async (uuid, directory, files) => {
  const {
    data
  } = await http/* default */.Ay.post(`/api/client/servers/${uuid}/files/compress`, {
    root: directory,
    files
  }, {
    timeout: 60000,
    timeoutErrorMessage: 'It looks like this archive is taking a long time to generate. It will appear once completed.'
  });
  return (0,transformers/* rawDataToFileObject */.DJ)(data);
});
;// ./resources/scripts/api/server/files/decompressFiles.ts

/* harmony default export */ const decompressFiles = (async (uuid, directory, file) => {
  await http/* default */.Ay.post(`/api/client/servers/${uuid}/files/decompress`, {
    root: directory,
    file
  }, {
    timeout: 300000,
    timeoutErrorMessage: 'It looks like this archive is taking a long time to be unarchived. Once completed the unarchived files will appear.'
  });
});
;// ./resources/scripts/api/server/files/chmodFiles.ts

/* harmony default export */ const chmodFiles = ((uuid, directory, files) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.post(`/api/client/servers/${uuid}/files/chmod`, {
      root: directory,
      files
    }).then(() => resolve()).catch(reject);
  });
});
;// ./resources/scripts/components/server/files/ChmodFileModal.tsx








function ChmodFileModal_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function ChmodFileModal_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ChmodFileModal_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ChmodFileModal_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }










const ChmodFileModal = _ref => {
  let {
      files
    } = _ref,
    props = (0,objectWithoutProperties/* default */.A)(_ref, ["files"]);
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const {
    mutate
  } = (0,useFileManagerSwr/* default */.A)();
  const {
    clearFlashes,
    clearAndAddHttpError
  } = (0,useFlash/* default */.A)();
  const directory = state_server/* ServerContext */.P.useStoreState(state => state.files.directory);
  const setSelectedFiles = state_server/* ServerContext */.P.useStoreActions(actions => actions.files.setSelectedFiles);
  const submit = (_ref2, _ref3) => {
    let {
      mode
    } = _ref2;
    let {
      setSubmitting
    } = _ref3;
    clearFlashes('files');
    mutate(data => data.map(f => f.name === files[0].file ? ChmodFileModal_objectSpread(ChmodFileModal_objectSpread({}, f), {}, {
      mode: (0,helpers/* fileBitsToString */.Pe)(mode, !f.isFile),
      modeBits: mode
    }) : f), false);
    const data = files.map(f => ({
      file: f.file,
      mode: mode
    }));
    chmodFiles(uuid, directory, data).then(() => files.length > 0 ? mutate() : Promise.resolve()).then(() => setSelectedFiles([])).catch(error => {
      mutate();
      setSubmitting(false);
      clearAndAddHttpError({
        key: 'files',
        error
      });
    }).then(() => props.onDismissed());
  };
  return /*#__PURE__*/react.createElement(formik_esm/* Formik */.l1, {
    onSubmit: submit,
    initialValues: {
      mode: files.length > 1 ? '' : files[0].mode || ''
    }
  }, _ref4 => {
    let {
      isSubmitting
    } = _ref4;
    return /*#__PURE__*/react.createElement(Modal/* default */.A, (0,esm_extends/* default */.A)({}, props, {
      dismissable: !isSubmitting,
      showSpinnerOverlay: isSubmitting
    }), /*#__PURE__*/react.createElement(ChmodFileModal_StyledForm, null, /*#__PURE__*/react.createElement(ChmodFileModal_StyledDiv, null, /*#__PURE__*/react.createElement(ChmodFileModal_StyledDiv2, null, /*#__PURE__*/react.createElement(Field/* default */.A, {
      type: 'string',
      id: 'file_mode',
      name: 'mode',
      label: 'File Mode',
      autoFocus: true
    })), /*#__PURE__*/react.createElement(ChmodFileModal_StyledDiv3, null, /*#__PURE__*/react.createElement(ChmodFileModal_StyledButton, null, "Update")))));
  });
};
/* harmony default export */ const files_ChmodFileModal = (ChmodFileModal);
var ChmodFileModal_StyledForm = (0,styled_components_browser_esm/* default */.Ay)(formik_esm/* Form */.lV).withConfig({
  displayName: "ChmodFileModal___StyledForm",
  componentId: "sc-167m6be-0"
})({
  "margin": "0px"
});
var ChmodFileModal_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ChmodFileModal___StyledDiv",
  componentId: "sc-167m6be-1"
})({
  "display": "flex",
  "flexWrap": "wrap",
  "alignItems": "flex-end"
});
var ChmodFileModal_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ChmodFileModal___StyledDiv2",
  componentId: "sc-167m6be-2"
})({
  "width": "100%",
  "@media (min-width: 640px)": {
    "flex": "1 1 0%",
    "marginRight": "1rem"
  }
});
var ChmodFileModal_StyledDiv3 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ChmodFileModal___StyledDiv3",
  componentId: "sc-167m6be-3"
})({
  "width": "100%",
  "marginTop": "1rem",
  "@media (min-width: 640px)": {
    "width": "auto",
    "marginTop": "0px"
  }
});
var ChmodFileModal_StyledButton = (0,styled_components_browser_esm/* default */.Ay)(Button/* default */.Ay).withConfig({
  displayName: "ChmodFileModal___StyledButton",
  componentId: "sc-167m6be-4"
})({
  "width": "100%"
});
;// ./resources/scripts/components/server/files/FileDropdownMenu.tsx






















const StyledRow = /*#__PURE__*/styled_components_browser_esm/* default */.Ay.div.withConfig({
  displayName: "FileDropdownMenu__StyledRow",
  componentId: "sc-17ln8oh-0"
})(["", ";", ";"], {
  "padding": "0.5rem",
  "display": "flex",
  "alignItems": "center",
  "borderRadius": "0.25rem"
}, props => props.$danger ? {
  ":hover": {
    "--tw-bg-opacity": "1",
    "backgroundColor": "rgba(254, 226, 226, var(--tw-bg-opacity))",
    "--tw-text-opacity": "1",
    "color": "rgba(185, 28, 28, var(--tw-text-opacity))"
  }
} : {
  ":hover": {
    "--tw-bg-opacity": "1",
    "backgroundColor": "rgba(236, 233, 245, var(--tw-bg-opacity))",
    "--tw-text-opacity": "1",
    "color": "rgba(36, 36, 39, var(--tw-text-opacity))"
  }
});
const Row = _ref => {
  let {
      icon,
      title
    } = _ref,
    props = (0,objectWithoutProperties/* default */.A)(_ref, ["icon", "title"]);
  return /*#__PURE__*/react.createElement(StyledRow, props, /*#__PURE__*/react.createElement(FileDropdownMenu_StyledFontAwesomeIcon, {
    icon: icon,
    fixedWidth: true
  }), /*#__PURE__*/react.createElement(FileDropdownMenu_StyledSpan, null, title));
};
const FileDropdownMenu = _ref2 => {
  let {
    file
  } = _ref2;
  const onClickRef = (0,react.useRef)(null);
  const [showSpinner, setShowSpinner] = (0,react.useState)(false);
  const [modal, setModal] = (0,react.useState)(null);
  const [showConfirmation, setShowConfirmation] = (0,react.useState)(false);
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const {
    mutate
  } = (0,useFileManagerSwr/* default */.A)();
  const {
    clearAndAddHttpError,
    clearFlashes
  } = (0,useFlash/* default */.A)();
  const directory = state_server/* ServerContext */.P.useStoreState(state => state.files.directory);
  useEventListener(`pterodactyl:files:ctx:${file.key}`, e => {
    if (onClickRef.current) {
      onClickRef.current.triggerMenu(typeof e.detail === 'number' ? e.detail : e.detail.x, typeof e.detail === 'number' ? undefined : e.detail.y);
    }
  });
  const doDeletion = () => {
    clearFlashes('files');

    // For UI speed, immediately remove the file from the listing before calling the deletion function.
    // If the delete actually fails, we'll fetch the current directory contents again automatically.
    mutate(files => files.filter(f => f.key !== file.key), false);
    deleteFiles(uuid, directory, [file.name]).catch(error => {
      mutate();
      clearAndAddHttpError({
        key: 'files',
        error
      });
    });
  };
  const doCopy = () => {
    setShowSpinner(true);
    clearFlashes('files');
    copyFile(uuid, (0,dist/* join */.fj)(directory, file.name)).then(() => mutate()).catch(error => clearAndAddHttpError({
      key: 'files',
      error
    })).then(() => setShowSpinner(false));
  };
  const doDownload = () => {
    setShowSpinner(true);
    clearFlashes('files');
    getFileDownloadUrl(uuid, (0,dist/* join */.fj)(directory, file.name)).then(url => {
      // @ts-expect-error this is valid
      window.location = url;
    }).catch(error => clearAndAddHttpError({
      key: 'files',
      error
    })).then(() => setShowSpinner(false));
  };
  const doArchive = () => {
    setShowSpinner(true);
    clearFlashes('files');
    compressFiles(uuid, directory, [file.name]).then(() => mutate()).catch(error => clearAndAddHttpError({
      key: 'files',
      error
    })).then(() => setShowSpinner(false));
  };
  const doUnarchive = () => {
    setShowSpinner(true);
    clearFlashes('files');
    decompressFiles(uuid, directory, file.name).then(() => mutate()).catch(error => clearAndAddHttpError({
      key: 'files',
      error
    })).then(() => setShowSpinner(false));
  };
  return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(dialog/* Dialog */.lG.Confirm, {
    open: showConfirmation,
    onClose: () => setShowConfirmation(false),
    title: `Delete ${file.isFile ? 'File' : 'Directory'}`,
    confirm: 'Delete',
    onConfirmed: doDeletion
  }, "You will not be able to recover the contents of\xA0", /*#__PURE__*/react.createElement("span", {
    className: 'font-semibold text-gray-50'
  }, file.name), " once deleted."), /*#__PURE__*/react.createElement(elements_DropdownMenu, {
    ref: onClickRef,
    renderToggle: onClick => /*#__PURE__*/react.createElement("button", {
      type: 'button',
      className: 'bh-file-actions-trigger',
      "aria-label": `Actions for ${file.name}`,
      onClick: onClick
    }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
      icon: free_solid_svg_icons_index_es/* faEllipsisH */.vHW
    }))
  }, /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'file.update'
  }, /*#__PURE__*/react.createElement(Row, {
    onClick: () => setModal('rename'),
    icon: free_solid_svg_icons_index_es/* faPencilAlt */.cNj,
    title: 'Rename'
  }), /*#__PURE__*/react.createElement(Row, {
    onClick: () => setModal('move'),
    icon: free_solid_svg_icons_index_es/* faLevelUpAlt */.erI,
    title: 'Move'
  }), /*#__PURE__*/react.createElement(Row, {
    onClick: () => setModal('chmod'),
    icon: free_solid_svg_icons_index_es/* faFileCode */.ruc,
    title: 'Permissions'
  })), file.isFile && /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'file.create'
  }, /*#__PURE__*/react.createElement(Row, {
    onClick: doCopy,
    icon: free_solid_svg_icons_index_es/* faCopy */.jPR,
    title: 'Copy'
  })), file.isArchiveType() ? /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'file.create'
  }, /*#__PURE__*/react.createElement(Row, {
    onClick: doUnarchive,
    icon: free_solid_svg_icons_index_es/* faBoxOpen */.LJS,
    title: 'Unarchive'
  })) : /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'file.archive'
  }, /*#__PURE__*/react.createElement(Row, {
    onClick: doArchive,
    icon: free_solid_svg_icons_index_es/* faFileArchive */.oHY,
    title: 'Archive'
  })), file.isFile && /*#__PURE__*/react.createElement(Row, {
    onClick: doDownload,
    icon: free_solid_svg_icons_index_es/* faFileDownload */.mHA,
    title: 'Download'
  }), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'file.delete'
  }, /*#__PURE__*/react.createElement(Row, {
    onClick: () => setShowConfirmation(true),
    icon: free_solid_svg_icons_index_es/* faTrashAlt */.BeE,
    title: 'Delete',
    $danger: true
  }))), modal ? modal === 'chmod' ? /*#__PURE__*/react.createElement(files_ChmodFileModal, {
    visible: true,
    appear: true,
    files: [{
      file: file.name,
      mode: file.modeBits
    }],
    onDismissed: () => setModal(null)
  }) : /*#__PURE__*/react.createElement(files_RenameFileModal, {
    visible: true,
    appear: true,
    files: [file.name],
    useMoveTerminology: modal === 'move',
    onDismissed: () => setModal(null)
  }) : null, /*#__PURE__*/react.createElement(SpinnerOverlay/* default */.A, {
    visible: showSpinner,
    fixed: true,
    size: 'large'
  }));
};
/* harmony default export */ const files_FileDropdownMenu = (/*#__PURE__*/(0,react.memo)(FileDropdownMenu, (react_fast_compare_default())));
var FileDropdownMenu_StyledFontAwesomeIcon = /*#__PURE__*/(0,styled_components_browser_esm/* default */.Ay)(index_es/* FontAwesomeIcon */.g).withConfig({
  displayName: "FileDropdownMenu___StyledFontAwesomeIcon",
  componentId: "sc-17ln8oh-1"
})({
  "fontSize": "0.75rem",
  "lineHeight": "1rem"
});
var FileDropdownMenu_StyledSpan = /*#__PURE__*/(0,styled_components_browser_esm/* default */.Ay)("span").withConfig({
  displayName: "FileDropdownMenu___StyledSpan",
  componentId: "sc-17ln8oh-2"
})({
  "marginLeft": "0.5rem"
});
;// ./resources/scripts/components/server/files/FileObjectRow.tsx












const Clickable = /*#__PURE__*/(0,react.memo)(_ref => {
  let {
    file,
    children,
    className
  } = _ref;
  const [canRead] = (0,usePermissions/* usePermissions */.S)(['file.read']);
  const [canReadContents] = (0,usePermissions/* usePermissions */.S)(['file.read-content']);
  const directory = state_server/* ServerContext */.P.useStoreState(state => state.files.directory);
  const match = (0,react_router_dom/* useRouteMatch */.W5)();
  if (file.isFile && (!file.isEditable() || !canReadContents) || !file.isFile && !canRead) {
    return /*#__PURE__*/react.createElement("div", {
      className: className
    }, children);
  }
  return /*#__PURE__*/react.createElement(react_router_dom/* NavLink */.k2, {
    className: className,
    to: `${match.url}${file.isFile ? '/edit' : ''}#${(0,helpers/* encodePathSegments */.Kn)((0,dist/* join */.fj)(directory, file.name))}`
  }, children);
}, (react_fast_compare_default()));
const FileObjectRow = _ref2 => {
  let {
    file
  } = _ref2;
  const isChecked = state_server/* ServerContext */.P.useStoreState(state => state.files.selectedFiles.indexOf(file.name) >= 0);
  const appendSelectedFile = state_server/* ServerContext */.P.useStoreActions(actions => actions.files.appendSelectedFile);
  const removeSelectedFile = state_server/* ServerContext */.P.useStoreActions(actions => actions.files.removeSelectedFile);
  const modeStr = file.mode ? file.mode : file.isFile ? '-rw-r--r--' : 'drwxr-xr-x';
  const formattedDate = (0,date_fns_esm/* format */.GPZ)(file.modifiedAt, 'MMM dd, yyyy HH:mm');
  return /*#__PURE__*/react.createElement("div", {
    className: 'bh-file-row h-12 px-4 flex items-center hover:bg-[#161618]/80 transition-colors group select-none',
    key: file.name,
    onContextMenu: e => {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent(`pterodactyl:files:ctx:${file.key}`, {
        detail: {
          x: e.clientX,
          y: e.clientY
        }
      }));
    }
  }, /*#__PURE__*/react.createElement("div", {
    className: 'w-7 flex items-center justify-center flex-shrink-0'
  }, /*#__PURE__*/react.createElement("input", {
    type: 'checkbox',
    name: 'selectedFiles',
    value: file.name,
    checked: isChecked,
    onChange: e => {
      if (e.currentTarget.checked) {
        appendSelectedFile(file.name);
      } else {
        removeSelectedFile(file.name);
      }
    },
    className: 'w-4 h-4 rounded bg-[#161618] border border-[#303034] text-[#7762ac] focus:ring-0 focus:ring-offset-0 cursor-pointer accent-[#7762ac]'
  })), /*#__PURE__*/react.createElement(Clickable, {
    file: file,
    className: 'bh-file-clickable flex-1 flex items-center min-w-0 no-underline cursor-pointer'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'w-7 flex items-center justify-center flex-shrink-0 ml-1'
  }, file.isFile ? /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: file.isSymlink ? free_solid_svg_icons_index_es/* faFileImport */.$MS : file.isArchiveType() ? free_solid_svg_icons_index_es/* faFileArchive */.oHY : free_solid_svg_icons_index_es/* faFileAlt */.h8M,
    className: 'text-sm text-[#a1a1aa]'
  }) : /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faFolder */.ao0,
    className: 'text-base text-[#ab8bfa]'
  })), /*#__PURE__*/react.createElement("span", {
    className: 'bh-file-name flex-1 text-xs font-semibold text-[#fafafa] truncate ml-2.5 group-hover:text-white'
  }, file.name), /*#__PURE__*/react.createElement("span", {
    className: 'bh-file-size w-24 text-left text-xs text-[#a1a1aa] hidden sm:block truncate'
  }, file.isFile ? (0,formatters/* bytesToString */.A)(file.size) : '-'), /*#__PURE__*/react.createElement("span", {
    className: 'bh-file-date w-40 text-left text-xs text-[#a1a1aa] hidden md:block truncate'
  }, formattedDate), /*#__PURE__*/react.createElement("span", {
    className: 'bh-file-mode w-28 text-left text-xs font-mono text-[#a1a1aa]/80 hidden lg:block truncate'
  }, modeStr)), /*#__PURE__*/react.createElement("div", {
    className: 'w-10 flex justify-end flex-shrink-0'
  }, /*#__PURE__*/react.createElement(files_FileDropdownMenu, {
    file: file
  })));
};
/* harmony default export */ const files_FileObjectRow = (/*#__PURE__*/(0,react.memo)(FileObjectRow, (prevProps, nextProps) => {
  return react_fast_compare_default()(prevProps.file, nextProps.file);
}));
// EXTERNAL MODULE: ./resources/scripts/components/server/files/FileManagerBreadcrumbs.tsx
var FileManagerBreadcrumbs = __webpack_require__(4299);
;// ./resources/scripts/components/server/files/MassActionsBar.tsx














const MassActionsBar = () => {
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const {
    mutate
  } = (0,useFileManagerSwr/* default */.A)();
  const {
    clearFlashes,
    clearAndAddHttpError
  } = (0,useFlash/* default */.A)();
  const [loading, setLoading] = (0,react.useState)(false);
  const [loadingMessage, setLoadingMessage] = (0,react.useState)('');
  const [showConfirm, setShowConfirm] = (0,react.useState)(false);
  const [showMove, setShowMove] = (0,react.useState)(false);
  const directory = state_server/* ServerContext */.P.useStoreState(state => state.files.directory);
  const selectedFiles = state_server/* ServerContext */.P.useStoreState(state => state.files.selectedFiles);
  const setSelectedFiles = state_server/* ServerContext */.P.useStoreActions(actions => actions.files.setSelectedFiles);
  (0,react.useEffect)(() => {
    if (!loading) setLoadingMessage('');
  }, [loading]);
  const onClickCompress = () => {
    setLoading(true);
    clearFlashes('files');
    setLoadingMessage('Archiving files...');
    compressFiles(uuid, directory, selectedFiles).then(() => mutate()).then(() => setSelectedFiles([])).catch(error => clearAndAddHttpError({
      key: 'files',
      error
    })).then(() => setLoading(false));
  };
  const onClickConfirmDeletion = () => {
    setLoading(true);
    setShowConfirm(false);
    clearFlashes('files');
    setLoadingMessage('Deleting files...');
    deleteFiles(uuid, directory, selectedFiles).then(() => {
      mutate(files => files.filter(f => selectedFiles.indexOf(f.name) < 0), false);
      setSelectedFiles([]);
    }).catch(error => {
      mutate();
      clearAndAddHttpError({
        key: 'files',
        error
      });
    }).then(() => setLoading(false));
  };
  return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(MassActionsBar_StyledDiv, null, /*#__PURE__*/react.createElement(SpinnerOverlay/* default */.A, {
    visible: loading,
    size: 'large',
    fixed: true
  }, loadingMessage), /*#__PURE__*/react.createElement(dialog/* Dialog */.lG.Confirm, {
    title: 'Delete Files',
    open: showConfirm,
    confirm: 'Delete',
    onClose: () => setShowConfirm(false),
    onConfirmed: onClickConfirmDeletion
  }, /*#__PURE__*/react.createElement("p", {
    className: 'mb-2'
  }, "Are you sure you want to delete\xA0", /*#__PURE__*/react.createElement("span", {
    className: 'font-semibold text-gray-50'
  }, selectedFiles.length, " files"), "? This is a permanent action and the files cannot be recovered."), selectedFiles.slice(0, 15).map(file => /*#__PURE__*/react.createElement("li", {
    key: file
  }, file)), selectedFiles.length > 15 && /*#__PURE__*/react.createElement("li", null, "and ", selectedFiles.length - 15, " others")), showMove && /*#__PURE__*/react.createElement(files_RenameFileModal, {
    files: selectedFiles,
    visible: true,
    appear: true,
    useMoveTerminology: true,
    onDismissed: () => setShowMove(false)
  }), /*#__PURE__*/react.createElement(Portal, null, /*#__PURE__*/react.createElement("div", {
    className: 'pointer-events-none fixed bottom-0 mb-6 flex justify-center w-full z-50'
  }, /*#__PURE__*/react.createElement(Fade/* default */.A, {
    timeout: 75,
    in: selectedFiles.length > 0,
    unmountOnExit: true
  }, /*#__PURE__*/react.createElement(MassActionsBar_StyledDiv2, null, /*#__PURE__*/react.createElement(elements_button/* Button */.$, {
    onClick: () => setShowMove(true)
  }, "Move"), /*#__PURE__*/react.createElement(elements_button/* Button */.$, {
    onClick: onClickCompress
  }, "Archive"), /*#__PURE__*/react.createElement(elements_button/* Button */.$.Danger, {
    variant: elements_button/* Button */.$.Variants.Secondary,
    onClick: () => setShowConfirm(true)
  }, "Delete")))))));
};
/* harmony default export */ const files_MassActionsBar = (MassActionsBar);
var MassActionsBar_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "MassActionsBar___StyledDiv",
  componentId: "sc-1x2nl3g-0"
})({
  "pointerEvents": "none",
  "position": "fixed",
  "bottom": "0px",
  "zIndex": "20",
  "left": "0px",
  "right": "0px",
  "display": "flex",
  "justifyContent": "center"
});
var MassActionsBar_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "MassActionsBar___StyledDiv2",
  componentId: "sc-1x2nl3g-1"
})({
  "display": "flex",
  "alignItems": "center",
  "> :not([hidden]) ~ :not([hidden])": {
    "--tw-space-x-reverse": 0,
    "marginRight": "calc(1rem * var(--tw-space-x-reverse))",
    "marginLeft": "calc(1rem * calc(1 - var(--tw-space-x-reverse)))"
  },
  "pointerEvents": "auto",
  "borderRadius": "0.25rem",
  "padding": "1rem",
  "backgroundColor": "rgba(9, 6, 15, 0.5)"
});
// EXTERNAL MODULE: ./resources/scripts/state/hooks.ts
var hooks = __webpack_require__(8929);
// EXTERNAL MODULE: ./node_modules/axios/index.js + 49 modules
var axios = __webpack_require__(5223);
;// ./resources/scripts/api/server/files/getFileUploadUrl.ts

/* harmony default export */ const getFileUploadUrl = (uuid => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.get(`/api/client/servers/${uuid}/files/upload`).then(_ref => {
      let {
        data
      } = _ref;
      return resolve(data.attributes.url);
    }).catch(reject);
  });
});
;// ./resources/scripts/api/server/files/createDirectory.ts

/* harmony default export */ const createDirectory = ((uuid, root, name) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.post(`/api/client/servers/${uuid}/files/create-folder`, {
      root,
      name
    }).then(() => resolve()).catch(reject);
  });
});
;// ./resources/scripts/components/server/files/FileManagerContainer.tsx























const sortFiles = (files, searchFilter) => {
  let filtered = files;
  if (searchFilter.trim().length > 0) {
    filtered = files.filter(f => f.name.toLowerCase().includes(searchFilter.toLowerCase()));
  }
  const sorted = [...filtered].sort((a, b) => a.name.localeCompare(b.name)).sort((a, b) => a.isFile === b.isFile ? 0 : a.isFile ? 1 : -1);
  return sorted;
};
/* harmony default export */ const FileManagerContainer = (() => {
  const id = state_server/* ServerContext */.P.useStoreState(state => state.server.data.id);
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const {
    hash
  } = (0,react_router_dom/* useLocation */.zy)();
  const {
    data: files,
    error,
    mutate
  } = (0,useFileManagerSwr/* default */.A)();
  const directory = state_server/* ServerContext */.P.useStoreState(state => state.files.directory);
  const activeUploads = state_server/* ServerContext */.P.useStoreState(state => state.files.uploads);
  const clearFlashes = (0,hooks/* useStoreActions */.E9)(actions => actions.flashes.clearFlashes);
  const setDirectory = state_server/* ServerContext */.P.useStoreActions(actions => actions.files.setDirectory);
  const setSelectedFiles = state_server/* ServerContext */.P.useStoreActions(actions => actions.files.setSelectedFiles);
  const selectedFilesLength = state_server/* ServerContext */.P.useStoreState(state => state.files.selectedFiles.length);
  const {
    completeFileUpload,
    removeFileUpload,
    pushFileUpload,
    setUploadProgress
  } = state_server/* ServerContext */.P.useStoreActions(actions => actions.files);
  const {
    addError,
    clearAndAddHttpError
  } = (0,useFlash/* useFlashKey */.H)('files');
  const [searchFilter, setSearchFilter] = (0,react.useState)('');
  const [dropActive, setDropActive] = (0,react.useState)(false);
  const [canUpload] = (0,usePermissions/* usePermissions */.S)('file.create');
  const submitDrop = (0,react.useRef)(() => undefined);
  const [createDropdownOpen, setCreateDropdownOpen] = (0,react.useState)(false);
  const [newDirModalOpen, setNewDirModalOpen] = (0,react.useState)(false);
  const [newDirName, setNewDirName] = (0,react.useState)('');
  const [isCreatingDir, setIsCreatingDir] = (0,react.useState)(false);
  const [dirError, setDirError] = (0,react.useState)('');
  const fileUploadInput = (0,react.useRef)(null);
  (0,react.useEffect)(() => {
    clearFlashes('files');
    setSelectedFiles([]);
    setDirectory((0,helpers/* hashToPath */.DS)(hash));
  }, [hash]);
  (0,react.useEffect)(() => {
    mutate();
  }, [directory]);
  const onSelectAllClick = e => {
    setSelectedFiles(e.currentTarget.checked ? (files === null || files === void 0 ? void 0 : files.map(file => file.name)) || [] : []);
  };
  const handleFileUpload = fileList => {
    clearAndAddHttpError();
    const list = Array.from(fileList);
    if (!list.length) return;
    if (list.some(file => activeUploads[file.name])) return addError('A file with the same name is already uploading. Wait for it to finish.', 'Upload in progress');
    setSearchFilter('');
    const tasks = list.map(async file => {
      const controller = new AbortController();
      pushFileUpload({
        name: file.name,
        data: {
          abort: controller,
          loaded: 0,
          total: file.size
        }
      });
      try {
        const url = await getFileUploadUrl(uuid);
        if (controller.signal.aborted) return;
        const data = new FormData();
        data.append('files', file, file.name);
        await axios/* default */.Ay.post(url, data, {
          signal: controller.signal,
          params: {
            directory
          },
          onUploadProgress: event => setUploadProgress({
            name: file.name,
            loaded: Math.min(file.size, event.loaded)
          })
        });
        await mutate();
        completeFileUpload(file.name);
        setTimeout(() => removeFileUpload(file.name), 2000);
      } catch (err) {
        removeFileUpload(file.name);
        if (!controller.signal.aborted) addError(`${file.name}: ${(0,http/* httpErrorToHuman */.Tn)(err)}`, 'Upload failed');
      }
    });
    Promise.all(tasks).then(() => mutate()).catch(err => clearAndAddHttpError(err));
  };
  submitDrop.current = files => {
    if (!canUpload) {
      addError('You do not have permission to upload files.', 'Upload unavailable');
      return;
    }
    handleFileUpload(files);
  };
  (0,react.useEffect)(() => installFileDrop(window, {
    hover: setDropActive,
    files: files => submitDrop.current(files),
    folder: () => addError('Please upload files or a ZIP archive instead of a folder.', 'Folder upload unavailable')
  }), []);
  const handleCreateDirectory = e => {
    e.preventDefault();
    if (!newDirName.trim()) return;
    setIsCreatingDir(true);
    setDirError('');
    createDirectory(uuid, directory, newDirName.trim()).then(() => {
      setIsCreatingDir(false);
      setNewDirModalOpen(false);
      setNewDirName('');
      mutate();
    }).catch(err => {
      setIsCreatingDir(false);
      setDirError((0,http/* httpErrorToHuman */.Tn)(err));
    });
  };
  if (error) {
    return /*#__PURE__*/react.createElement(ScreenBlock/* ServerError */.gP, {
      message: (0,http/* httpErrorToHuman */.Tn)(error),
      onRetry: () => mutate()
    });
  }
  const displayedFiles = files ? sortFiles(files, searchFilter) : [];
  const allSelected = files && files.length > 0 && selectedFilesLength === files.length;
  return /*#__PURE__*/react.createElement("div", {
    className: 'bh-files-page w-full flex flex-col gap-4 select-none'
  }, dropActive && /*#__PURE__*/react.createElement("div", {
    className: 'bh-file-drop-overlay',
    role: 'status'
  }, /*#__PURE__*/react.createElement("div", null, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faUpload */.JmV
  }), /*#__PURE__*/react.createElement("strong", null, canUpload ? 'Drop files to upload' : 'Upload permission required'), /*#__PURE__*/react.createElement("span", null, canUpload ? `Destination: /home/container${directory === '/' ? '/' : directory}` : 'Ask the server owner for file access.'))), /*#__PURE__*/react.createElement("input", {
    type: 'file',
    ref: fileUploadInput,
    className: 'hidden',
    multiple: true,
    onChange: e => {
      if (e.currentTarget.files && e.currentTarget.files.length > 0) {
        handleFileUpload(e.currentTarget.files);
        if (fileUploadInput.current) fileUploadInput.current.value = '';
      }
    }
  }), newDirModalOpen && /*#__PURE__*/react.createElement("div", {
    className: 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'w-full max-w-md bg-[#161618] border border-[#303034] rounded-2xl p-5 shadow-2xl relative'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'flex items-center justify-between pb-3 border-b border-[#303034]'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'flex items-center gap-2'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faFolderPlus */.E5r,
    className: 'text-[#ab8bfa]'
  }), /*#__PURE__*/react.createElement("h3", {
    className: 'text-base font-bold text-white m-0'
  }, "Create Directory")), /*#__PURE__*/react.createElement("button", {
    type: 'button',
    onClick: () => setNewDirModalOpen(false),
    className: 'text-[#a1a1aa] hover:text-white bg-transparent border-0 cursor-pointer'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faTimes */.GRI,
    className: 'text-sm'
  }))), /*#__PURE__*/react.createElement("form", {
    onSubmit: handleCreateDirectory,
    className: 'mt-4 flex flex-col gap-3'
  }, dirError && /*#__PURE__*/react.createElement("div", {
    className: 'p-2.5 rounded-lg bg-red-950/40 border border-red-500/30 text-xs text-red-300'
  }, dirError), /*#__PURE__*/react.createElement("div", null, /*#__PURE__*/react.createElement("label", {
    className: 'block text-xs font-semibold text-[#a1a1aa] mb-1.5'
  }, "Directory Name"), /*#__PURE__*/react.createElement("input", {
    type: 'text',
    autoFocus: true,
    value: newDirName,
    onChange: e => setNewDirName(e.target.value),
    placeholder: 'e.g. plugins, config, backup',
    className: 'w-full h-10 px-3 rounded-xl bg-[#101012] border border-[#303034] text-white text-xs outline-none focus:border-[#7762ac] transition'
  })), /*#__PURE__*/react.createElement("p", {
    className: 'text-[11px] text-[#a1a1aa]/70 m-0'
  }, "Will be created in: ", /*#__PURE__*/react.createElement("code", {
    className: 'text-[#ab8bfa]'
  }, "/home/container/", directory.replace(/^\/+/, ''))), /*#__PURE__*/react.createElement("div", {
    className: 'flex items-center justify-end gap-2 mt-2 pt-3 border-t border-[#303034]'
  }, /*#__PURE__*/react.createElement("button", {
    type: 'button',
    onClick: () => setNewDirModalOpen(false),
    className: 'h-8 px-4 rounded-xl bg-transparent hover:bg-[#201a30] text-[#a1a1aa] hover:text-white text-xs font-medium border border-[#303034] transition cursor-pointer'
  }, "Cancel"), /*#__PURE__*/react.createElement("button", {
    type: 'submit',
    disabled: !newDirName.trim() || isCreatingDir,
    className: 'h-8 px-4 rounded-xl bg-[#7762ac] hover:bg-[#ab8bfa] disabled:opacity-40 text-white text-xs font-semibold border-0 transition cursor-pointer shadow-md'
  }, isCreatingDir ? 'Creating...' : 'Create'))))), /*#__PURE__*/react.createElement("div", {
    className: 'flex flex-col sm:flex-row sm:items-center justify-between gap-3'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'flex items-center gap-3'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'w-10 h-10 rounded-xl bg-[#7762ac]/20 border border-[#7762ac]/30 flex items-center justify-center text-[#ab8bfa]'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faFolder */.ao0,
    className: 'text-lg'
  })), /*#__PURE__*/react.createElement("div", null, /*#__PURE__*/react.createElement("h1", {
    className: 'text-xl font-bold text-white tracking-tight leading-tight m-0'
  }, "Files"), /*#__PURE__*/react.createElement("p", {
    className: 'text-xs text-[#a1a1aa] mt-0.5 m-0'
  }, "Manage your server files easily"))), /*#__PURE__*/react.createElement("div", {
    className: 'flex items-center gap-2 flex-wrap'
  }, /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'file.create'
  }, /*#__PURE__*/react.createElement(react_router_dom/* NavLink */.k2, {
    to: `/server/${id}/files/new${window.location.hash}`,
    className: 'h-8 px-3 rounded-xl bg-[#161618] hover:bg-[#211933] border border-[#303034] text-[#fafafa] text-xs font-medium flex items-center gap-1.5 transition no-underline shadow-sm'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faFileAlt */.h8M,
    className: 'text-[11px] text-[#a1a1aa]'
  }), /*#__PURE__*/react.createElement("span", null, "New File")), /*#__PURE__*/react.createElement("button", {
    type: 'button',
    onClick: () => fileUploadInput.current && fileUploadInput.current.click(),
    className: 'h-8 px-3 rounded-xl bg-[#161618] hover:bg-[#211933] border border-[#303034] text-[#fafafa] text-xs font-medium flex items-center gap-1.5 transition cursor-pointer shadow-sm'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faUpload */.JmV,
    className: 'text-[11px] text-[#a1a1aa]'
  }), /*#__PURE__*/react.createElement("span", null, "Upload")), /*#__PURE__*/react.createElement("div", {
    className: 'relative'
  }, /*#__PURE__*/react.createElement("button", {
    type: 'button',
    onClick: () => setCreateDropdownOpen(p => !p),
    className: 'h-8 px-3.5 rounded-xl bg-[#7762ac] hover:bg-[#ab8bfa] text-white text-xs font-semibold flex items-center gap-1.5 transition border-0 cursor-pointer shadow-md'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faPlus */.QLR,
    className: 'text-[10px]'
  }), /*#__PURE__*/react.createElement("span", null, "Create"), /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faChevronDown */.Jt$,
    className: 'text-[9px] ml-0.5'
  })), createDropdownOpen && /*#__PURE__*/react.createElement("div", {
    className: 'absolute right-0 top-full mt-1.5 w-40 bg-[#161618] border border-[#303034] rounded-xl shadow-2xl py-1.5 z-40'
  }, /*#__PURE__*/react.createElement("button", {
    type: 'button',
    onClick: () => {
      setCreateDropdownOpen(false);
      setNewDirModalOpen(true);
    },
    className: 'w-full flex items-center gap-2 px-3 py-1.5 text-xs text-[#a1a1aa] hover:text-white hover:bg-[#211933] transition border-0 bg-transparent text-left cursor-pointer'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faFolderPlus */.E5r,
    className: 'text-[11px] text-[#ab8bfa]'
  }), /*#__PURE__*/react.createElement("span", null, "New Folder")), /*#__PURE__*/react.createElement(react_router_dom/* NavLink */.k2, {
    to: `/server/${id}/files/new${window.location.hash}`,
    className: 'flex items-center gap-2 px-3 py-1.5 text-xs text-[#a1a1aa] hover:text-white hover:bg-[#211933] transition no-underline',
    onClick: () => setCreateDropdownOpen(false)
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faFileAlt */.h8M,
    className: 'text-[11px] text-[#a1a1aa]'
  }), /*#__PURE__*/react.createElement("span", null, "New File"))))))), /*#__PURE__*/react.createElement("div", {
    className: 'grid grid-cols-1 md:grid-cols-12 gap-3 items-center'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'md:col-span-8 h-10 px-3.5 rounded-xl bg-[#161618] border border-[#303034] flex items-center overflow-x-auto text-xs text-[#a1a1aa]'
  }, /*#__PURE__*/react.createElement(FileManagerBreadcrumbs/* default */.A, null)), /*#__PURE__*/react.createElement("div", {
    className: 'bh-unified-search md:col-span-4 h-10 px-3.5 rounded-xl bg-[#161618] border border-[#303034] flex items-center gap-2 focus-within:border-[#7762ac] transition'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faSearch */.MjD,
    className: 'text-xs text-[#a1a1aa]'
  }), /*#__PURE__*/react.createElement("input", {
    type: 'text',
    value: searchFilter,
    onChange: e => setSearchFilter(e.target.value),
    placeholder: 'Search in files...',
    className: 'w-full bg-transparent border-0 outline-none text-xs text-[#fafafa] placeholder-[#a1a1aa]/60'
  }))), /*#__PURE__*/react.createElement(FlashMessageRender/* default */.A, {
    byKey: 'files'
  }), /*#__PURE__*/react.createElement(FileManagerStatus, null), /*#__PURE__*/react.createElement("div", {
    className: 'bh-file-table bg-[#101012] border border-[#303034] rounded-2xl overflow-hidden shadow-lg'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'bh-file-table-head h-10 px-4 flex items-center border-b border-[#303034] bg-[#161618]/70 text-xs font-semibold text-[#a1a1aa]'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'w-6 flex items-center justify-center flex-shrink-0'
  }, /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'file.create'
  }, /*#__PURE__*/react.createElement("input", {
    type: 'checkbox',
    checked: allSelected,
    onChange: onSelectAllClick,
    className: 'w-4 h-4 rounded bg-[#161618] border border-[#303034] text-[#7762ac] focus:ring-0 focus:ring-offset-0 cursor-pointer accent-[#7762ac]'
  }))), /*#__PURE__*/react.createElement("div", {
    className: 'w-6 flex-shrink-0 ml-1'
  }), /*#__PURE__*/react.createElement("span", {
    className: 'flex-1 text-left ml-2'
  }, "Name"), /*#__PURE__*/react.createElement("span", {
    className: 'bh-file-size w-24 text-left hidden sm:block'
  }, "Size"), /*#__PURE__*/react.createElement("span", {
    className: 'bh-file-date w-40 text-left hidden md:block'
  }, "Last Modified"), /*#__PURE__*/react.createElement("span", {
    className: 'bh-file-mode w-28 text-left hidden lg:block'
  }, "Permissions"), /*#__PURE__*/react.createElement("span", {
    className: 'w-10 text-right'
  })), !files ? /*#__PURE__*/react.createElement("div", {
    className: 'py-12 flex justify-center items-center'
  }, /*#__PURE__*/react.createElement(Spinner/* default */.A, {
    size: 'large',
    centered: true
  })) : displayedFiles.length === 0 ? /*#__PURE__*/react.createElement("div", {
    className: 'py-12 text-center text-xs text-[#a1a1aa]'
  }, searchFilter ? 'No files match your search query.' : 'This directory seems to be empty.') : /*#__PURE__*/react.createElement("div", {
    className: 'divide-y divide-[#303034]/40'
  }, displayedFiles.map(file => /*#__PURE__*/react.createElement(files_FileObjectRow, {
    key: file.key,
    file: file
  })))), /*#__PURE__*/react.createElement(files_MassActionsBar, null));
});
;// ./resources/scripts/api/server/renameServer.ts

/* harmony default export */ const renameServer = ((uuid, name, description) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.post(`/api/client/servers/${uuid}/settings/rename`, {
      name,
      description
    }).then(() => resolve()).catch(reject);
  });
});
;// ./resources/scripts/components/server/settings/RenameServerBox.tsx





function RenameServerBox_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function RenameServerBox_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? RenameServerBox_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : RenameServerBox_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }














const RenameServerBox = () => {
  const {
    isSubmitting
  } = (0,formik_esm/* useFormikContext */.j7)();
  return /*#__PURE__*/react.createElement(RenameServerBox_StyledTitledGreyBox, {
    title: 'Change Server Details'
  }, /*#__PURE__*/react.createElement(SpinnerOverlay/* default */.A, {
    visible: isSubmitting
  }), /*#__PURE__*/react.createElement(RenameServerBox_StyledForm, null, /*#__PURE__*/react.createElement(Field/* default */.A, {
    id: 'name',
    name: 'name',
    label: 'Server Name',
    type: 'text'
  }), /*#__PURE__*/react.createElement(RenameServerBox_StyledDiv, null, /*#__PURE__*/react.createElement(Label/* default */.A, null, "Server Description"), /*#__PURE__*/react.createElement(FormikFieldWrapper/* default */.A, {
    name: 'description'
  }, /*#__PURE__*/react.createElement(formik_esm/* Field */.D0, {
    as: Input/* Textarea */.T,
    name: 'description',
    rows: 3
  }))), /*#__PURE__*/react.createElement(RenameServerBox_StyledDiv2, null, /*#__PURE__*/react.createElement(elements_button/* Button */.$, {
    type: 'submit'
  }, "Save"))));
};
/* harmony default export */ const settings_RenameServerBox = (() => {
  const server = state_server/* ServerContext */.P.useStoreState(state => state.server.data);
  const setServer = state_server/* ServerContext */.P.useStoreActions(actions => actions.server.setServer);
  const {
    addError,
    clearFlashes
  } = (0,easy_peasy/* useStoreActions */.E9)(actions => actions.flashes);
  const submit = (_ref, _ref2) => {
    let {
      name,
      description
    } = _ref;
    let {
      setSubmitting
    } = _ref2;
    clearFlashes('settings');
    renameServer(server.uuid, name, description).then(() => setServer(RenameServerBox_objectSpread(RenameServerBox_objectSpread({}, server), {}, {
      name,
      description
    }))).catch(error => {
      console.error(error);
      addError({
        key: 'settings',
        message: (0,http/* httpErrorToHuman */.Tn)(error)
      });
    }).then(() => setSubmitting(false));
  };
  return /*#__PURE__*/react.createElement(formik_esm/* Formik */.l1, {
    onSubmit: submit,
    initialValues: {
      name: server.name,
      description: server.description
    },
    validationSchema: (0,es/* object */.Ik)().shape({
      name: (0,es/* string */.Yj)().required().min(1),
      description: (0,es/* string */.Yj)().nullable()
    })
  }, /*#__PURE__*/react.createElement(RenameServerBox, null));
});
var RenameServerBox_StyledTitledGreyBox = (0,styled_components_browser_esm/* default */.Ay)(elements_TitledGreyBox).withConfig({
  displayName: "RenameServerBox___StyledTitledGreyBox",
  componentId: "sc-1bh2mfg-0"
})({
  "position": "relative"
});
var RenameServerBox_StyledForm = (0,styled_components_browser_esm/* default */.Ay)(formik_esm/* Form */.lV).withConfig({
  displayName: "RenameServerBox___StyledForm",
  componentId: "sc-1bh2mfg-1"
})({
  "marginBottom": "0px"
});
var RenameServerBox_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "RenameServerBox___StyledDiv",
  componentId: "sc-1bh2mfg-2"
})({
  "marginTop": "1.5rem"
});
var RenameServerBox_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "RenameServerBox___StyledDiv2",
  componentId: "sc-1bh2mfg-3"
})({
  "marginTop": "1.5rem",
  "textAlign": "right"
});
;// ./resources/scripts/api/server/reinstallServer.ts

/* harmony default export */ const reinstallServer = (uuid => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.post(`/api/client/servers/${uuid}/settings/reinstall`).then(() => resolve()).catch(reject);
  });
});
;// ./resources/scripts/components/server/settings/ReinstallServerBox.tsx













/* harmony default export */ const ReinstallServerBox = (() => {
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const skipScripts = state_server/* ServerContext */.P.useStoreState(state => state.server.data.skipScripts);
  const [modalVisible, setModalVisible] = (0,react.useState)(false);
  const {
    addFlash,
    clearFlashes
  } = (0,easy_peasy/* useStoreActions */.E9)(actions => actions.flashes);
  const reinstall = () => {
    clearFlashes('settings');
    reinstallServer(uuid).then(() => {
      addFlash({
        key: 'settings',
        type: 'success',
        message: 'Your server has begun the reinstallation process.'
      });
    }).catch(error => {
      console.error(error);
      addFlash({
        key: 'settings',
        type: 'error',
        message: (0,http/* httpErrorToHuman */.Tn)(error)
      });
    }).then(() => setModalVisible(false));
  };
  (0,react.useEffect)(() => {
    clearFlashes();
  }, []);
  if (skipScripts) {
    return /*#__PURE__*/react.createElement(elements_TitledGreyBox, {
      title: 'Reinstall Server'
    }, /*#__PURE__*/react.createElement(ReinstallServerBox_StyledP, null, "Reinstalling this server has been disabled because it is configured to skip its egg's install script. If you would like to reinstall this server, contact a server administrator."));
  }
  return /*#__PURE__*/react.createElement(ReinstallServerBox_StyledTitledGreyBox, {
    title: 'Reinstall Server'
  }, /*#__PURE__*/react.createElement(dialog/* Dialog */.lG.Confirm, {
    open: modalVisible,
    title: 'Confirm server reinstallation',
    confirm: 'Yes, reinstall server',
    onClose: () => setModalVisible(false),
    onConfirmed: reinstall
  }, "Your server will be stopped and some files may be deleted or modified during this process, are you sure you wish to continue?"), /*#__PURE__*/react.createElement(ReinstallServerBox_StyledP2, null, "Reinstalling your server will stop it, and then re-run the installation script that initially set it up.\xA0", /*#__PURE__*/react.createElement(ReinstallServerBox_StyledStrong, null, "Some files may be deleted or modified during this process, please back up your data before continuing.")), /*#__PURE__*/react.createElement(ReinstallServerBox_StyledDiv, null, /*#__PURE__*/react.createElement(elements_button/* Button */.$.Danger, {
    variant: elements_button/* Button */.$.Variants.Secondary,
    onClick: () => setModalVisible(true)
  }, "Reinstall Server")));
});
var ReinstallServerBox_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "ReinstallServerBox___StyledP",
  componentId: "sc-1prmksw-0"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem"
});
var ReinstallServerBox_StyledTitledGreyBox = (0,styled_components_browser_esm/* default */.Ay)(elements_TitledGreyBox).withConfig({
  displayName: "ReinstallServerBox___StyledTitledGreyBox",
  componentId: "sc-1prmksw-1"
})({
  "position": "relative"
});
var ReinstallServerBox_StyledP2 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "ReinstallServerBox___StyledP2",
  componentId: "sc-1prmksw-2"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem"
});
var ReinstallServerBox_StyledStrong = (0,styled_components_browser_esm/* default */.Ay)("strong").withConfig({
  displayName: "ReinstallServerBox___StyledStrong",
  componentId: "sc-1prmksw-3"
})({
  "fontWeight": "500"
});
var ReinstallServerBox_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ReinstallServerBox___StyledDiv",
  componentId: "sc-1prmksw-4"
})({
  "marginTop": "1.5rem",
  "textAlign": "right"
});
;// ./resources/scripts/components/server/settings/ServerCustomizationBox.tsx

function ServerCustomizationBox_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function ServerCustomizationBox_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ServerCustomizationBox_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ServerCustomizationBox_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }





function ServerCustomizationBox() {
  const server = state_server/* ServerContext */.P.useStoreState(s => s.server.data);
  const updateServer = state_server/* ServerContext */.P.useStoreActions(s => s.server.setServerFromState);
  const [artAllowed, createAllowed, updateAllowed, archiveAllowed] = (0,usePermissions/* usePermissions */.S)(['settings.rename', 'file.create', 'file.update', 'file.archive']);
  const [config, setConfig] = (0,react.useState)(null);
  const [egg, setEgg] = (0,react.useState)('');
  const [confirmed, setConfirmed] = (0,react.useState)(false);
  const [url, setUrl] = (0,react.useState)('');
  const [branch, setBranch] = (0,react.useState)('');
  const [busy, setBusy] = (0,react.useState)('');
  const [progress, setProgress] = (0,react.useState)(null);
  const [error, setError] = (0,react.useState)('');
  const [message, setMessage] = (0,react.useState)('');
  const [directory, setDirectory] = (0,react.useState)('');
  const load = () => http/* default */.Ay.get(`/api/client/servers/${server.uuid}/customization`).then(_ref => {
    let {
      data
    } = _ref;
    setConfig(data);
    setEgg(String(data.egg_id));
  });
  (0,react.useEffect)(() => {
    load().catch(e => setError((0,http/* httpErrorToHuman */.Tn)(e)));
  }, [server.uuid]);
  const start = kind => {
    setBusy(kind);
    setError('');
    setMessage('');
  };
  const art = (kind, file) => {
    if (file && file.size > 5 * 1024 * 1024) {
      setError('Choose an image smaller than 5 MB.');
      return;
    }
    const body = new FormData();
    body.append('kind', kind);
    if (file) body.append('image', file);else body.append('reset', '1');
    start(kind);
    setProgress(0);
    http/* default */.Ay.post(`/api/client/servers/${server.uuid}/customization/artwork`, body, {
      onUploadProgress: e => setProgress(e.total ? Math.min(99, Math.round(e.loaded / e.total * 100)) : null)
    }).then(_ref2 => {
      let {
        data
      } = _ref2;
      setConfig(data);
      updateServer(s => ServerCustomizationBox_objectSpread(ServerCustomizationBox_objectSpread({}, s), {}, {
        iconUrl: data.icon_url,
        bannerUrl: data.banner_url
      }));
      setMessage('Server artwork saved. Dashboard and console now use your images.');
    }).catch(e => setError((0,http/* httpErrorToHuman */.Tn)(e))).finally(() => {
      setBusy('');
      setProgress(null);
    });
  };
  const changeEgg = () => {
    start('egg');
    http/* default */.Ay.post(`/api/client/servers/${server.uuid}/customization/egg`, {
      egg_id: Number(egg),
      confirm: confirmed
    }).then(() => {
      window.location.reload();
    }).catch(e => {
      setError((0,http/* httpErrorToHuman */.Tn)(e));
      setBusy('');
    });
  };
  const importCode = () => {
    start('github');
    setDirectory('');
    http/* default */.Ay.post(`/api/client/servers/${server.uuid}/customization/github`, {
      url: url.trim(),
      branch: branch.trim() || null
    }, {
      timeout: 180000
    }).then(_ref3 => {
      let {
        data
      } = _ref3;
      setDirectory(data.directory);
      setMessage(`Imported ${data.repository} at commit ${data.commit.slice(0, 8)} into ${data.directory}. Existing files were preserved. Configure your Startup command to run from this folder.`);
    }).catch(e => setError((0,http/* httpErrorToHuman */.Tn)(e))).finally(() => setBusy(''));
  };
  return /*#__PURE__*/react.createElement(react.Fragment, null, artAllowed && /*#__PURE__*/react.createElement("section", {
    className: 'bh-panel bh-customization-box'
  }, /*#__PURE__*/react.createElement("h3", null, "Server logo & banner"), /*#__PURE__*/react.createElement("p", null, "Applies only to this server. PNG, JPEG or WebP, up to 5 MB."), /*#__PURE__*/react.createElement("div", {
    className: 'bh-customization-art'
  }, ['icon', 'banner'].map(kind => /*#__PURE__*/react.createElement("div", {
    key: kind
  }, (config === null || config === void 0 ? void 0 : config[`${kind}_url`]) && /*#__PURE__*/react.createElement("img", {
    src: config[`${kind}_url`],
    alt: `Server ${kind}`,
    className: `bh-customization-${kind}`
  }), /*#__PURE__*/react.createElement("label", null, kind === 'icon' ? 'Server logo' : 'Server banner', /*#__PURE__*/react.createElement("input", {
    type: 'file',
    accept: 'image/png,image/jpeg,image/webp',
    disabled: !!busy,
    onChange: e => {
      var _e$target$files;
      const file = (_e$target$files = e.target.files) === null || _e$target$files === void 0 ? void 0 : _e$target$files[0];
      if (file) art(kind, file);
      e.target.value = '';
    }
  })), /*#__PURE__*/react.createElement("button", {
    className: 'bh-button',
    disabled: !!busy,
    onClick: () => art(kind)
  }, "Use Egg default"))))), (config === null || config === void 0 ? void 0 : config.runtime_enabled) && (config.can_switch || createAllowed && updateAllowed && archiveAllowed) && /*#__PURE__*/react.createElement("section", {
    className: 'bh-panel bh-customization-box'
  }, /*#__PURE__*/react.createElement("h3", null, "Runtime & GitHub code"), config.can_switch && /*#__PURE__*/react.createElement("div", null, /*#__PURE__*/react.createElement("label", null, "Server Egg", /*#__PURE__*/react.createElement("select", {
    value: egg,
    disabled: !!busy,
    onChange: e => {
      setEgg(e.target.value);
      setConfirmed(false);
    }
  }, config.eggs.map(e => /*#__PURE__*/react.createElement("option", {
    key: e.id,
    value: e.id
  }, e.name)))), /*#__PURE__*/react.createElement("p", null, "Stop the server first. Switching changes the runtime image, startup command and variables to the new Egg defaults. Your files stay in place; installation scripts are not run."), /*#__PURE__*/react.createElement("label", {
    className: 'bh-customization-confirm'
  }, /*#__PURE__*/react.createElement("input", {
    type: 'checkbox',
    checked: confirmed,
    onChange: e => setConfirmed(e.target.checked),
    disabled: !!busy
  }), " I understand startup variables will reset."), /*#__PURE__*/react.createElement("button", {
    className: 'bh-button bh-primary',
    disabled: !!busy || !confirmed || Number(egg) === config.egg_id,
    onClick: changeEgg
  }, "Change Egg")), createAllowed && updateAllowed && archiveAllowed && /*#__PURE__*/react.createElement("div", {
    className: 'bh-customization-import'
  }, /*#__PURE__*/react.createElement("h4", null, "Import from GitHub"), /*#__PURE__*/react.createElement("label", null, "Public repository URL", /*#__PURE__*/react.createElement("input", {
    type: 'url',
    value: url,
    disabled: !!busy,
    placeholder: 'https://github.com/owner/repository',
    onChange: e => setUrl(e.target.value)
  })), /*#__PURE__*/react.createElement("label", null, "Branch (optional)", /*#__PURE__*/react.createElement("input", {
    value: branch,
    disabled: !!busy,
    placeholder: 'Repository default branch',
    onChange: e => setBranch(e.target.value)
  })), /*#__PURE__*/react.createElement("p", null, "Server must be stopped. Imports into a new project folder without overwriting existing files. Maximum 20 MB ZIP / 50 MB extracted. Private repositories and symlinks are not supported."), /*#__PURE__*/react.createElement("button", {
    className: 'bh-button bh-primary',
    disabled: !!busy || !url.trim(),
    onClick: importCode
  }, busy === 'github' ? 'Downloading & importing…' : 'Import code'), directory && /*#__PURE__*/react.createElement(react_router_dom/* Link */.N_, {
    className: 'bh-button',
    to: `/server/${server.id}/files#${directory}`
  }, "Open imported files"))), busy && /*#__PURE__*/react.createElement("p", {
    role: 'status',
    className: 'bh-customization-status'
  }, /*#__PURE__*/react.createElement("span", {
    className: 'bh-customization-spinner',
    "aria-hidden": true
  }), progress !== null ? `Uploading ${progress}% · processing image…` : 'Working… Please keep this page open.'), error && /*#__PURE__*/react.createElement("p", {
    className: 'bh-error',
    role: 'alert'
  }, error), message && /*#__PURE__*/react.createElement("p", {
    role: 'status',
    className: 'bh-customization-status'
  }, message));
}
;// ./resources/scripts/components/theme/PersonalTheme.tsx

function PersonalTheme_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function PersonalTheme_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? PersonalTheme_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : PersonalTheme_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }


function PersonalTheme() {
  const uuid = (0,easy_peasy/* useStoreState */.O$)(s => s.user.data.uuid);
  const key = `${uuid}:personal-panel-theme`;
  const base = typeof window === 'undefined' ? {} : window.PanelTheme || {};
  const defaults = {
    accent: base.accent || '#7f50f2',
    background: base.background || '#09090b',
    surface: base.surface || '#111113',
    sidebar: base.sidebar || '#0d0d10'
  };
  const [colours, setColours] = (0,react.useState)(() => {
    try {
      return PersonalTheme_objectSpread(PersonalTheme_objectSpread({}, defaults), JSON.parse(localStorage.getItem(key) || '{}'));
    } catch {
      return defaults;
    }
  });
  const [message, setMessage] = (0,react.useState)('');
  const save = function () {
    let reset = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
    try {
      if (reset) {
        localStorage.removeItem(key);
        setColours(defaults);
      } else localStorage.setItem(key, JSON.stringify(colours));
      window.dispatchEvent(new Event('kyven-personal-theme'));
      setMessage(reset ? 'Panel default colours restored.' : 'Your colours are saved in this browser.');
    } catch {
      setMessage('Browser storage is unavailable.');
    }
  };
  return /*#__PURE__*/react.createElement("section", {
    className: 'bh-panel bh-customization-box'
  }, /*#__PURE__*/react.createElement("h3", null, "My panel colours"), /*#__PURE__*/react.createElement("p", null, "Personal colours for your account in this browser. Other users and the administrator theme are unaffected."), /*#__PURE__*/react.createElement("div", {
    className: 'bh-personal-colours'
  }, Object.keys(defaults).map(key => /*#__PURE__*/react.createElement("label", {
    key: key
  }, key, /*#__PURE__*/react.createElement("input", {
    type: 'color',
    value: colours[key],
    onChange: e => setColours(PersonalTheme_objectSpread(PersonalTheme_objectSpread({}, colours), {}, {
      [key]: e.target.value
    }))
  })))), /*#__PURE__*/react.createElement("button", {
    className: 'bh-button bh-primary',
    onClick: () => save()
  }, "Save colours"), /*#__PURE__*/react.createElement("button", {
    className: 'bh-button',
    onClick: () => save(true)
  }, "Use panel defaults"), message && /*#__PURE__*/react.createElement("p", {
    role: 'status'
  }, message));
}
;// ./resources/scripts/components/server/settings/SettingsContainer.tsx


































/* harmony default export */ const SettingsContainer = (() => {
  const username = (0,easy_peasy/* useStoreState */.O$)(state => state.user.data.username);
  const id = state_server/* ServerContext */.P.useStoreState(state => state.server.data.id);
  const uuid = state_server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const node = state_server/* ServerContext */.P.useStoreState(state => state.server.data.node);
  const sftp = state_server/* ServerContext */.P.useStoreState(state => state.server.data.sftpDetails, (react_fast_compare_default()));
  return /*#__PURE__*/react.createElement(elements_ServerContentBlock, {
    title: 'Settings'
  }, /*#__PURE__*/react.createElement(SettingsContainer_StyledFlashMessageRender, {
    byKey: 'settings'
  }), /*#__PURE__*/react.createElement(ServerCustomizationBox, null), /*#__PURE__*/react.createElement(PersonalTheme, null), /*#__PURE__*/react.createElement(SettingsContainer_StyledDiv, null, /*#__PURE__*/react.createElement(SettingsContainer_StyledDiv2, null, /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'file.sftp'
  }, /*#__PURE__*/react.createElement(SettingsContainer_StyledTitledGreyBox, {
    title: 'SFTP Details'
  }, /*#__PURE__*/react.createElement("div", null, /*#__PURE__*/react.createElement(Label/* default */.A, null, "Server Address"), /*#__PURE__*/react.createElement(elements_CopyOnClick, {
    text: `sftp://${(0,formatters.ip)(sftp.ip)}:${sftp.port}`
  }, /*#__PURE__*/react.createElement(Input/* default */.A, {
    type: 'text',
    value: `sftp://${(0,formatters.ip)(sftp.ip)}:${sftp.port}`,
    readOnly: true
  }))), /*#__PURE__*/react.createElement(SettingsContainer_StyledDiv3, null, /*#__PURE__*/react.createElement(Label/* default */.A, null, "Username"), /*#__PURE__*/react.createElement(elements_CopyOnClick, {
    text: `${username}.${id}`
  }, /*#__PURE__*/react.createElement(Input/* default */.A, {
    type: 'text',
    value: `${username}.${id}`,
    readOnly: true
  }))), /*#__PURE__*/react.createElement(SettingsContainer_StyledDiv4, null, /*#__PURE__*/react.createElement(SettingsContainer_StyledDiv5, null, /*#__PURE__*/react.createElement(SettingsContainer_StyledDiv6, null, /*#__PURE__*/react.createElement(SettingsContainer_StyledP, null, "Your SFTP password is the same as the password you use to access this panel."))), /*#__PURE__*/react.createElement(SettingsContainer_StyledDiv7, null, /*#__PURE__*/react.createElement("a", {
    href: `sftp://${username}.${id}@${(0,formatters.ip)(sftp.ip)}:${sftp.port}`
  }, /*#__PURE__*/react.createElement(elements_button/* Button */.$.Text, {
    variant: elements_button/* Button */.$.Variants.Secondary
  }, "Launch SFTP")))))), /*#__PURE__*/react.createElement(SettingsContainer_StyledTitledGreyBox2, {
    title: 'Debug Information'
  }, /*#__PURE__*/react.createElement(SettingsContainer_StyledDiv8, null, /*#__PURE__*/react.createElement("p", null, "Node"), /*#__PURE__*/react.createElement(_StyledCode, null, node)), /*#__PURE__*/react.createElement(elements_CopyOnClick, {
    text: uuid
  }, /*#__PURE__*/react.createElement(SettingsContainer_StyledDiv9, null, /*#__PURE__*/react.createElement("p", null, "Server ID"), /*#__PURE__*/react.createElement(_StyledCode2, null, uuid))))), /*#__PURE__*/react.createElement(SettingsContainer_StyledDiv0, null, /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'settings.rename'
  }, /*#__PURE__*/react.createElement(SettingsContainer_StyledDiv1, null, /*#__PURE__*/react.createElement(settings_RenameServerBox, null))), /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'settings.reinstall'
  }, /*#__PURE__*/react.createElement(ReinstallServerBox, null)))));
});
var SettingsContainer_StyledFlashMessageRender = (0,styled_components_browser_esm/* default */.Ay)(FlashMessageRender/* default */.A).withConfig({
  displayName: "SettingsContainer___StyledFlashMessageRender",
  componentId: "sc-1e5ycmz-0"
})({
  "marginBottom": "1rem"
});
var SettingsContainer_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "SettingsContainer___StyledDiv",
  componentId: "sc-1e5ycmz-1"
})({
  "@media (min-width: 768px)": {
    "display": "flex"
  }
});
var SettingsContainer_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "SettingsContainer___StyledDiv2",
  componentId: "sc-1e5ycmz-2"
})({
  "width": "100%",
  "@media (min-width: 768px)": {
    "flex": "1 1 0%",
    "marginRight": "2.5rem"
  }
});
var SettingsContainer_StyledTitledGreyBox = (0,styled_components_browser_esm/* default */.Ay)(elements_TitledGreyBox).withConfig({
  displayName: "SettingsContainer___StyledTitledGreyBox",
  componentId: "sc-1e5ycmz-3"
})({
  "marginBottom": "1.5rem",
  "@media (min-width: 768px)": {
    "marginBottom": "2.5rem"
  }
});
var SettingsContainer_StyledDiv3 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "SettingsContainer___StyledDiv3",
  componentId: "sc-1e5ycmz-4"
})({
  "marginTop": "1.5rem"
});
var SettingsContainer_StyledDiv4 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "SettingsContainer___StyledDiv4",
  componentId: "sc-1e5ycmz-5"
})({
  "marginTop": "1.5rem",
  "display": "flex",
  "alignItems": "center"
});
var SettingsContainer_StyledDiv5 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "SettingsContainer___StyledDiv5",
  componentId: "sc-1e5ycmz-6"
})({
  "flex": "1 1 0%"
});
var SettingsContainer_StyledDiv6 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "SettingsContainer___StyledDiv6",
  componentId: "sc-1e5ycmz-7"
})({
  "borderLeftWidth": "4px",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(127, 80, 242, var(--tw-border-opacity))",
  "padding": "0.75rem"
});
var SettingsContainer_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "SettingsContainer___StyledP",
  componentId: "sc-1e5ycmz-8"
})({
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(201, 195, 217, var(--tw-text-opacity))"
});
var SettingsContainer_StyledDiv7 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "SettingsContainer___StyledDiv7",
  componentId: "sc-1e5ycmz-9"
})({
  "marginLeft": "1rem"
});
var SettingsContainer_StyledTitledGreyBox2 = (0,styled_components_browser_esm/* default */.Ay)(elements_TitledGreyBox).withConfig({
  displayName: "SettingsContainer___StyledTitledGreyBox2",
  componentId: "sc-1e5ycmz-10"
})({
  "marginBottom": "1.5rem",
  "@media (min-width: 768px)": {
    "marginBottom": "2.5rem"
  }
});
var SettingsContainer_StyledDiv8 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "SettingsContainer___StyledDiv8",
  componentId: "sc-1e5ycmz-11"
})({
  "display": "flex",
  "alignItems": "center",
  "justifyContent": "space-between",
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem"
});
var _StyledCode = (0,styled_components_browser_esm/* default */.Ay)("code").withConfig({
  displayName: "SettingsContainer___StyledCode",
  componentId: "sc-1e5ycmz-12"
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
var SettingsContainer_StyledDiv9 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "SettingsContainer___StyledDiv9",
  componentId: "sc-1e5ycmz-13"
})({
  "display": "flex",
  "alignItems": "center",
  "justifyContent": "space-between",
  "marginTop": "0.5rem",
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem"
});
var _StyledCode2 = (0,styled_components_browser_esm/* default */.Ay)("code").withConfig({
  displayName: "SettingsContainer___StyledCode2",
  componentId: "sc-1e5ycmz-14"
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
var SettingsContainer_StyledDiv0 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "SettingsContainer___StyledDiv0",
  componentId: "sc-1e5ycmz-15"
})({
  "width": "100%",
  "marginTop": "1.5rem",
  "@media (min-width: 768px)": {
    "flex": "1 1 0%",
    "marginTop": "0px"
  }
});
var SettingsContainer_StyledDiv1 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "SettingsContainer___StyledDiv1",
  componentId: "sc-1e5ycmz-16"
})({
  "marginBottom": "1.5rem",
  "@media (min-width: 768px)": {
    "marginBottom": "2.5rem"
  }
});
;// ./resources/scripts/components/elements/ContentBox.tsx







const ContentBox = _ref => {
  let {
      title,
      borderColor,
      showFlashes,
      showLoadingOverlay,
      children
    } = _ref,
    props = (0,objectWithoutProperties/* default */.A)(_ref, ["title", "borderColor", "showFlashes", "showLoadingOverlay", "children"]);
  return /*#__PURE__*/react.createElement("div", props, title && /*#__PURE__*/react.createElement(ContentBox_StyledH, null, title), showFlashes && /*#__PURE__*/react.createElement(ContentBox_StyledFlashMessageRender, {
    byKey: typeof showFlashes === 'string' ? showFlashes : undefined
  }), /*#__PURE__*/react.createElement(ContentBox_StyledDiv, {
    $_css: [{
      "--tw-bg-opacity": "1",
      "backgroundColor": "rgba(36, 36, 39, var(--tw-bg-opacity))",
      "padding": "1rem",
      "borderRadius": "0.25rem",
      "--tw-shadow": "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      "boxShadow": "var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)",
      "position": "relative"
    }, !!borderColor && {
      "borderTopWidth": "4px"
    }]
  }, /*#__PURE__*/react.createElement(SpinnerOverlay/* default */.A, {
    visible: showLoadingOverlay || false
  }), children));
};
/* harmony default export */ const elements_ContentBox = (ContentBox);
var ContentBox_StyledH = (0,styled_components_browser_esm/* default */.Ay)("h2").withConfig({
  displayName: "ContentBox___StyledH",
  componentId: "sc-mjlt6f-0"
})({
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))",
  "marginBottom": "1rem",
  "paddingLeft": "1rem",
  "paddingRight": "1rem",
  "fontSize": "1.5rem",
  "lineHeight": "2rem"
});
var ContentBox_StyledFlashMessageRender = (0,styled_components_browser_esm/* default */.Ay)(FlashMessageRender/* default */.A).withConfig({
  displayName: "ContentBox___StyledFlashMessageRender",
  componentId: "sc-mjlt6f-1"
})({
  "marginBottom": "1rem"
});
var ContentBox_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ContentBox___StyledDiv",
  componentId: "sc-mjlt6f-2"
})(["", ""], p => p.$_css);
;// ./resources/scripts/api/account/updateAccountPassword.ts

/* harmony default export */ const updateAccountPassword = (_ref => {
  let {
    current,
    password,
    confirmPassword
  } = _ref;
  return new Promise((resolve, reject) => {
    http/* default */.Ay.put('/api/client/account/password', {
      current_password: current,
      password: password,
      password_confirmation: confirmPassword
    }).then(() => resolve()).catch(reject);
  });
});
;// ./resources/scripts/components/dashboard/forms/UpdatePasswordForm.tsx





function UpdatePasswordForm_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function UpdatePasswordForm_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? UpdatePasswordForm_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : UpdatePasswordForm_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }









const UpdatePasswordForm_schema = es/* object */.Ik().shape({
  current: es/* string */.Yj().min(1).required('You must provide your current password.'),
  password: es/* string */.Yj().min(8).required(),
  confirmPassword: es/* string */.Yj().test('password', 'Password confirmation does not match the password you entered.', function (value) {
    return value === this.parent.password;
  })
});
/* harmony default export */ const UpdatePasswordForm = (() => {
  const user = (0,easy_peasy/* useStoreState */.O$)(state => state.user.data);
  const {
    clearFlashes,
    addFlash
  } = (0,easy_peasy/* useStoreActions */.E9)(actions => actions.flashes);
  if (!user) {
    return null;
  }
  const submit = (values, _ref) => {
    let {
      setSubmitting
    } = _ref;
    clearFlashes('account:password');
    updateAccountPassword(UpdatePasswordForm_objectSpread({}, values)).then(() => {
      // @ts-expect-error this is valid
      window.location = '/auth/login';
    }).catch(error => addFlash({
      key: 'account:password',
      type: 'error',
      title: 'Error',
      message: (0,http/* httpErrorToHuman */.Tn)(error)
    })).then(() => setSubmitting(false));
  };
  return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(formik_esm/* Formik */.l1, {
    onSubmit: submit,
    validationSchema: UpdatePasswordForm_schema,
    initialValues: {
      current: '',
      password: '',
      confirmPassword: ''
    }
  }, _ref2 => {
    let {
      isSubmitting,
      isValid
    } = _ref2;
    return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(SpinnerOverlay/* default */.A, {
      size: 'large',
      visible: isSubmitting
    }), /*#__PURE__*/react.createElement(UpdatePasswordForm_StyledForm, null, /*#__PURE__*/react.createElement(Field/* default */.A, {
      id: 'current_password',
      type: 'password',
      name: 'current',
      label: 'Current Password'
    }), /*#__PURE__*/react.createElement(UpdatePasswordForm_StyledDiv, null, /*#__PURE__*/react.createElement(Field/* default */.A, {
      id: 'new_password',
      type: 'password',
      name: 'password',
      label: 'New Password',
      description: 'Your new password should be at least 8 characters in length and unique to this website.'
    })), /*#__PURE__*/react.createElement(UpdatePasswordForm_StyledDiv2, null, /*#__PURE__*/react.createElement(Field/* default */.A, {
      id: 'confirm_new_password',
      type: 'password',
      name: 'confirmPassword',
      label: 'Confirm New Password'
    })), /*#__PURE__*/react.createElement(UpdatePasswordForm_StyledDiv3, null, /*#__PURE__*/react.createElement(elements_button/* Button */.$, {
      disabled: isSubmitting || !isValid
    }, "Update Password"))));
  }));
});
var UpdatePasswordForm_StyledForm = (0,styled_components_browser_esm/* default */.Ay)(formik_esm/* Form */.lV).withConfig({
  displayName: "UpdatePasswordForm___StyledForm",
  componentId: "sc-2z7jqw-0"
})({
  "margin": "0px"
});
var UpdatePasswordForm_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "UpdatePasswordForm___StyledDiv",
  componentId: "sc-2z7jqw-1"
})({
  "marginTop": "1.5rem"
});
var UpdatePasswordForm_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "UpdatePasswordForm___StyledDiv2",
  componentId: "sc-2z7jqw-2"
})({
  "marginTop": "1.5rem"
});
var UpdatePasswordForm_StyledDiv3 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "UpdatePasswordForm___StyledDiv3",
  componentId: "sc-2z7jqw-3"
})({
  "marginTop": "1.5rem"
});
;// ./resources/scripts/components/dashboard/forms/UpdateEmailAddressForm.tsx




function UpdateEmailAddressForm_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function UpdateEmailAddressForm_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? UpdateEmailAddressForm_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : UpdateEmailAddressForm_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }








const UpdateEmailAddressForm_schema = es/* object */.Ik().shape({
  email: es/* string */.Yj().email().required(),
  password: es/* string */.Yj().required('You must provide your current account password.')
});
/* harmony default export */ const UpdateEmailAddressForm = (() => {
  const user = (0,easy_peasy/* useStoreState */.O$)(state => state.user.data);
  const updateEmail = (0,easy_peasy/* useStoreActions */.E9)(state => state.user.updateUserEmail);
  const {
    clearFlashes,
    addFlash
  } = (0,easy_peasy/* useStoreActions */.E9)(actions => actions.flashes);
  const submit = (values, _ref) => {
    let {
      resetForm,
      setSubmitting
    } = _ref;
    clearFlashes('account:email');
    updateEmail(UpdateEmailAddressForm_objectSpread({}, values)).then(() => addFlash({
      type: 'success',
      key: 'account:email',
      message: 'Your primary email has been updated.'
    })).catch(error => addFlash({
      type: 'error',
      key: 'account:email',
      title: 'Error',
      message: (0,http/* httpErrorToHuman */.Tn)(error)
    })).then(() => {
      resetForm();
      setSubmitting(false);
    });
  };
  return /*#__PURE__*/react.createElement(formik_esm/* Formik */.l1, {
    onSubmit: submit,
    validationSchema: UpdateEmailAddressForm_schema,
    initialValues: {
      email: user.email,
      password: ''
    }
  }, _ref2 => {
    let {
      isSubmitting,
      isValid
    } = _ref2;
    return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(SpinnerOverlay/* default */.A, {
      size: 'large',
      visible: isSubmitting
    }), /*#__PURE__*/react.createElement(UpdateEmailAddressForm_StyledForm, null, /*#__PURE__*/react.createElement(Field/* default */.A, {
      id: 'current_email',
      type: 'email',
      name: 'email',
      label: 'Email'
    }), /*#__PURE__*/react.createElement(UpdateEmailAddressForm_StyledDiv, null, /*#__PURE__*/react.createElement(Field/* default */.A, {
      id: 'confirm_password',
      type: 'password',
      name: 'password',
      label: 'Confirm Password'
    })), /*#__PURE__*/react.createElement(UpdateEmailAddressForm_StyledDiv2, null, /*#__PURE__*/react.createElement(elements_button/* Button */.$, {
      disabled: isSubmitting || !isValid
    }, "Update Email"))));
  });
});
var UpdateEmailAddressForm_StyledForm = (0,styled_components_browser_esm/* default */.Ay)(formik_esm/* Form */.lV).withConfig({
  displayName: "UpdateEmailAddressForm___StyledForm",
  componentId: "sc-s5wzt3-0"
})({
  "margin": "0px"
});
var UpdateEmailAddressForm_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "UpdateEmailAddressForm___StyledDiv",
  componentId: "sc-s5wzt3-1"
})({
  "marginTop": "1.5rem"
});
var UpdateEmailAddressForm_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "UpdateEmailAddressForm___StyledDiv2",
  componentId: "sc-s5wzt3-2"
})({
  "marginTop": "1.5rem"
});
;// ./resources/scripts/api/account/getTwoFactorTokenData.ts

/* harmony default export */ const getTwoFactorTokenData = (() => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.get('/api/client/account/two-factor').then(_ref => {
      let {
        data
      } = _ref;
      return resolve(data.data);
    }).catch(reject);
  });
});
// EXTERNAL MODULE: ./node_modules/qrcode.react/lib/index.js
var lib = __webpack_require__(8672);
var lib_default = /*#__PURE__*/__webpack_require__.n(lib);
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./resources/scripts/components/elements/inputs/styles.module.css
var styles_module = __webpack_require__(624);
;// ./resources/scripts/components/elements/inputs/styles.module.css

      
      
      
      
      
      
      
      
      

var styles_module_options = {};

styles_module_options.styleTagTransform = (styleTagTransform_default());
styles_module_options.setAttributes = (setAttributesWithoutAttributes_default());
styles_module_options.insert = insertBySelector_default().bind(null, "head");
styles_module_options.domAPI = (styleDomAPI_default());
styles_module_options.insertStyleElement = (insertStyleElement_default());

var styles_module_update = injectStylesIntoStyleTag_default()(styles_module/* default */.A, styles_module_options);




       /* harmony default export */ const inputs_styles_module = (styles_module/* default */.A && styles_module/* default */.A.locals ? styles_module/* default */.A.locals : undefined);

;// ./resources/scripts/components/elements/inputs/Checkbox.tsx





/* harmony default export */ const inputs_Checkbox = (/*#__PURE__*/(0,react.forwardRef)((_ref, ref) => {
  let {
      className
    } = _ref,
    props = (0,objectWithoutProperties/* default */.A)(_ref, ["className"]);
  return /*#__PURE__*/react.createElement("input", (0,esm_extends/* default */.A)({
    ref: ref,
    type: 'checkbox',
    className: classnames_default()('form-input', inputs_styles_module.checkbox_input, className)
  }, props));
}));
;// ./resources/scripts/components/elements/inputs/InputField.tsx





var Variant;
(function (Variant) {
  Variant[Variant["Normal"] = 0] = "Normal";
  Variant[Variant["Snug"] = 1] = "Snug";
  Variant[Variant["Loose"] = 2] = "Loose";
})(Variant || (Variant = {}));
const Component = /*#__PURE__*/(0,react.forwardRef)((_ref, ref) => {
  let {
      className,
      variant
    } = _ref,
    props = (0,objectWithoutProperties/* default */.A)(_ref, ["className", "variant"]);
  return /*#__PURE__*/react.createElement("input", (0,esm_extends/* default */.A)({
    ref: ref,
    className: classnames_default()('form-input', inputs_styles_module.text_input, {
      [inputs_styles_module.loose]: variant === Variant.Loose
    }, className)
  }, props));
});
const InputField = Object.assign(Component, {
  Variants: Variant
});
/* harmony default export */ const inputs_InputField = (InputField);
;// ./resources/scripts/components/elements/inputs/index.ts


const inputs_Input = Object.assign({}, {
  Text: inputs_InputField,
  Checkbox: inputs_Checkbox
});


// EXTERNAL MODULE: ./node_modules/@floating-ui/react-dom-interactions/dist/floating-ui.react-dom-interactions.esm.js + 4 modules
var floating_ui_react_dom_interactions_esm = __webpack_require__(2130);
// EXTERNAL MODULE: ./node_modules/framer-motion/dist/es/index.mjs + 235 modules
var dist_es = __webpack_require__(3765);
;// ./resources/scripts/components/elements/tooltip/Tooltip.tsx



function Tooltip_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function Tooltip_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? Tooltip_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Tooltip_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }




const arrowSides = {
  top: 'bottom-[-6px] left-0',
  bottom: 'top-[-6px] left-0',
  right: 'top-0 left-[-6px]',
  left: 'top-0 right-[-6px]'
};
/* harmony default export */ const Tooltip = (_ref => {
  var _props$rest, _props$delay;
  let {
      children
    } = _ref,
    props = (0,objectWithoutProperties/* default */.A)(_ref, ["children"]);
  const arrowEl = (0,react.useRef)(null);
  const [open, setOpen] = (0,react.useState)(false);
  const {
    x,
    y,
    reference,
    floating,
    middlewareData,
    strategy,
    context
  } = (0,floating_ui_react_dom_interactions_esm/* useFloating */.we)({
    open,
    strategy: 'fixed',
    placement: props.placement || 'top',
    middleware: [(0,floating_ui_react_dom_interactions_esm/* offset */.cY)(props.arrow ? 10 : 6), (0,floating_ui_react_dom_interactions_esm/* flip */.UU)(), (0,floating_ui_react_dom_interactions_esm/* shift */.BN)({
      padding: 6
    }), (0,floating_ui_react_dom_interactions_esm/* arrow */.UE)({
      element: arrowEl,
      padding: 6
    })],
    onOpenChange: setOpen,
    whileElementsMounted: floating_ui_react_dom_interactions_esm/* autoUpdate */.ll
  });
  const interactions = props.interactions || ['hover', 'focus'];
  const {
    getReferenceProps,
    getFloatingProps
  } = (0,floating_ui_react_dom_interactions_esm/* useInteractions */.bv)([(0,floating_ui_react_dom_interactions_esm/* useHover */.Mk)(context, {
    restMs: (_props$rest = props.rest) !== null && _props$rest !== void 0 ? _props$rest : 30,
    delay: (_props$delay = props.delay) !== null && _props$delay !== void 0 ? _props$delay : 0,
    enabled: interactions.includes('hover')
  }), (0,floating_ui_react_dom_interactions_esm/* useFocus */.iQ)(context, {
    enabled: interactions.includes('focus')
  }), (0,floating_ui_react_dom_interactions_esm/* useClick */.kp)(context, {
    enabled: interactions.includes('click')
  }), (0,floating_ui_react_dom_interactions_esm/* useRole */.It)(context, {
    role: 'tooltip'
  }), (0,floating_ui_react_dom_interactions_esm/* useDismiss */.s9)(context)]);
  const side = arrowSides[(props.placement || 'top').split('-')[0]];
  const {
    x: ax,
    y: ay
  } = middlewareData.arrow || {};
  if (props.disabled) {
    return children;
  }
  return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/(0,react.cloneElement)(children, getReferenceProps(Tooltip_objectSpread({
    ref: reference
  }, children.props))), /*#__PURE__*/react.createElement(dist_es/* AnimatePresence */.Ny, null, open && /*#__PURE__*/react.createElement(dist_es/* motion */.PY.div, (0,esm_extends/* default */.A)({
    initial: {
      opacity: 0,
      scale: 0.85
    },
    animate: {
      opacity: 1,
      scale: 1
    },
    exit: {
      opacity: 0
    },
    transition: {
      type: 'spring',
      damping: 20,
      stiffness: 300,
      duration: 0.075
    }
  }, getFloatingProps({
    ref: floating,
    className: 'bg-gray-900 text-sm text-gray-200 px-3 py-2 rounded pointer-events-none max-w-[24rem]',
    style: {
      position: strategy,
      top: `${y || 0}px`,
      left: `${x || 0}px`
    }
  })), props.content, props.arrow && /*#__PURE__*/react.createElement("div", {
    ref: arrowEl,
    style: {
      transform: `translate(${Math.round(ax || 0)}px, ${Math.round(ay || 0)}px) rotate(45deg)`
    },
    className: classnames_default()('absolute bg-gray-900 w-3 h-3', side)
  }))));
});
;// ./resources/scripts/api/account/enableAccountTwoFactor.ts

/* harmony default export */ const enableAccountTwoFactor = (async (code, password) => {
  const {
    data
  } = await http/* default */.Ay.post('/api/client/account/two-factor', {
    code,
    password
  });
  return data.attributes.tokens;
});
;// ./resources/scripts/hoc/asDialog.tsx




function asDialog(initialProps) {
  return function (Component) {
    return function (_ref) {
      let {
          open,
          onClose
        } = _ref,
        rest = (0,objectWithoutProperties/* default */.A)(_ref, ["open", "onClose"]);
      const [props, setProps] = (0,react.useState)(initialProps || {});
      return /*#__PURE__*/react.createElement(dialog/* DialogWrapperContext */.$M.Provider, {
        value: {
          props,
          setProps,
          close: onClose
        }
      }, /*#__PURE__*/react.createElement(dialog/* Dialog */.lG, (0,esm_extends/* default */.A)({}, props, {
        open: open,
        onClose: onClose
      }), /*#__PURE__*/react.createElement(Component, rest)));
    };
  };
}
/* harmony default export */ const hoc_asDialog = (asDialog);
;// ./resources/scripts/components/dashboard/forms/SetupTOTPDialog.tsx


function SetupTOTPDialog_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function SetupTOTPDialog_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? SetupTOTPDialog_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : SetupTOTPDialog_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }














const ConfigureTwoFactorForm = _ref => {
  let {
    onTokens
  } = _ref;
  const [submitting, setSubmitting] = (0,react.useState)(false);
  const [value, setValue] = (0,react.useState)('');
  const [password, setPassword] = (0,react.useState)('');
  const [token, setToken] = (0,react.useState)(null);
  const {
    clearAndAddHttpError
  } = (0,useFlash/* useFlashKey */.H)('account:two-step');
  const updateUserData = (0,easy_peasy/* useStoreActions */.E9)(actions => actions.user.updateUserData);
  const {
    close,
    setProps
  } = (0,react.useContext)(dialog/* DialogWrapperContext */.$M);
  (0,react.useEffect)(() => {
    getTwoFactorTokenData().then(setToken).catch(error => clearAndAddHttpError(error));
  }, []);
  (0,react.useEffect)(() => {
    setProps(state => SetupTOTPDialog_objectSpread(SetupTOTPDialog_objectSpread({}, state), {}, {
      preventExternalClose: submitting
    }));
  }, [submitting]);
  const submit = e => {
    e.preventDefault();
    e.stopPropagation();
    if (submitting) return;
    setSubmitting(true);
    clearAndAddHttpError();
    enableAccountTwoFactor(value, password).then(tokens => {
      updateUserData({
        useTotp: true
      });
      onTokens(tokens);
    }).catch(error => {
      clearAndAddHttpError(error);
      setSubmitting(false);
    });
  };
  return /*#__PURE__*/react.createElement("form", {
    id: 'enable-totp-form',
    onSubmit: submit
  }, /*#__PURE__*/react.createElement(FlashMessageRender/* default */.A, {
    byKey: 'account:two-step',
    className: 'mt-4'
  }), /*#__PURE__*/react.createElement("div", {
    className: 'flex items-center justify-center w-56 h-56 p-2 bg-gray-50 shadow mx-auto mt-6'
  }, !token ? /*#__PURE__*/react.createElement(Spinner/* default */.A, null) : /*#__PURE__*/react.createElement(_StyledQRCode, {
    renderAs: 'svg',
    value: token.image_url_data
  })), /*#__PURE__*/react.createElement(elements_CopyOnClick, {
    text: token === null || token === void 0 ? void 0 : token.secret
  }, /*#__PURE__*/react.createElement("p", {
    className: 'font-mono text-sm text-gray-100 text-center mt-2'
  }, (token === null || token === void 0 ? void 0 : token.secret.match(/.{1,4}/g).join(' ')) || 'Loading...')), /*#__PURE__*/react.createElement("p", {
    id: 'totp-code-description',
    className: 'mt-6'
  }, "Scan the QR code above using the two-step authentication app of your choice. Then, enter the 6-digit code generated into the field below."), /*#__PURE__*/react.createElement(inputs_Input.Text, {
    "aria-labelledby": 'totp-code-description',
    variant: inputs_Input.Text.Variants.Loose,
    value: value,
    onChange: e => setValue(e.currentTarget.value),
    className: 'mt-3',
    placeholder: '000000',
    type: 'text',
    inputMode: 'numeric',
    autoComplete: 'one-time-code',
    pattern: '\\d{6}'
  }), /*#__PURE__*/react.createElement("label", {
    htmlFor: 'totp-password',
    className: 'block mt-3'
  }, "Account Password"), /*#__PURE__*/react.createElement(inputs_Input.Text, {
    variant: inputs_Input.Text.Variants.Loose,
    className: 'mt-1',
    type: 'password',
    value: password,
    onChange: e => setPassword(e.currentTarget.value)
  }), /*#__PURE__*/react.createElement(dialog/* Dialog */.lG.Footer, null, /*#__PURE__*/react.createElement(elements_button/* Button */.$.Text, {
    onClick: close
  }, "Cancel"), /*#__PURE__*/react.createElement(Tooltip, {
    disabled: password.length > 0 && value.length === 6,
    content: !token ? 'Waiting for QR code to load...' : 'You must enter the 6-digit code and your password to continue.',
    delay: 100
  }, /*#__PURE__*/react.createElement(elements_button/* Button */.$, {
    disabled: !token || value.length !== 6 || !password.length,
    type: 'submit',
    form: 'enable-totp-form'
  }, "Enable"))));
};
/* harmony default export */ const SetupTOTPDialog = (hoc_asDialog({
  title: 'Enable Two-Step Verification',
  description: "Help protect your account from unauthorized access. You'll be prompted for a verification code each time you sign in."
})(ConfigureTwoFactorForm));
var _StyledQRCode = (0,styled_components_browser_esm/* default */.Ay)((lib_default())).withConfig({
  displayName: "SetupTOTPDialog___StyledQRCode",
  componentId: "sc-3qbd2-0"
})({
  "width": "100%",
  "height": "100%",
  "--tw-shadow": "0 0 #0000",
  "boxShadow": "var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)"
});
// EXTERNAL MODULE: ./node_modules/@heroicons/react/outline/esm/index.js + 230 modules
var outline_esm = __webpack_require__(8282);
;// ./resources/scripts/components/elements/alert/Alert.tsx



/* harmony default export */ const Alert = (_ref => {
  let {
    type,
    className,
    children
  } = _ref;
  return /*#__PURE__*/react.createElement("div", {
    className: classnames_default()('flex items-center border-l-8 text-gray-50 rounded-md shadow px-4 py-3', {
      ['border-red-500 bg-red-500/25']: type === 'danger',
      ['border-yellow-500 bg-yellow-500/25']: type === 'warning'
    }, className)
  }, type === 'danger' ? /*#__PURE__*/react.createElement(outline_esm/* ShieldExclamationIcon */.icp, {
    className: 'w-6 h-6 text-red-400 mr-2'
  }) : /*#__PURE__*/react.createElement(outline_esm/* ExclamationIcon */.hZx, {
    className: 'w-6 h-6 text-yellow-500 mr-2'
  }), children);
});
;// ./resources/scripts/components/elements/alert/index.ts

;// ./resources/scripts/components/dashboard/forms/RecoveryTokensDialog.tsx





/* harmony default export */ const RecoveryTokensDialog = (_ref => {
  let {
    tokens,
    open,
    onClose
  } = _ref;
  const grouped = [];
  tokens.forEach((token, index) => {
    if (index % 2 === 0) {
      grouped.push([token, tokens[index + 1] || '']);
    }
  });
  return /*#__PURE__*/react.createElement(dialog/* Dialog */.lG, {
    open: open,
    onClose: onClose,
    title: 'Two-Step Authentication Enabled',
    description: 'Store the codes below somewhere safe. If you lose access to your phone you can use these backup codes to sign in.',
    hideCloseIcon: true,
    preventExternalClose: true
  }, /*#__PURE__*/react.createElement(dialog/* Dialog */.lG.Icon, {
    position: 'container',
    type: 'success'
  }), /*#__PURE__*/react.createElement(elements_CopyOnClick, {
    text: tokens.join('\n'),
    showInNotification: false
  }, /*#__PURE__*/react.createElement("pre", {
    className: 'bg-gray-800 rounded p-2 mt-6'
  }, grouped.map(value => /*#__PURE__*/react.createElement("span", {
    key: value.join('_'),
    className: 'block'
  }, value[0], /*#__PURE__*/react.createElement("span", {
    className: 'mx-2 selection:bg-gray-800'
  }, "\xA0"), value[1], /*#__PURE__*/react.createElement("span", {
    className: 'selection:bg-gray-800'
  }, "\xA0"))))), /*#__PURE__*/react.createElement(Alert, {
    type: 'danger',
    className: 'mt-3'
  }, "These codes will not be shown again."), /*#__PURE__*/react.createElement(dialog/* Dialog */.lG.Footer, null, /*#__PURE__*/react.createElement(elements_button/* Button */.$.Text, {
    onClick: onClose
  }, "Done")));
});
;// ./resources/scripts/api/account/disableAccountTwoFactor.ts

function disableAccountTwoFactor(password) {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.post('/api/client/account/two-factor/disable', {
      password
    }).then(() => resolve()).catch(reject);
  });
}
/* harmony default export */ const account_disableAccountTwoFactor = (disableAccountTwoFactor);
;// ./resources/scripts/components/dashboard/forms/DisableTOTPDialog.tsx

function DisableTOTPDialog_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function DisableTOTPDialog_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? DisableTOTPDialog_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : DisableTOTPDialog_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }










const DisableTOTPDialog = () => {
  const [submitting, setSubmitting] = (0,react.useState)(false);
  const [password, setPassword] = (0,react.useState)('');
  const {
    clearAndAddHttpError
  } = (0,useFlash/* useFlashKey */.H)('account:two-step');
  const {
    close,
    setProps
  } = (0,react.useContext)(dialog/* DialogWrapperContext */.$M);
  const updateUserData = (0,hooks/* useStoreActions */.E9)(actions => actions.user.updateUserData);
  (0,react.useEffect)(() => {
    setProps(state => DisableTOTPDialog_objectSpread(DisableTOTPDialog_objectSpread({}, state), {}, {
      preventExternalClose: submitting
    }));
  }, [submitting]);
  const submit = e => {
    e.preventDefault();
    e.stopPropagation();
    if (submitting) return;
    setSubmitting(true);
    clearAndAddHttpError();
    account_disableAccountTwoFactor(password).then(() => {
      updateUserData({
        useTotp: false
      });
      close();
    }).catch(clearAndAddHttpError).then(() => setSubmitting(false));
  };
  return /*#__PURE__*/react.createElement("form", {
    id: 'disable-totp-form',
    className: 'mt-6',
    onSubmit: submit
  }, /*#__PURE__*/react.createElement(FlashMessageRender/* default */.A, {
    byKey: 'account:two-step',
    className: '-mt-2 mb-6'
  }), /*#__PURE__*/react.createElement("label", {
    className: 'block pb-1',
    htmlFor: 'totp-password'
  }, "Password"), /*#__PURE__*/react.createElement(inputs_Input.Text, {
    id: 'totp-password',
    type: 'password',
    variant: inputs_Input.Text.Variants.Loose,
    value: password,
    onChange: e => setPassword(e.currentTarget.value)
  }), /*#__PURE__*/react.createElement(dialog/* Dialog */.lG.Footer, null, /*#__PURE__*/react.createElement(elements_button/* Button */.$.Text, {
    onClick: close
  }, "Cancel"), /*#__PURE__*/react.createElement(Tooltip, {
    delay: 100,
    disabled: password.length > 0,
    content: 'You must enter your account password to continue.'
  }, /*#__PURE__*/react.createElement(elements_button/* Button */.$.Danger, {
    type: 'submit',
    form: 'disable-totp-form',
    disabled: submitting || !password.length
  }, "Disable"))));
};
/* harmony default export */ const forms_DisableTOTPDialog = (hoc_asDialog({
  title: 'Disable Two-Step Verification',
  description: 'Disabling two-step verification will make your account less secure.'
})(DisableTOTPDialog));
;// ./resources/scripts/components/dashboard/forms/ConfigureTwoFactorForm.tsx









/* harmony default export */ const forms_ConfigureTwoFactorForm = (() => {
  const [tokens, setTokens] = (0,react.useState)([]);
  const [visible, setVisible] = (0,react.useState)(null);
  const isEnabled = (0,easy_peasy/* useStoreState */.O$)(state => state.user.data.useTotp);
  const {
    clearAndAddHttpError
  } = (0,useFlash/* useFlashKey */.H)('account:two-step');
  (0,react.useEffect)(() => {
    return () => {
      clearAndAddHttpError();
    };
  }, [visible]);
  const onTokens = tokens => {
    setTokens(tokens);
    setVisible(null);
  };
  return /*#__PURE__*/react.createElement("div", null, /*#__PURE__*/react.createElement(SetupTOTPDialog, {
    open: visible === 'enable',
    onClose: () => setVisible(null),
    onTokens: onTokens
  }), /*#__PURE__*/react.createElement(RecoveryTokensDialog, {
    tokens: tokens,
    open: tokens.length > 0,
    onClose: () => setTokens([])
  }), /*#__PURE__*/react.createElement(forms_DisableTOTPDialog, {
    open: visible === 'disable',
    onClose: () => setVisible(null)
  }), /*#__PURE__*/react.createElement(ConfigureTwoFactorForm_StyledP, null, isEnabled ? 'Two-step verification is currently enabled on your account.' : 'You do not currently have two-step verification enabled on your account. Click the button below to begin configuring it.'), /*#__PURE__*/react.createElement(ConfigureTwoFactorForm_StyledDiv, null, isEnabled ? /*#__PURE__*/react.createElement(elements_button/* Button */.$.Danger, {
    onClick: () => setVisible('disable')
  }, "Disable Two-Step") : /*#__PURE__*/react.createElement(elements_button/* Button */.$, {
    onClick: () => setVisible('enable')
  }, "Enable Two-Step")));
});
var ConfigureTwoFactorForm_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "ConfigureTwoFactorForm___StyledP",
  componentId: "sc-1d1guij-0"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem"
});
var ConfigureTwoFactorForm_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ConfigureTwoFactorForm___StyledDiv",
  componentId: "sc-1d1guij-1"
})({
  "marginTop": "1.5rem"
});
// EXTERNAL MODULE: ./resources/scripts/theme.ts + 1 modules
var scripts_theme = __webpack_require__(502);
// EXTERNAL MODULE: ./resources/scripts/components/MessageBox.tsx
var MessageBox = __webpack_require__(8398);
;// ./resources/scripts/components/dashboard/AccountOverviewContainer.tsx











const AccountOverviewContainer_Container = /*#__PURE__*/styled_components_browser_esm/* default */.Ay.div.withConfig({
  displayName: "AccountOverviewContainer__Container",
  componentId: "sc-12to0iy-0"
})(["", ";& > div{", ";", " ", "}"], {
  "display": "flex",
  "flexWrap": "wrap"
}, {
  "width": "100%"
}, (0,scripts_theme/* breakpoint */.C)('sm')`
      width: calc(50% - 1rem);
    `, (0,scripts_theme/* breakpoint */.C)('md')`
      ${{
  "width": "auto",
  "flex": "1 1 0%"
}};
    `);
/* harmony default export */ const AccountOverviewContainer = (() => {
  const {
    state
  } = (0,react_router_dom/* useLocation */.zy)();
  return /*#__PURE__*/react.createElement(PageContentBlock/* default */.A, {
    title: 'Account Overview',
    className: 'bh-account-page'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'bh-page-heading'
  }, /*#__PURE__*/react.createElement("h1", null, "Account settings"), /*#__PURE__*/react.createElement("p", null, "Manage your profile and account security.")), (state === null || state === void 0 ? void 0 : state.twoFactorRedirect) && /*#__PURE__*/react.createElement(MessageBox/* default */.A, {
    title: '2-Factor Required',
    type: 'error'
  }, "Your account must have two-factor authentication enabled in order to continue."), /*#__PURE__*/react.createElement(PersonalTheme, null), /*#__PURE__*/react.createElement("div", {
    className: 'bh-account-grid'
  }, /*#__PURE__*/react.createElement(elements_ContentBox, {
    title: 'Update Password',
    showFlashes: 'account:password'
  }, /*#__PURE__*/react.createElement(UpdatePasswordForm, null)), /*#__PURE__*/react.createElement(elements_ContentBox, {
    title: 'Update Email Address',
    showFlashes: 'account:email'
  }, /*#__PURE__*/react.createElement(UpdateEmailAddressForm, null)), /*#__PURE__*/react.createElement(elements_ContentBox, {
    title: 'Two-Step Verification'
  }, /*#__PURE__*/react.createElement(forms_ConfigureTwoFactorForm, null))));
});
;// ./resources/scripts/api/account/getApiKeys.ts

const rawDataToApiKey = data => ({
  identifier: data.identifier,
  description: data.description,
  allowedIps: data.allowed_ips,
  createdAt: data.created_at ? new Date(data.created_at) : null,
  lastUsedAt: data.last_used_at ? new Date(data.last_used_at) : null
});
/* harmony default export */ const getApiKeys = (() => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.get('/api/client/account/api-keys').then(_ref => {
      let {
        data
      } = _ref;
      return resolve((data.data || []).map(d => rawDataToApiKey(d.attributes)));
    }).catch(reject);
  });
});
;// ./resources/scripts/api/account/createApiKey.ts

function createApiKey_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function createApiKey_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? createApiKey_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : createApiKey_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }


/* harmony default export */ const createApiKey = ((description, allowedIps) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.post('/api/client/account/api-keys', {
      description,
      allowed_ips: allowedIps.length > 0 ? allowedIps.split('\n') : []
    }).then(_ref => {
      var _data$meta$secret_tok, _data$meta;
      let {
        data
      } = _ref;
      return resolve(createApiKey_objectSpread(createApiKey_objectSpread({}, rawDataToApiKey(data.attributes)), {}, {
        // eslint-disable-next-line camelcase
        secretToken: (_data$meta$secret_tok = (_data$meta = data.meta) === null || _data$meta === void 0 ? void 0 : _data$meta.secret_token) !== null && _data$meta$secret_tok !== void 0 ? _data$meta$secret_tok : ''
      }));
    }).catch(reject);
  });
});
;// ./resources/scripts/components/dashboard/ApiKeyModal.tsx










const ApiKeyModal = _ref => {
  let {
    apiKey
  } = _ref;
  const {
    dismiss
  } = (0,react.useContext)(ModalContext/* default */.A);
  return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(ApiKeyModal_StyledH, null, "Your API Key"), /*#__PURE__*/react.createElement(ApiKeyModal_StyledP, null, "The API key you have requested is shown below. Please store this in a safe location, it will not be shown again."), /*#__PURE__*/react.createElement(_StyledPre, null, /*#__PURE__*/react.createElement(elements_CopyOnClick, {
    text: apiKey
  }, /*#__PURE__*/react.createElement(ApiKeyModal_StyledCode, null, apiKey))), /*#__PURE__*/react.createElement(ApiKeyModal_StyledDiv, null, /*#__PURE__*/react.createElement(Button/* default */.Ay, {
    type: 'button',
    onClick: () => dismiss()
  }, "Close")));
};
ApiKeyModal.displayName = 'ApiKeyModal';
/* harmony default export */ const dashboard_ApiKeyModal = ((0,asModal/* default */.A)({
  closeOnEscape: false,
  closeOnBackground: false
})(ApiKeyModal));
var ApiKeyModal_StyledH = (0,styled_components_browser_esm/* default */.Ay)("h3").withConfig({
  displayName: "ApiKeyModal___StyledH",
  componentId: "sc-s6pcab-0"
})({
  "marginBottom": "1.5rem",
  "fontSize": "1.5rem",
  "lineHeight": "2rem"
});
var ApiKeyModal_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "ApiKeyModal___StyledP",
  componentId: "sc-s6pcab-1"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "marginBottom": "1.5rem"
});
var _StyledPre = (0,styled_components_browser_esm/* default */.Ay)("pre").withConfig({
  displayName: "ApiKeyModal___StyledPre",
  componentId: "sc-s6pcab-2"
})({
  "overflowX": "scroll",
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(16, 16, 18, var(--tw-bg-opacity))",
  "borderRadius": "0.25rem",
  "paddingTop": "0.5rem",
  "paddingBottom": "0.5rem",
  "paddingLeft": "1rem",
  "paddingRight": "1rem",
  "fontFamily": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace"
});
var ApiKeyModal_StyledCode = (0,styled_components_browser_esm/* default */.Ay)("code").withConfig({
  displayName: "ApiKeyModal___StyledCode",
  componentId: "sc-s6pcab-3"
})({
  "fontFamily": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace"
});
var ApiKeyModal_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ApiKeyModal___StyledDiv",
  componentId: "sc-s6pcab-4"
})({
  "display": "flex",
  "justifyContent": "flex-end",
  "marginTop": "1.5rem"
});
;// ./resources/scripts/components/dashboard/forms/CreateApiKeyForm.tsx













const CustomTextarea = /*#__PURE__*/(0,styled_components_browser_esm/* default */.Ay)(Input/* Textarea */.T).withConfig({
  displayName: "CreateApiKeyForm__CustomTextarea",
  componentId: "sc-lcvdq4-0"
})(["", ""], {
  "height": "8rem"
});
/* harmony default export */ const CreateApiKeyForm = (_ref => {
  let {
    onKeyCreated
  } = _ref;
  const [apiKey, setApiKey] = (0,react.useState)('');
  const {
    addError,
    clearFlashes
  } = (0,easy_peasy/* useStoreActions */.E9)(actions => actions.flashes);
  const submit = (values, _ref2) => {
    let {
      setSubmitting,
      resetForm
    } = _ref2;
    clearFlashes('account');
    createApiKey(values.description, values.allowedIps).then(_ref3 => {
      let {
          secretToken
        } = _ref3,
        key = (0,objectWithoutProperties/* default */.A)(_ref3, ["secretToken"]);
      resetForm();
      setSubmitting(false);
      setApiKey(`${key.identifier}${secretToken}`);
      onKeyCreated(key);
    }).catch(error => {
      console.error(error);
      addError({
        key: 'account',
        message: (0,http/* httpErrorToHuman */.Tn)(error)
      });
      setSubmitting(false);
    });
  };
  return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(dashboard_ApiKeyModal, {
    visible: apiKey.length > 0,
    onModalDismissed: () => setApiKey(''),
    apiKey: apiKey
  }), /*#__PURE__*/react.createElement(formik_esm/* Formik */.l1, {
    onSubmit: submit,
    initialValues: {
      description: '',
      allowedIps: ''
    },
    validationSchema: (0,es/* object */.Ik)().shape({
      allowedIps: (0,es/* string */.Yj)(),
      description: (0,es/* string */.Yj)().required().min(4)
    })
  }, _ref4 => {
    let {
      isSubmitting
    } = _ref4;
    return /*#__PURE__*/react.createElement(formik_esm/* Form */.lV, null, /*#__PURE__*/react.createElement(SpinnerOverlay/* default */.A, {
      visible: isSubmitting
    }), /*#__PURE__*/react.createElement(_StyledFormikFieldWrapper, {
      label: 'Description',
      name: 'description',
      description: 'A description of this API key.'
    }, /*#__PURE__*/react.createElement(formik_esm/* Field */.D0, {
      name: 'description',
      as: Input/* default */.A
    })), /*#__PURE__*/react.createElement(FormikFieldWrapper/* default */.A, {
      label: 'Allowed IPs',
      name: 'allowedIps',
      description: 'Leave blank to allow any IP address to use this API key, otherwise provide each IP address on a new line.'
    }, /*#__PURE__*/react.createElement(formik_esm/* Field */.D0, {
      name: 'allowedIps',
      as: CustomTextarea
    })), /*#__PURE__*/react.createElement(CreateApiKeyForm_StyledDiv, null, /*#__PURE__*/react.createElement(Button/* default */.Ay, null, "Create")));
  }));
});
var _StyledFormikFieldWrapper = /*#__PURE__*/(0,styled_components_browser_esm/* default */.Ay)(FormikFieldWrapper/* default */.A).withConfig({
  displayName: "CreateApiKeyForm___StyledFormikFieldWrapper",
  componentId: "sc-lcvdq4-1"
})({
  "marginBottom": "1.5rem"
});
var CreateApiKeyForm_StyledDiv = /*#__PURE__*/(0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "CreateApiKeyForm___StyledDiv",
  componentId: "sc-lcvdq4-2"
})({
  "display": "flex",
  "justifyContent": "flex-end",
  "marginTop": "1.5rem"
});
;// ./resources/scripts/api/account/deleteApiKey.ts

/* harmony default export */ const deleteApiKey = (identifier => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.delete(`/api/client/account/api-keys/${identifier}`).then(() => resolve()).catch(reject);
  });
});
;// ./resources/scripts/components/dashboard/AccountApiContainer.tsx




























/* harmony default export */ const AccountApiContainer = (() => {
  const [deleteIdentifier, setDeleteIdentifier] = (0,react.useState)('');
  const [keys, setKeys] = (0,react.useState)([]);
  const [loading, setLoading] = (0,react.useState)(true);
  const {
    clearAndAddHttpError
  } = (0,useFlash/* useFlashKey */.H)('account');
  (0,react.useEffect)(() => {
    getApiKeys().then(keys => setKeys(keys)).then(() => setLoading(false)).catch(error => clearAndAddHttpError(error));
  }, []);
  const doDeletion = identifier => {
    setLoading(true);
    clearAndAddHttpError();
    deleteApiKey(identifier).then(() => setKeys(s => [...(s || []).filter(key => key.identifier !== identifier)])).catch(error => clearAndAddHttpError(error)).then(() => {
      setLoading(false);
      setDeleteIdentifier('');
    });
  };
  return /*#__PURE__*/react.createElement(PageContentBlock/* default */.A, {
    title: 'Account API'
  }, /*#__PURE__*/react.createElement(FlashMessageRender/* default */.A, {
    byKey: 'account'
  }), /*#__PURE__*/react.createElement(AccountApiContainer_StyledDiv, null, /*#__PURE__*/react.createElement(_StyledContentBox, {
    title: 'Create API Key'
  }, /*#__PURE__*/react.createElement(CreateApiKeyForm, {
    onKeyCreated: key => setKeys(s => [...s, key])
  })), /*#__PURE__*/react.createElement(_StyledContentBox2, {
    title: 'API Keys'
  }, /*#__PURE__*/react.createElement(SpinnerOverlay/* default */.A, {
    visible: loading
  }), /*#__PURE__*/react.createElement(dialog/* Dialog */.lG.Confirm, {
    title: 'Delete API Key',
    confirm: 'Delete Key',
    open: !!deleteIdentifier,
    onClose: () => setDeleteIdentifier(''),
    onConfirmed: () => doDeletion(deleteIdentifier)
  }, "All requests using the ", /*#__PURE__*/react.createElement(Code, null, deleteIdentifier), " key will be invalidated."), keys.length === 0 ? /*#__PURE__*/react.createElement(AccountApiContainer_StyledP, null, loading ? 'Loading...' : 'No API keys exist for this account.') : keys.map((key, index) => /*#__PURE__*/react.createElement(AccountApiContainer_StyledGreyRowBox, {
    key: key.identifier,
    $_css: [{
      "--tw-bg-opacity": "1",
      "backgroundColor": "rgba(48, 48, 52, var(--tw-bg-opacity))",
      "display": "flex",
      "alignItems": "center"
    }, index > 0 && {
      "marginTop": "0.5rem"
    }]
  }, /*#__PURE__*/react.createElement(AccountApiContainer_StyledFontAwesomeIcon, {
    icon: free_solid_svg_icons_index_es/* faKey */.bMg
  }), /*#__PURE__*/react.createElement(AccountApiContainer_StyledDiv2, null, /*#__PURE__*/react.createElement(AccountApiContainer_StyledP2, null, key.description), /*#__PURE__*/react.createElement(AccountApiContainer_StyledP3, null, "Last used:\xA0", key.lastUsedAt ? (0,date_fns_esm/* format */.GPZ)(key.lastUsedAt, 'MMM do, yyyy HH:mm') : 'Never')), /*#__PURE__*/react.createElement(AccountApiContainer_StyledP4, null, /*#__PURE__*/react.createElement(AccountApiContainer_StyledCode, null, key.identifier)), /*#__PURE__*/react.createElement(AccountApiContainer_StyledButton, {
    onClick: () => setDeleteIdentifier(key.identifier)
  }, /*#__PURE__*/react.createElement(AccountApiContainer_StyledFontAwesomeIcon2, {
    icon: free_solid_svg_icons_index_es/* faTrashAlt */.BeE
  })))))));
});
var AccountApiContainer_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "AccountApiContainer___StyledDiv",
  componentId: "sc-1c4s3nm-0"
})({
  "flexWrap": "nowrap",
  "marginTop": "2.5rem",
  "marginBottom": "2.5rem",
  "@media (min-width: 768px)": {
    "display": "flex"
  }
});
var _StyledContentBox = (0,styled_components_browser_esm/* default */.Ay)(elements_ContentBox).withConfig({
  displayName: "AccountApiContainer___StyledContentBox",
  componentId: "sc-1c4s3nm-1"
})({
  "flex": "none",
  "width": "100%",
  "@media (min-width: 768px)": {
    "width": "50%"
  }
});
var _StyledContentBox2 = (0,styled_components_browser_esm/* default */.Ay)(elements_ContentBox).withConfig({
  displayName: "AccountApiContainer___StyledContentBox2",
  componentId: "sc-1c4s3nm-2"
})({
  "flex": "1 1 0%",
  "overflow": "hidden",
  "marginTop": "2rem",
  "@media (min-width: 768px)": {
    "marginTop": "0px",
    "marginLeft": "2rem"
  }
});
var AccountApiContainer_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "AccountApiContainer___StyledP",
  componentId: "sc-1c4s3nm-3"
})({
  "textAlign": "center",
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem"
});
var AccountApiContainer_StyledGreyRowBox = (0,styled_components_browser_esm/* default */.Ay)(GreyRowBox).withConfig({
  displayName: "AccountApiContainer___StyledGreyRowBox",
  componentId: "sc-1c4s3nm-4"
})(["", ""], p => p.$_css);
var AccountApiContainer_StyledFontAwesomeIcon = (0,styled_components_browser_esm/* default */.Ay)(index_es/* FontAwesomeIcon */.g).withConfig({
  displayName: "AccountApiContainer___StyledFontAwesomeIcon",
  componentId: "sc-1c4s3nm-5"
})({
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))"
});
var AccountApiContainer_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "AccountApiContainer___StyledDiv2",
  componentId: "sc-1c4s3nm-6"
})({
  "marginLeft": "1rem",
  "flex": "1 1 0%",
  "overflow": "hidden"
});
var AccountApiContainer_StyledP2 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "AccountApiContainer___StyledP2",
  componentId: "sc-1c4s3nm-7"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "overflowWrap": "break-word"
});
var AccountApiContainer_StyledP3 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "AccountApiContainer___StyledP3",
  componentId: "sc-1c4s3nm-8"
})({
  "fontSize": "0.625rem",
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))",
  "textTransform": "uppercase"
});
var AccountApiContainer_StyledP4 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "AccountApiContainer___StyledP4",
  componentId: "sc-1c4s3nm-9"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "marginLeft": "1rem",
  "display": "none",
  "@media (min-width: 768px)": {
    "display": "block"
  }
});
var AccountApiContainer_StyledCode = (0,styled_components_browser_esm/* default */.Ay)("code").withConfig({
  displayName: "AccountApiContainer___StyledCode",
  componentId: "sc-1c4s3nm-10"
})({
  "fontFamily": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace",
  "paddingTop": "0.25rem",
  "paddingBottom": "0.25rem",
  "paddingLeft": "0.5rem",
  "paddingRight": "0.5rem",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(16, 16, 18, var(--tw-bg-opacity))",
  "borderRadius": "0.25rem"
});
var AccountApiContainer_StyledButton = (0,styled_components_browser_esm/* default */.Ay)("button").withConfig({
  displayName: "AccountApiContainer___StyledButton",
  componentId: "sc-1c4s3nm-11"
})({
  "marginLeft": "1rem",
  "padding": "0.5rem",
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem"
});
var AccountApiContainer_StyledFontAwesomeIcon2 = (0,styled_components_browser_esm/* default */.Ay)(index_es/* FontAwesomeIcon */.g).withConfig({
  displayName: "AccountApiContainer___StyledFontAwesomeIcon2",
  componentId: "sc-1c4s3nm-12"
})({
  "--tw-text-opacity": "1",
  "color": "rgba(121, 110, 148, var(--tw-text-opacity))",
  ":hover": {
    "--tw-text-opacity": "1",
    "color": "rgba(248, 113, 113, var(--tw-text-opacity))"
  },
  "transitionProperty": "background-color, border-color, color, fill, stroke",
  "transitionTimingFunction": "cubic-bezier(0.4, 0, 0.2, 1)",
  "transitionDuration": "150ms"
});
// EXTERNAL MODULE: ./resources/scripts/api/definitions/user/models.d.ts
var models_d = __webpack_require__(4881);
;// ./resources/scripts/api/definitions/helpers.ts

const isList = data => data.object === 'list';
function transform(data, transformer) {
  let missing = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : undefined;
  if (data === undefined || data === null) {
    return missing;
  }
  if (isList(data)) {
    return data.data.map(transformer);
  }
  if (!data || !data.attributes || data.object === 'null_resource') {
    return missing;
  }
  return transformer(data);
}
function toPaginatedSet(response, transformer) {
  return {
    items: transform(response, transformer),
    pagination: (0,http/* getPaginationSet */.po)(response.meta.pagination)
  };
}

;// ./resources/scripts/api/definitions/user/transformers.ts


class Transformers {}
(0,defineProperty/* default */.A)(Transformers, "toSSHKey", data => {
  return {
    name: data.name,
    publicKey: data.public_key,
    fingerprint: data.fingerprint,
    createdAt: new Date(data.created_at)
  };
});
(0,defineProperty/* default */.A)(Transformers, "toUser", _ref => {
  let {
    attributes
  } = _ref;
  return {
    uuid: attributes.uuid,
    username: attributes.username,
    email: attributes.email,
    image: attributes.image,
    twoFactorEnabled: attributes['2fa_enabled'],
    permissions: attributes.permissions || [],
    createdAt: new Date(attributes.created_at),
    can(permission) {
      return this.permissions.includes(permission);
    }
  };
});
(0,defineProperty/* default */.A)(Transformers, "toActivityLog", _ref2 => {
  var _attributes$has_addit;
  let {
    attributes
  } = _ref2;
  const {
    actor
  } = attributes.relationships || {};
  return {
    id: attributes.id,
    batch: attributes.batch,
    event: attributes.event,
    ip: attributes.ip,
    isApi: attributes.is_api,
    description: attributes.description,
    properties: attributes.properties,
    hasAdditionalMetadata: (_attributes$has_addit = attributes.has_additional_metadata) !== null && _attributes$has_addit !== void 0 ? _attributes$has_addit : false,
    timestamp: new Date(attributes.timestamp),
    relationships: {
      actor: transform(actor, Transformers.toUser, null)
    }
  };
});
class MetaTransformers {}
;// ./resources/scripts/api/definitions/user/index.ts


;// ./resources/scripts/plugins/useSWRKey.ts




// eslint-disable-next-line @typescript-eslint/ban-types

function useSWRKey(context) {
  let prefix = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  const key = (0,useDeepCompareMemo/* useDeepCompareMemo */.l)(() => {
    return (Array.isArray(context) ? context : [context]).map(value => JSON.stringify(value)).join(':');
  }, [context]);
  if (!key.trim().length) {
    throw new Error('Must provide a valid context key to "useSWRKey".');
  }
  return `swr::${prefix ? `${prefix}:` : ''}${key.trim()}`;
}
function useServerSWRKey(context) {
  const uuid = state_server/* ServerContext */.P.useStoreState(state => {
    var _state$server$data;
    return (_state$server$data = state.server.data) === null || _state$server$data === void 0 ? void 0 : _state$server$data.uuid;
  });
  return useSWRKey(context, `server:${uuid}`);
}
function useUserSWRKey(context) {
  const uuid = (0,hooks/* useStoreState */.O$)(state => {
    var _state$user$data;
    return (_state$user$data = state.user.data) === null || _state$user$data === void 0 ? void 0 : _state$user$data.uuid;
  });
  return useSWRKey(context, `user:${uuid}`);
}
/* harmony default export */ const plugins_useSWRKey = ((/* unused pure expression or super */ null && (useSWRKey)));

;// ./resources/scripts/api/account/ssh-keys.ts

function ssh_keys_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function ssh_keys_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ssh_keys_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ssh_keys_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }




const useSSHKeys = config => {
  const key = useUserSWRKey(['account', 'ssh-keys']);
  return (0,esm/* default */.Ay)(key, async () => {
    const {
      data
    } = await http/* default */.Ay.get('/api/client/account/ssh-keys');
    return data.data.map(datum => {
      return Transformers.toSSHKey(datum.attributes);
    });
  }, ssh_keys_objectSpread({
    revalidateOnMount: false
  }, config || {}));
};
const createSSHKey = async (name, publicKey) => {
  const {
    data
  } = await http/* default */.Ay.post('/api/client/account/ssh-keys', {
    name,
    public_key: publicKey
  });
  return Transformers.toSSHKey(data.attributes);
};
const deleteSSHKey = async fingerprint => await http/* default */.Ay.post('/api/client/account/ssh-keys/remove', {
  fingerprint
});

;// ./resources/scripts/components/dashboard/ssh/CreateSSHKeyForm.tsx










const CreateSSHKeyForm_CustomTextarea = /*#__PURE__*/(0,styled_components_browser_esm/* default */.Ay)(Input/* Textarea */.T).withConfig({
  displayName: "CreateSSHKeyForm__CustomTextarea",
  componentId: "sc-plts88-0"
})(["", ""], {
  "height": "8rem"
});
/* harmony default export */ const CreateSSHKeyForm = (() => {
  const {
    clearAndAddHttpError
  } = (0,useFlash/* useFlashKey */.H)('account');
  const {
    mutate
  } = useSSHKeys();
  const submit = (values, _ref) => {
    let {
      setSubmitting,
      resetForm
    } = _ref;
    clearAndAddHttpError();
    createSSHKey(values.name, values.publicKey).then(key => {
      resetForm();
      mutate(data => (data || []).concat(key));
    }).catch(error => clearAndAddHttpError(error)).then(() => setSubmitting(false));
  };
  return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(formik_esm/* Formik */.l1, {
    onSubmit: submit,
    initialValues: {
      name: '',
      publicKey: ''
    },
    validationSchema: (0,es/* object */.Ik)().shape({
      name: (0,es/* string */.Yj)().required(),
      publicKey: (0,es/* string */.Yj)().required()
    })
  }, _ref2 => {
    let {
      isSubmitting
    } = _ref2;
    return /*#__PURE__*/react.createElement(formik_esm/* Form */.lV, null, /*#__PURE__*/react.createElement(SpinnerOverlay/* default */.A, {
      visible: isSubmitting
    }), /*#__PURE__*/react.createElement(CreateSSHKeyForm_StyledFormikFieldWrapper, {
      label: 'SSH Key Name',
      name: 'name'
    }, /*#__PURE__*/react.createElement(formik_esm/* Field */.D0, {
      name: 'name',
      as: Input/* default */.A
    })), /*#__PURE__*/react.createElement(FormikFieldWrapper/* default */.A, {
      label: 'Public Key',
      name: 'publicKey',
      description: 'Enter your public SSH key.'
    }, /*#__PURE__*/react.createElement(formik_esm/* Field */.D0, {
      name: 'publicKey',
      as: CreateSSHKeyForm_CustomTextarea
    })), /*#__PURE__*/react.createElement(CreateSSHKeyForm_StyledDiv, null, /*#__PURE__*/react.createElement(Button/* default */.Ay, null, "Save")));
  }));
});
var CreateSSHKeyForm_StyledFormikFieldWrapper = /*#__PURE__*/(0,styled_components_browser_esm/* default */.Ay)(FormikFieldWrapper/* default */.A).withConfig({
  displayName: "CreateSSHKeyForm___StyledFormikFieldWrapper",
  componentId: "sc-plts88-1"
})({
  "marginBottom": "1.5rem"
});
var CreateSSHKeyForm_StyledDiv = /*#__PURE__*/(0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "CreateSSHKeyForm___StyledDiv",
  componentId: "sc-plts88-2"
})({
  "display": "flex",
  "justifyContent": "flex-end",
  "marginTop": "1.5rem"
});
;// ./resources/scripts/components/dashboard/ssh/DeleteSSHKeyButton.tsx









/* harmony default export */ const DeleteSSHKeyButton = (_ref => {
  let {
    name,
    fingerprint
  } = _ref;
  const {
    clearAndAddHttpError
  } = (0,useFlash/* useFlashKey */.H)('account');
  const [visible, setVisible] = (0,react.useState)(false);
  const {
    mutate
  } = useSSHKeys();
  const onClick = () => {
    clearAndAddHttpError();
    Promise.all([mutate(data => data === null || data === void 0 ? void 0 : data.filter(value => value.fingerprint !== fingerprint), false), deleteSSHKey(fingerprint)]).catch(error => {
      mutate(undefined, true).catch(console.error);
      clearAndAddHttpError(error);
    });
  };
  return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(dialog/* Dialog */.lG.Confirm, {
    open: visible,
    title: 'Delete SSH Key',
    confirm: 'Delete Key',
    onConfirmed: onClick,
    onClose: () => setVisible(false)
  }, "Removing the ", /*#__PURE__*/react.createElement(Code, null, name), " SSH key will invalidate its usage across the Panel."), /*#__PURE__*/react.createElement(DeleteSSHKeyButton_StyledButton, {
    onClick: () => setVisible(true)
  }, /*#__PURE__*/react.createElement(DeleteSSHKeyButton_StyledFontAwesomeIcon, {
    icon: free_solid_svg_icons_index_es/* faTrashAlt */.BeE
  })));
});
var DeleteSSHKeyButton_StyledButton = (0,styled_components_browser_esm/* default */.Ay)("button").withConfig({
  displayName: "DeleteSSHKeyButton___StyledButton",
  componentId: "sc-792thq-0"
})({
  "marginLeft": "1rem",
  "padding": "0.5rem",
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem"
});
var DeleteSSHKeyButton_StyledFontAwesomeIcon = (0,styled_components_browser_esm/* default */.Ay)(index_es/* FontAwesomeIcon */.g).withConfig({
  displayName: "DeleteSSHKeyButton___StyledFontAwesomeIcon",
  componentId: "sc-792thq-1"
})({
  "--tw-text-opacity": "1",
  "color": "rgba(121, 110, 148, var(--tw-text-opacity))",
  ":hover": {
    "--tw-text-opacity": "1",
    "color": "rgba(248, 113, 113, var(--tw-text-opacity))"
  },
  "transitionProperty": "background-color, border-color, color, fill, stroke",
  "transitionTimingFunction": "cubic-bezier(0.4, 0, 0.2, 1)",
  "transitionDuration": "150ms"
});
;// ./resources/scripts/components/dashboard/ssh/AccountSSHContainer.tsx























/* harmony default export */ const AccountSSHContainer = (() => {
  const {
    clearAndAddHttpError
  } = (0,useFlash/* useFlashKey */.H)('account');
  const {
    data,
    isValidating,
    error
  } = useSSHKeys({
    revalidateOnMount: true,
    revalidateOnFocus: false
  });
  (0,react.useEffect)(() => {
    clearAndAddHttpError(error);
  }, [error]);
  return /*#__PURE__*/react.createElement(PageContentBlock/* default */.A, {
    title: 'SSH Keys'
  }, /*#__PURE__*/react.createElement(FlashMessageRender/* default */.A, {
    byKey: 'account'
  }), /*#__PURE__*/react.createElement(AccountSSHContainer_StyledDiv, null, /*#__PURE__*/react.createElement(AccountSSHContainer_StyledContentBox, {
    title: 'Add SSH Key'
  }, /*#__PURE__*/react.createElement(CreateSSHKeyForm, null)), /*#__PURE__*/react.createElement(AccountSSHContainer_StyledContentBox2, {
    title: 'SSH Keys'
  }, /*#__PURE__*/react.createElement(SpinnerOverlay/* default */.A, {
    visible: !data && isValidating
  }), !data || !data.length ? /*#__PURE__*/react.createElement(AccountSSHContainer_StyledP, null, !data ? 'Loading...' : 'No SSH Keys exist for this account.') : data.map((key, index) => /*#__PURE__*/react.createElement(AccountSSHContainer_StyledGreyRowBox, {
    key: key.fingerprint,
    $_css: [{
      "--tw-bg-opacity": "1",
      "backgroundColor": "rgba(48, 48, 52, var(--tw-bg-opacity))",
      "display": "flex",
      "> :not([hidden]) ~ :not([hidden])": {
        "--tw-space-x-reverse": 0,
        "marginRight": "calc(1rem * var(--tw-space-x-reverse))",
        "marginLeft": "calc(1rem * calc(1 - var(--tw-space-x-reverse)))"
      },
      "alignItems": "center"
    }, index > 0 && {
      "marginTop": "0.5rem"
    }]
  }, /*#__PURE__*/react.createElement(AccountSSHContainer_StyledFontAwesomeIcon, {
    icon: free_solid_svg_icons_index_es/* faKey */.bMg
  }), /*#__PURE__*/react.createElement(AccountSSHContainer_StyledDiv2, null, /*#__PURE__*/react.createElement(AccountSSHContainer_StyledP2, null, key.name), /*#__PURE__*/react.createElement(AccountSSHContainer_StyledP3, null, "SHA256:", key.fingerprint), /*#__PURE__*/react.createElement(AccountSSHContainer_StyledP4, null, "Added on:\xA0", (0,date_fns_esm/* format */.GPZ)(key.createdAt, 'MMM do, yyyy HH:mm'))), /*#__PURE__*/react.createElement(DeleteSSHKeyButton, {
    name: key.name,
    fingerprint: key.fingerprint
  }))))));
});
var AccountSSHContainer_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "AccountSSHContainer___StyledDiv",
  componentId: "sc-yksipt-0"
})({
  "flexWrap": "nowrap",
  "marginTop": "2.5rem",
  "marginBottom": "2.5rem",
  "@media (min-width: 768px)": {
    "display": "flex"
  }
});
var AccountSSHContainer_StyledContentBox = (0,styled_components_browser_esm/* default */.Ay)(elements_ContentBox).withConfig({
  displayName: "AccountSSHContainer___StyledContentBox",
  componentId: "sc-yksipt-1"
})({
  "flex": "none",
  "width": "100%",
  "@media (min-width: 768px)": {
    "width": "50%"
  }
});
var AccountSSHContainer_StyledContentBox2 = (0,styled_components_browser_esm/* default */.Ay)(elements_ContentBox).withConfig({
  displayName: "AccountSSHContainer___StyledContentBox2",
  componentId: "sc-yksipt-2"
})({
  "flex": "1 1 0%",
  "overflow": "hidden",
  "marginTop": "2rem",
  "@media (min-width: 768px)": {
    "marginTop": "0px",
    "marginLeft": "2rem"
  }
});
var AccountSSHContainer_StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "AccountSSHContainer___StyledP",
  componentId: "sc-yksipt-3"
})({
  "textAlign": "center",
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem"
});
var AccountSSHContainer_StyledGreyRowBox = (0,styled_components_browser_esm/* default */.Ay)(GreyRowBox).withConfig({
  displayName: "AccountSSHContainer___StyledGreyRowBox",
  componentId: "sc-yksipt-4"
})(["", ""], p => p.$_css);
var AccountSSHContainer_StyledFontAwesomeIcon = (0,styled_components_browser_esm/* default */.Ay)(index_es/* FontAwesomeIcon */.g).withConfig({
  displayName: "AccountSSHContainer___StyledFontAwesomeIcon",
  componentId: "sc-yksipt-5"
})({
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))"
});
var AccountSSHContainer_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "AccountSSHContainer___StyledDiv2",
  componentId: "sc-yksipt-6"
})({
  "flex": "1 1 0%"
});
var AccountSSHContainer_StyledP2 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "AccountSSHContainer___StyledP2",
  componentId: "sc-yksipt-7"
})({
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem",
  "overflowWrap": "break-word",
  "fontWeight": "500"
});
var AccountSSHContainer_StyledP3 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "AccountSSHContainer___StyledP3",
  componentId: "sc-yksipt-8"
})({
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "marginTop": "0.25rem",
  "fontFamily": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace",
  "overflow": "hidden",
  "textOverflow": "ellipsis",
  "whiteSpace": "nowrap"
});
var AccountSSHContainer_StyledP4 = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "AccountSSHContainer___StyledP4",
  componentId: "sc-yksipt-9"
})({
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "marginTop": "0.25rem",
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))",
  "textTransform": "uppercase"
});
;// ./resources/scripts/plugins/useFilteredObject.ts

function useFilteredObject_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function useFilteredObject_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? useFilteredObject_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : useFilteredObject_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
/**
 * Similar to "withQueryBuilderParams" except this function filters out any null,
 * undefined, or empty string key values. This allows the parameters to be used for
 * caching without having to account for all of the different data combinations.
 */


// eslint-disable-next-line @typescript-eslint/ban-types
/* harmony default export */ const useFilteredObject = (data => {
  const empty = [undefined, null, ''];
  const removeEmptyValues = input => Object.entries(input).filter(_ref => {
    let [_, value] = _ref;
    return !empty.includes(value);
  }).reduce((obj, _ref2) => {
    let [k, v] = _ref2;
    const parsed = isObject(v) ? removeEmptyValues(v) : v;
    return isObject(parsed) && isEmptyObject(parsed) ? obj : useFilteredObject_objectSpread(useFilteredObject_objectSpread({}, obj), {}, {
      [k]: parsed
    });
  }, {});
  return removeEmptyValues(data);
});
;// ./resources/scripts/api/account/activity.ts

function activity_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function activity_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? activity_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : activity_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }






const useActivityLogs = (filters, config) => {
  const key = useUserSWRKey(['account', 'activity', JSON.stringify(useFilteredObject(filters || {}))]);
  return (0,esm/* default */.Ay)(key, async () => {
    const {
      data
    } = await http/* default */.Ay.get('/api/client/account/activity', {
      params: activity_objectSpread(activity_objectSpread({}, (0,http/* withQueryBuilderParams */.cZ)(filters)), {}, {
        include: ['actor']
      })
    });
    return toPaginatedSet(data, Transformers.toActivityLog);
  }, activity_objectSpread({
    revalidateOnMount: false
  }, config || {}));
};

// EXTERNAL MODULE: ./node_modules/@heroicons/react/solid/esm/index.js + 230 modules
var solid_esm = __webpack_require__(6689);
;// ./resources/scripts/components/elements/table/PaginationFooter.tsx





const PaginationFooter = _ref => {
  let {
    pagination,
    className,
    onPageSelect
  } = _ref;
  const start = (pagination.currentPage - 1) * pagination.perPage;
  const end = (pagination.currentPage - 1) * pagination.perPage + pagination.count;
  const {
    currentPage: current,
    totalPages: total
  } = pagination;
  const pages = {
    previous: [],
    next: []
  };
  for (let i = 1; i <= 2; i++) {
    if (current - i >= 1) {
      pages.previous.push(current - i);
    }
    if (current + i <= total) {
      pages.next.push(current + i);
    }
  }
  if (pagination.total === 0) {
    return null;
  }
  const buttonProps = page => ({
    size: elements_button/* Button */.$.Sizes.Small,
    shape: elements_button/* Button */.$.Shapes.IconSquare,
    variant: elements_button/* Button */.$.Variants.Secondary,
    onClick: () => onPageSelect(page)
  });
  return /*#__PURE__*/react.createElement("div", {
    className: classnames_default()('flex items-center justify-between my-2', className)
  }, /*#__PURE__*/react.createElement("p", {
    className: 'text-sm text-neutral-500'
  }, "Showing\xA0", /*#__PURE__*/react.createElement("span", {
    className: 'font-semibold text-neutral-400'
  }, Math.max(start, Math.min(pagination.total, 1))), "\xA0to\xA0", /*#__PURE__*/react.createElement("span", {
    className: 'font-semibold text-neutral-400'
  }, end), " of\xA0", /*#__PURE__*/react.createElement("span", {
    className: 'font-semibold text-neutral-400'
  }, pagination.total), " results."), pagination.totalPages > 1 && /*#__PURE__*/react.createElement("div", {
    className: 'flex space-x-1'
  }, /*#__PURE__*/react.createElement(elements_button/* Button */.$.Text, (0,esm_extends/* default */.A)({}, buttonProps(1), {
    disabled: pages.previous.length !== 2
  }), /*#__PURE__*/react.createElement(solid_esm/* ChevronDoubleLeftIcon */.RqJ, {
    className: 'w-3 h-3'
  })), pages.previous.reverse().map(value => /*#__PURE__*/react.createElement(elements_button/* Button */.$.Text, (0,esm_extends/* default */.A)({
    key: `previous-${value}`
  }, buttonProps(value)), value)), /*#__PURE__*/react.createElement(elements_button/* Button */.$, {
    size: elements_button/* Button */.$.Sizes.Small,
    shape: elements_button/* Button */.$.Shapes.IconSquare
  }, current), pages.next.map(value => /*#__PURE__*/react.createElement(elements_button/* Button */.$.Text, (0,esm_extends/* default */.A)({
    key: `next-${value}`
  }, buttonProps(value)), value)), /*#__PURE__*/react.createElement(elements_button/* Button */.$.Text, (0,esm_extends/* default */.A)({}, buttonProps(total), {
    disabled: pages.next.length !== 2
  }), /*#__PURE__*/react.createElement(solid_esm/* ChevronDoubleRightIcon */.Y5X, {
    className: 'w-3 h-3'
  }))));
};
/* harmony default export */ const table_PaginationFooter = (PaginationFooter);
// EXTERNAL MODULE: ./node_modules/react-i18next/dist/es/index.js + 22 modules
var react_i18next_dist_es = __webpack_require__(3722);
;// ./resources/scripts/components/elements/Translate.tsx




/* harmony default export */ const Translate = (_ref => {
  let {
      ns,
      children
    } = _ref,
    props = (0,objectWithoutProperties/* default */.A)(_ref, ["ns", "children"]);
  const {
    t
  } = (0,react_i18next_dist_es/* useTranslation */.Bd)(ns);
  return /*#__PURE__*/react.createElement(react_i18next_dist_es/* Trans */.x6, (0,esm_extends/* default */.A)({
    t: t
  }, props), children);
});
;// ./resources/scripts/components/elements/activity/ActivityLogMetaButton.tsx




/* harmony default export */ const ActivityLogMetaButton = (_ref => {
  let {
    meta
  } = _ref;
  const [open, setOpen] = (0,react.useState)(false);
  return /*#__PURE__*/react.createElement("div", {
    className: 'self-center md:px-4'
  }, /*#__PURE__*/react.createElement(dialog/* Dialog */.lG, {
    open: open,
    onClose: () => setOpen(false),
    hideCloseIcon: true,
    title: 'Metadata'
  }, /*#__PURE__*/react.createElement("pre", {
    className: 'bg-gray-900 rounded p-2 font-mono text-sm leading-relaxed overflow-x-scroll whitespace-pre-wrap'
  }, JSON.stringify(meta, null, 2)), /*#__PURE__*/react.createElement(dialog/* Dialog */.lG.Footer, null, /*#__PURE__*/react.createElement(elements_button/* Button */.$.Text, {
    onClick: () => setOpen(false)
  }, "Close"))), /*#__PURE__*/react.createElement("button", {
    "aria-describedby": 'View additional event metadata',
    className: 'p-2 transition-colors duration-100 text-gray-400 group-hover:text-gray-300 group-hover:hover:text-gray-50',
    onClick: () => setOpen(true)
  }, /*#__PURE__*/react.createElement(outline_esm/* ClipboardListIcon */.sjE, {
    className: 'w-5 h-5'
  })));
});
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./resources/scripts/components/elements/activity/style.module.css
var activity_style_module = __webpack_require__(2549);
;// ./resources/scripts/components/elements/activity/style.module.css

      
      
      
      
      
      
      
      
      

var style_module_options = {};

style_module_options.styleTagTransform = (styleTagTransform_default());
style_module_options.setAttributes = (setAttributesWithoutAttributes_default());
style_module_options.insert = insertBySelector_default().bind(null, "head");
style_module_options.domAPI = (styleDomAPI_default());
style_module_options.insertStyleElement = (insertStyleElement_default());

var style_module_update = injectStylesIntoStyleTag_default()(activity_style_module/* default */.A, style_module_options);




       /* harmony default export */ const elements_activity_style_module = (activity_style_module/* default */.A && activity_style_module/* default */.A.locals ? activity_style_module/* default */.A.locals : undefined);

// EXTERNAL MODULE: ./node_modules/react-router/esm/react-router.js + 2 modules
var react_router = __webpack_require__(5603);
;// ./resources/scripts/plugins/useLocationHash.ts

function useLocationHash_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function useLocationHash_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? useLocationHash_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : useLocationHash_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }


/* harmony default export */ const useLocationHash = (() => {
  const location = (0,react_router/* useLocation */.zy)();
  const getHashObject = value => value.substring(1).split('&').reduce((obj, str) => {
    const [key, value = ''] = str.split('=');
    return !str.trim() ? obj : useLocationHash_objectSpread(useLocationHash_objectSpread({}, obj), {}, {
      [key]: value
    });
  }, {});
  const pathTo = params => {
    const current = getHashObject(location.hash);
    for (const key in params) {
      current[key] = params[key];
    }
    return Object.keys(current).map(key => `${key}=${current[key]}`).join('&');
  };
  const hash = (0,react.useMemo)(() => getHashObject(location.hash), [location.hash]);
  return {
    hash,
    pathTo
  };
});
;// ./resources/scripts/components/elements/activity/ActivityLogEntry.tsx

function ActivityLogEntry_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function ActivityLogEntry_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ActivityLogEntry_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ActivityLogEntry_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }











function wrapProperties(value) {
  if (value === null || typeof value === 'string' || typeof value === 'number') {
    return `<strong>${String(value)}</strong>`;
  }
  if (isObject(value)) {
    return getObjectKeys(value).reduce((obj, key) => {
      if (key === 'count' || typeof key === 'string' && key.endsWith('_count')) {
        return ActivityLogEntry_objectSpread(ActivityLogEntry_objectSpread({}, obj), {}, {
          [key]: value[key]
        });
      }
      return ActivityLogEntry_objectSpread(ActivityLogEntry_objectSpread({}, obj), {}, {
        [key]: wrapProperties(value[key])
      });
    }, {});
  }
  if (Array.isArray(value)) {
    return value.map(wrapProperties);
  }
  return value;
}
/* harmony default export */ const ActivityLogEntry = (_ref => {
  let {
    activity,
    children
  } = _ref;
  const {
    pathTo
  } = useLocationHash();
  const actor = activity.relationships.actor;
  const properties = wrapProperties(activity.properties);
  const EventIcon = /:power\./.test(activity.event) ? solid_esm/* LightningBoltIcon */.xZp : /:file\.|:sftp\./.test(activity.event) ? solid_esm/* FolderOpenIcon */.uGX : /:startup\.|:settings\./.test(activity.event) ? solid_esm/* CogIcon */.DP5 : /auth|security|password|two-factor/.test(activity.event) ? solid_esm/* ShieldCheckIcon */.Zus : solid_esm/* ClockIcon */.O4;
  const eventLabel = activity.event.replace(/^(server|user):/, '').replace(/[.:_-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  return /*#__PURE__*/react.createElement("div", {
    className: 'bh-activity-entry group'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'bh-activity-symbol'
  }, /*#__PURE__*/react.createElement(EventIcon, {
    "aria-hidden": true
  })), /*#__PURE__*/react.createElement("div", {
    className: 'bh-activity-body'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'bh-activity-content'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'bh-activity-heading'
  }, /*#__PURE__*/react.createElement(Tooltip, {
    placement: 'top',
    content: (actor === null || actor === void 0 ? void 0 : actor.email) || 'System User'
  }, /*#__PURE__*/react.createElement("span", {
    className: 'bh-activity-actor'
  }, (actor === null || actor === void 0 ? void 0 : actor.username) || 'System')), /*#__PURE__*/react.createElement(react_router_dom/* Link */.N_, {
    to: `#${pathTo({
      event: activity.event
    })}`,
    className: 'bh-activity-event',
    title: activity.event
  }, eventLabel), /*#__PURE__*/react.createElement("div", {
    className: classnames_default()(elements_activity_style_module.icons, 'group-hover:text-gray-300')
  }, activity.isApi && /*#__PURE__*/react.createElement(Tooltip, {
    placement: 'top',
    content: 'Using API Key'
  }, /*#__PURE__*/react.createElement(solid_esm/* TerminalIcon */.k3y, null)), activity.event.startsWith('server:sftp.') && /*#__PURE__*/react.createElement(Tooltip, {
    placement: 'top',
    content: 'Using SFTP'
  }, /*#__PURE__*/react.createElement(solid_esm/* FolderOpenIcon */.uGX, null)), children)), /*#__PURE__*/react.createElement("p", {
    className: classnames_default()(elements_activity_style_module.description, 'bh-activity-description')
  }, /*#__PURE__*/react.createElement(Translate, {
    ns: 'activity',
    values: properties,
    i18nKey: activity.event.replace(':', '.')
  })), /*#__PURE__*/react.createElement("div", {
    className: 'bh-activity-meta'
  }, activity.ip && /*#__PURE__*/react.createElement("span", null, activity.ip, /*#__PURE__*/react.createElement("span", {
    "aria-hidden": true,
    className: 'bh-activity-dot'
  }, " \xB7 ")), /*#__PURE__*/react.createElement(Tooltip, {
    placement: 'right',
    content: (0,date_fns_esm/* format */.GPZ)(activity.timestamp, 'MMM do, yyyy H:mm:ss')
  }, /*#__PURE__*/react.createElement("time", {
    dateTime: activity.timestamp.toISOString()
  }, (0,date_fns_esm/* formatDistanceToNowStrict */.Bo)(activity.timestamp, {
    addSuffix: true
  }))))), activity.hasAdditionalMetadata && /*#__PURE__*/react.createElement(ActivityLogMetaButton, {
    meta: activity.properties
  })));
});
;// ./resources/scripts/components/dashboard/activity/ActivityLogContainer.tsx

function ActivityLogContainer_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function ActivityLogContainer_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ActivityLogContainer_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ActivityLogContainer_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }














/* harmony default export */ const ActivityLogContainer = (() => {
  var _filters$filters, _filters$filters2;
  const {
    hash
  } = useLocationHash();
  const {
    clearAndAddHttpError
  } = (0,useFlash/* useFlashKey */.H)('account');
  const [filters, setFilters] = (0,react.useState)({
    page: 1,
    sorts: {
      timestamp: -1
    }
  });
  const {
    data,
    isValidating,
    error
  } = useActivityLogs(filters, {
    revalidateOnMount: true,
    revalidateOnFocus: false
  });
  (0,react.useEffect)(() => {
    setFilters(value => ActivityLogContainer_objectSpread(ActivityLogContainer_objectSpread({}, value), {}, {
      filters: {
        ip: hash.ip,
        event: hash.event
      }
    }));
  }, [hash]);
  (0,react.useEffect)(() => {
    clearAndAddHttpError(error);
  }, [error]);
  return /*#__PURE__*/react.createElement(PageContentBlock/* default */.A, {
    title: 'Account Activity Log'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'bh-page-heading bh-activity-page-heading'
  }, /*#__PURE__*/react.createElement("h1", null, "Account activity"), /*#__PURE__*/react.createElement("p", null, "Sign-ins, security changes and account actions.")), /*#__PURE__*/react.createElement(FlashMessageRender/* default */.A, {
    byKey: 'account'
  }), (((_filters$filters = filters.filters) === null || _filters$filters === void 0 ? void 0 : _filters$filters.event) || ((_filters$filters2 = filters.filters) === null || _filters$filters2 === void 0 ? void 0 : _filters$filters2.ip)) && /*#__PURE__*/react.createElement("div", {
    className: 'flex justify-end mb-2'
  }, /*#__PURE__*/react.createElement(react_router_dom/* Link */.N_, {
    to: '#',
    className: classnames_default()(elements_button/* styles */.R.button, elements_button/* styles */.R.text, 'w-full sm:w-auto'),
    onClick: () => setFilters(value => ActivityLogContainer_objectSpread(ActivityLogContainer_objectSpread({}, value), {}, {
      filters: {}
    }))
  }, "Clear Filters ", /*#__PURE__*/react.createElement(solid_esm/* XCircleIcon */.qhh, {
    className: 'w-4 h-4 ml-2'
  }))), !data && isValidating ? /*#__PURE__*/react.createElement(Spinner/* default */.A, {
    centered: true
  }) : /*#__PURE__*/react.createElement("div", {
    className: 'bh-activity-list'
  }, data === null || data === void 0 ? void 0 : data.items.map(activity => /*#__PURE__*/react.createElement(ActivityLogEntry, {
    key: activity.id,
    activity: activity
  }, typeof activity.properties.useragent === 'string' && /*#__PURE__*/react.createElement(Tooltip, {
    content: activity.properties.useragent,
    placement: 'top'
  }, /*#__PURE__*/react.createElement("span", null, /*#__PURE__*/react.createElement(solid_esm/* DesktopComputerIcon */.b_Y, null)))))), data && /*#__PURE__*/react.createElement(table_PaginationFooter, {
    pagination: data.pagination,
    onPageSelect: page => setFilters(value => ActivityLogContainer_objectSpread(ActivityLogContainer_objectSpread({}, value), {}, {
      page
    }))
  }));
});
;// ./resources/scripts/api/server/activity.ts

function server_activity_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function server_activity_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? server_activity_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : server_activity_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }







const activity_useActivityLogs = (filters, config) => {
  const uuid = state_server/* ServerContext */.P.useStoreState(state => {
    var _state$server$data;
    return (_state$server$data = state.server.data) === null || _state$server$data === void 0 ? void 0 : _state$server$data.uuid;
  });
  const key = useServerSWRKey(['activity', useFilteredObject(filters || {})]);
  return (0,esm/* default */.Ay)(key, async () => {
    const {
      data
    } = await http/* default */.Ay.get(`/api/client/servers/${uuid}/activity`, {
      params: server_activity_objectSpread(server_activity_objectSpread({}, (0,http/* withQueryBuilderParams */.cZ)(filters)), {}, {
        include: ['actor']
      })
    });
    return toPaginatedSet(data, Transformers.toActivityLog);
  }, server_activity_objectSpread({
    revalidateOnMount: false
  }, config || {}));
};

;// ./resources/scripts/components/server/ServerActivityLogContainer.tsx

function ServerActivityLogContainer_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function ServerActivityLogContainer_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ServerActivityLogContainer_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ServerActivityLogContainer_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }













/* harmony default export */ const ServerActivityLogContainer = (() => {
  var _filters$filters, _filters$filters2;
  const {
    hash
  } = useLocationHash();
  const {
    clearAndAddHttpError
  } = (0,useFlash/* useFlashKey */.H)('server:activity');
  const [filters, setFilters] = (0,react.useState)({
    page: 1,
    sorts: {
      timestamp: -1
    }
  });
  const {
    data,
    isValidating,
    error
  } = activity_useActivityLogs(filters, {
    revalidateOnMount: true,
    revalidateOnFocus: false
  });
  (0,react.useEffect)(() => {
    setFilters(value => ServerActivityLogContainer_objectSpread(ServerActivityLogContainer_objectSpread({}, value), {}, {
      filters: {
        ip: hash.ip,
        event: hash.event
      }
    }));
  }, [hash]);
  (0,react.useEffect)(() => {
    clearAndAddHttpError(error);
  }, [error]);
  return /*#__PURE__*/react.createElement(elements_ServerContentBlock, {
    title: 'Activity Log'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'bh-page-heading bh-activity-page-heading'
  }, /*#__PURE__*/react.createElement("h1", null, "Activity log"), /*#__PURE__*/react.createElement("p", null, "Recent actions and changes on your server.")), /*#__PURE__*/react.createElement(FlashMessageRender/* default */.A, {
    byKey: 'server:activity'
  }), (((_filters$filters = filters.filters) === null || _filters$filters === void 0 ? void 0 : _filters$filters.event) || ((_filters$filters2 = filters.filters) === null || _filters$filters2 === void 0 ? void 0 : _filters$filters2.ip)) && /*#__PURE__*/react.createElement("div", {
    className: 'flex justify-end mb-2'
  }, /*#__PURE__*/react.createElement(react_router_dom/* Link */.N_, {
    to: '#',
    className: classnames_default()(elements_button/* styles */.R.button, elements_button/* styles */.R.text, 'w-full sm:w-auto'),
    onClick: () => setFilters(value => ServerActivityLogContainer_objectSpread(ServerActivityLogContainer_objectSpread({}, value), {}, {
      filters: {}
    }))
  }, "Clear Filters ", /*#__PURE__*/react.createElement(solid_esm/* XCircleIcon */.qhh, {
    className: 'w-4 h-4 ml-2'
  }))), !data && isValidating ? /*#__PURE__*/react.createElement(Spinner/* default */.A, {
    centered: true
  }) : !(data === null || data === void 0 ? void 0 : data.items.length) ? /*#__PURE__*/react.createElement("p", {
    className: 'bh-activity-empty'
  }, "No activity logs available for this server.") : /*#__PURE__*/react.createElement("div", {
    className: 'bh-activity-list'
  }, data === null || data === void 0 ? void 0 : data.items.map(activity => /*#__PURE__*/react.createElement(ActivityLogEntry, {
    key: activity.id,
    activity: activity
  }, /*#__PURE__*/react.createElement("span", null)))), data && /*#__PURE__*/react.createElement(table_PaginationFooter, {
    pagination: data.pagination,
    onPageSelect: page => setFilters(value => ServerActivityLogContainer_objectSpread(ServerActivityLogContainer_objectSpread({}, value), {}, {
      page
    }))
  }));
});
;// ./resources/scripts/routers/routes.ts
















// Each of the router files is already code split out appropriately — so
// all of the items above will only be loaded in when that router is loaded.
//
// These specific lazy loaded routes are to avoid loading in heavy screens
// for the server dashboard when they're only needed for specific instances.
const FileEditContainer = /*#__PURE__*/(0,react.lazy)(() => Promise.all(/* import() */[__webpack_require__.e(24), __webpack_require__.e(921)]).then(__webpack_require__.bind(__webpack_require__, 6921)));
const ScheduleEditContainer = /*#__PURE__*/(0,react.lazy)(() => __webpack_require__.e(/* import() */ 799).then(__webpack_require__.bind(__webpack_require__, 7799)));
/* harmony default export */ const routes = ({
  account: [{
    path: '/',
    name: 'Account',
    component: AccountOverviewContainer,
    exact: true
  }, {
    path: '/api',
    name: 'API Credentials',
    component: AccountApiContainer
  }, {
    path: '/ssh',
    name: 'SSH Keys',
    component: AccountSSHContainer
  }, {
    path: '/activity',
    name: 'Activity',
    component: ActivityLogContainer
  }],
  server: [{
    path: '/subdomains',
    name: 'Subdomain Manager',
    permission: 'allocation.read',
    component: /*#__PURE__*/(0,react.lazy)(() => __webpack_require__.e(/* import() */ 384).then(__webpack_require__.bind(__webpack_require__, 8384)))
  }, {
    path: '/motd',
    name: 'MOTD Maker',
    permission: 'file.read-content',
    component: /*#__PURE__*/(0,react.lazy)(() => __webpack_require__.e(/* import() */ 307).then(__webpack_require__.bind(__webpack_require__, 7307)))
  }, {
    path: '/options',
    name: 'Options',
    permission: 'file.read-content',
    component: /*#__PURE__*/(0,react.lazy)(() => __webpack_require__.e(/* import() */ 833).then(__webpack_require__.bind(__webpack_require__, 8833)))
  }, {
    path: '/worlds',
    name: 'World Manager',
    permission: 'file.read',
    component: /*#__PURE__*/(0,react.lazy)(() => Promise.all(/* import() */[__webpack_require__.e(464), __webpack_require__.e(658)]).then(__webpack_require__.bind(__webpack_require__, 658)))
  }, {
    path: '/world-viewer',
    name: 'World Viewer',
    permission: 'file.read-content',
    component: /*#__PURE__*/(0,react.lazy)(() => Promise.all(/* import() */[__webpack_require__.e(464), __webpack_require__.e(658)]).then(__webpack_require__.bind(__webpack_require__, 658)))
  }, {
    path: '/mods',
    name: 'Mods Manager',
    permission: null,
    component: /*#__PURE__*/(0,react.lazy)(() => __webpack_require__.e(/* import() */ 82).then(__webpack_require__.bind(__webpack_require__, 3082)))
  }, {
    path: '/modpacks',
    name: 'Modpacks Manager',
    permission: 'file.create',
    component: /*#__PURE__*/(0,react.lazy)(() => __webpack_require__.e(/* import() */ 723).then(__webpack_require__.bind(__webpack_require__, 3723)))
  }, {
    path: '/players',
    name: 'Players',
    permission: null,
    component: /*#__PURE__*/(0,react.lazy)(() => Promise.all(/* import() */[__webpack_require__.e(464), __webpack_require__.e(6)]).then(__webpack_require__.bind(__webpack_require__, 5006)))
  }, {
    path: '/software',
    name: 'Software',
    permission: null,
    component: /*#__PURE__*/(0,react.lazy)(() => __webpack_require__.e(/* import() */ 661).then(__webpack_require__.bind(__webpack_require__, 9661)))
  }, {
    path: '/plugins',
    name: 'Plugins',
    permission: null,
    component: /*#__PURE__*/(0,react.lazy)(() => __webpack_require__.e(/* import() */ 687).then(__webpack_require__.bind(__webpack_require__, 5687)))
  }, {
    path: '/',
    permission: null,
    name: 'Console',
    component: console_ServerConsoleContainer,
    exact: true
  }, {
    path: '/files',
    permission: 'file.*',
    name: 'Files',
    component: FileManagerContainer
  }, {
    path: '/files/:action(edit|new)',
    permission: 'file.*',
    name: undefined,
    component: FileEditContainer
  }, {
    path: '/databases',
    permission: 'database.*',
    name: 'Databases',
    component: DatabasesContainer
  }, {
    path: '/schedules',
    permission: 'schedule.*',
    name: 'Schedules',
    component: ScheduleContainer
  }, {
    path: '/schedules/:id',
    permission: 'schedule.*',
    name: undefined,
    component: ScheduleEditContainer
  }, {
    path: '/users',
    permission: 'user.*',
    name: 'Users',
    component: UsersContainer
  }, {
    path: '/backups',
    permission: 'backup.*',
    name: 'Backups',
    component: backups_BackupContainer
  }, {
    path: '/network',
    permission: 'allocation.*',
    name: 'Network',
    component: network_NetworkContainer
  }, {
    path: '/startup',
    permission: 'startup.*',
    name: 'Startup',
    component: startup_StartupContainer
  }, {
    path: '/settings',
    permission: ['settings.*', 'file.sftp'],
    name: 'Settings',
    component: SettingsContainer
  }, {
    path: '/activity',
    permission: 'activity.*',
    name: 'Activity',
    component: ServerActivityLogContainer
  }]
});

/***/ },

/***/ 2549
(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2379);
/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(1364);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.style-module_CvskUoRz {

    margin-left: 0.5rem;

    margin-right: 0.5rem;

    display: flex
}

.style-module_CvskUoRz > :not([hidden]) ~ :not([hidden]) {

    --tw-space-x-reverse: 0;

    margin-right: calc(0.25rem * 0);

    margin-right: calc(0.25rem * var(--tw-space-x-reverse));

    margin-left: calc(0.25rem * (1 - 0));

    margin-left: calc(0.25rem * (1 - var(--tw-space-x-reverse)));

    margin-left: calc(0.25rem * calc(1 - 0));

    margin-left: calc(0.25rem * calc(1 - var(--tw-space-x-reverse)))
}

.style-module_CvskUoRz {

    --tw-text-opacity: 1;

    color: rgba(121, 110, 148, 1);

    color: rgba(121, 110, 148, var(--tw-text-opacity, 1));

    transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;

    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);

    transition-duration: 100ms
}

.style-module_CvskUoRz svg {

    height: 1.25rem;

    width: auto;

    cursor: pointer;

    padding-left: 0.25rem;

    padding-right: 0.25rem;

    padding-top: 1px;

    padding-bottom: 1px
}

.style-module_CvskUoRz svg:hover {

    --tw-text-opacity: 1;

    color: rgba(248, 247, 252, 1);

    color: rgba(248, 247, 252, var(--tw-text-opacity, 1))
}

.style-module_MnMgRF73 {

    margin-top: 0.25rem;

    overflow: hidden;

    display: -webkit-box;

    -webkit-box-orient: vertical;

    -webkit-line-clamp: 2;

    word-wrap: break-word;

    padding-right: 1rem;

    font-size: 0.875rem;

    line-height: 1.25rem
}

.style-module_MnMgRF73 strong {

    word-break: break-all;

    font-weight: 600;

    --tw-text-opacity: 1;

    color: rgba(248, 247, 252, 1);

    color: rgba(248, 247, 252, var(--tw-text-opacity, 1))
}
`, ""]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"icons": `style-module_CvskUoRz`,
	"description": `style-module_MnMgRF73`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 5044
(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2379);
/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(1364);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.style-module_tpzh9TL4 {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding-left: 1rem;
    padding-right: 1rem;
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
    border-radius: 0.25rem;
    font-size: 1rem;
    line-height: 1.5rem;
    font-weight: 600;
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 100ms;
}.style-module_tpzh9TL4:focus {
    --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);
    --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color);
    box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), 0 0 rgba(0,0,0,0);
    box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 rgba(0,0,0,0));
    --tw-ring-opacity: 0.5;
    --tw-ring-offset-width: 2px;
    --tw-ring-offset-color: #242427;
}.style-module_tpzh9TL4 {

    /* Sizing Controls */
}

.style-module_tpzh9TL4.style-module_JOR3dDvS {
    height: 2rem;
    padding-left: 1rem;
    padding-right: 1rem;
    padding-top: 0px;
    padding-bottom: 0px;
    font-size: 0.875rem;
    line-height: 1.25rem;
    font-weight: 400;
}

.style-module_tpzh9TL4.style-module_JOR3dDvS:focus {
    --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);
    --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);
    box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), 0 0 rgba(0,0,0,0);
    box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 rgba(0,0,0,0));
}

.style-module_tpzh9TL4.style-module_d6oWwSid {
    padding-left: 1.25rem;
    padding-right: 1.25rem;
    padding-top: 0.75rem;
    padding-bottom: 0.75rem;
}

.style-module_tpzh9TL4.style-module_ou_QoN1U {
    background-color: transparent;
    --tw-text-opacity: 1;
    color: rgba(248, 247, 252, 1);
    color: rgba(248, 247, 252, var(--tw-text-opacity, 1));
}

.style-module_tpzh9TL4.style-module_ou_QoN1U:disabled {
            background: transparent !important;
        }

.style-module_tpzh9TL4:disabled {
    cursor: not-allowed;
}

.style-module_tpzh9TL4.style-module_LtOQWOo2 {
    height: 3rem;
    width: 3rem;
    padding: 0px;
}

.style-module_tpzh9TL4.style-module_LtOQWOo2.style-module_JOR3dDvS {
    height: 2rem;
    width: 2rem;
}

.style-module_G19Z2bxH {
    --tw-bg-opacity: 1;
    background-color: rgba(127, 80, 242, 1);
    background-color: rgba(127, 80, 242, var(--tw-bg-opacity, 1));
    --tw-text-opacity: 1;
    color: rgba(250, 245, 255, 1);
    color: rgba(250, 245, 255, var(--tw-text-opacity, 1));
}

.style-module_G19Z2bxH:hover {
    --tw-bg-opacity: 1;
    background-color: rgba(127, 80, 242, 1);
    background-color: rgba(127, 80, 242, var(--tw-bg-opacity, 1));
}

.style-module_G19Z2bxH:focus {
    --tw-ring-color: rgba(127, 80, 242, var(--tw-ring-opacity, 1));
    --tw-ring-opacity: 0.75;
}

.style-module_G19Z2bxH:active {
    --tw-bg-opacity: 1;
    background-color: rgba(127, 80, 242, 1);
    background-color: rgba(127, 80, 242, var(--tw-bg-opacity, 1));
}

.style-module_G19Z2bxH.style-module_ou_QoN1U:hover {
    --tw-bg-opacity: 1;
    background-color: rgba(127, 80, 242, 1);
    background-color: rgba(127, 80, 242, var(--tw-bg-opacity, 1));
}

.style-module_G19Z2bxH.style-module_ou_QoN1U:active {
    --tw-bg-opacity: 1;
    background-color: rgba(127, 80, 242, 1);
    background-color: rgba(127, 80, 242, var(--tw-bg-opacity, 1));
}

.style-module_G19Z2bxH:disabled {
    background-color: rgba(127, 80, 242, 0.75);
    color: rgba(225, 213, 255, 0.75);
}

.style-module_ATwWHiM7 {
    --tw-bg-opacity: 1;
    background-color: rgba(68, 58, 92, 1);
    background-color: rgba(68, 58, 92, var(--tw-bg-opacity, 1));
    --tw-text-opacity: 1;
    color: rgba(248, 247, 252, 1);
    color: rgba(248, 247, 252, var(--tw-text-opacity, 1));
}

.style-module_ATwWHiM7:hover {
    --tw-bg-opacity: 1;
    background-color: rgba(121, 110, 148, 1);
    background-color: rgba(121, 110, 148, var(--tw-bg-opacity, 1));
}

.style-module_ATwWHiM7:focus {
    --tw-ring-color: rgba(163, 154, 184, var(--tw-ring-opacity, 1));
    --tw-ring-opacity: 0.5;
}

.style-module_ATwWHiM7:active {
    --tw-bg-opacity: 1;
    background-color: rgba(121, 110, 148, 1);
    background-color: rgba(121, 110, 148, var(--tw-bg-opacity, 1));
}

.style-module_ATwWHiM7.style-module_ou_QoN1U:hover {
    --tw-bg-opacity: 1;
    background-color: rgba(68, 58, 92, 1);
    background-color: rgba(68, 58, 92, var(--tw-bg-opacity, 1));
}

.style-module_ATwWHiM7.style-module_ou_QoN1U:active {
    --tw-bg-opacity: 1;
    background-color: rgba(68, 58, 92, 1);
    background-color: rgba(68, 58, 92, var(--tw-bg-opacity, 1));
}

.style-module_ATwWHiM7:disabled {
    background-color: rgba(68, 58, 92, 0.75);
    color: rgba(201, 195, 217, 0.75);
}

.style-module_TENjnzzX {
    --tw-bg-opacity: 1;
    background-color: rgba(220, 38, 38, 1);
    background-color: rgba(220, 38, 38, var(--tw-bg-opacity, 1));
    --tw-text-opacity: 1;
    color: rgba(248, 247, 252, 1);
    color: rgba(248, 247, 252, var(--tw-text-opacity, 1));
}

.style-module_TENjnzzX:hover {
    --tw-bg-opacity: 1;
    background-color: rgba(239, 68, 68, 1);
    background-color: rgba(239, 68, 68, var(--tw-bg-opacity, 1));
}

.style-module_TENjnzzX:focus {
    --tw-ring-color: rgba(248, 113, 113, var(--tw-ring-opacity, 1));
    --tw-ring-opacity: 0.75;
}

.style-module_TENjnzzX:active {
    --tw-bg-opacity: 1;
    background-color: rgba(239, 68, 68, 1);
    background-color: rgba(239, 68, 68, var(--tw-bg-opacity, 1));
}

.style-module_TENjnzzX.style-module_ou_QoN1U:hover {
    --tw-bg-opacity: 1;
    background-color: rgba(220, 38, 38, 1);
    background-color: rgba(220, 38, 38, var(--tw-bg-opacity, 1));
}

.style-module_TENjnzzX.style-module_ou_QoN1U:active {
    --tw-bg-opacity: 1;
    background-color: rgba(220, 38, 38, 1);
    background-color: rgba(220, 38, 38, var(--tw-bg-opacity, 1));
}

.style-module_TENjnzzX:disabled {
    background-color: rgba(220, 38, 38, 0.75);
    color: rgba(254, 242, 242, 0.75);
}

/* Theme variables cover CSS-module buttons, including portals outside bh-app. */

html[data-theme-density] .style-module_tpzh9TL4 {
    border-radius: 8px;
    --tw-ring-offset-color: var(--theme-bg, #09090b);
}

html[data-theme-density] .style-module_G19Z2bxH {
    background-color: #7f50f2;
    background-color: var(--theme-accent, #7f50f2);
    color: #fff;
    --tw-ring-color: var(--theme-accent, #7f50f2);
}

html[data-theme-density] .style-module_G19Z2bxH:hover { background-color: #7f50f2; background-color: var(--theme-accent, #7f50f2); }

html[data-theme-density] .style-module_G19Z2bxH:active { background-color: #7f50f2; background-color: var(--theme-accent, #7f50f2); }

html[data-theme-density] .style-module_G19Z2bxH:disabled { background-color: #7f50f2; background-color: var(--theme-accent, #7f50f2); color: #fff; opacity: .5; }

html[data-theme-density] .style-module_G19Z2bxH.style-module_ou_QoN1U { background-color: transparent; color: #7f50f2; color: var(--theme-accent, #7f50f2); }

html[data-theme-density] .style-module_G19Z2bxH.style-module_ou_QoN1U:hover { background-color: #7f50f2; background-color: var(--theme-accent, #7f50f2); color: #fff; }

html[data-theme-density] .style-module_ATwWHiM7 {
    background-color: #111113;
    background-color: var(--theme-surface, #111113);
    color: #f4f4f5;
    color: var(--theme-text, #f4f4f5);
    --tw-ring-color: var(--theme-border, #2b2b30);
}

html[data-theme-density] .style-module_ATwWHiM7:hover { background-color: #09090b; background-color: var(--theme-bg, #09090b); }

html[data-theme-density] .style-module_ATwWHiM7:active { background-color: #09090b; background-color: var(--theme-bg, #09090b); }

html[data-theme-density] .style-module_ATwWHiM7:disabled { background-color: #111113; background-color: var(--theme-surface, #111113); color: #a1a1aa; color: var(--theme-muted, #a1a1aa); opacity: .5; }

html[data-theme-density] .style-module_ATwWHiM7.style-module_ou_QoN1U { background-color: transparent; color: #f4f4f5; color: var(--theme-text, #f4f4f5); }

html[data-theme-density] .style-module_TENjnzzX {
    background-color: #b63348; color: #fff; --tw-ring-color: #b63348;
}

html[data-theme-density] .style-module_TENjnzzX:hover { background-color: #9f293d; }

html[data-theme-density] .style-module_TENjnzzX:active { background-color: #9f293d; }

html[data-theme-density] .style-module_TENjnzzX:disabled { background-color: #b63348; color: #fff; opacity: .5; }

html[data-theme-density] .style-module_TENjnzzX.style-module_ou_QoN1U { background-color: transparent; color: #eea0ae; }

html[data-theme-density] .style-module_TENjnzzX.style-module_ou_QoN1U:hover { background-color: #b63348; color: #fff; }
`, ""]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"button": `style-module_tpzh9TL4`,
	"small": `style-module_JOR3dDvS`,
	"large": `style-module_d6oWwSid`,
	"secondary": `style-module_ou_QoN1U`,
	"square": `style-module_LtOQWOo2`,
	"primary": `style-module_G19Z2bxH`,
	"text": `style-module_ATwWHiM7`,
	"danger": `style-module_TENjnzzX`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 4904
(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2379);
/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(1364);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.style-module_suvjioDE {

    display: flex;

    min-height: 100%;

    align-items: center;

    justify-content: center;

    padding: 1rem;

    text-align: center
}

.style-module_roOGoeRb {

    position: relative;

    margin-left: auto;

    margin-right: auto;

    width: 100%;

    max-width: 36rem;

    border-radius: 0.25rem;

    --tw-bg-opacity: 1;

    background-color: rgba(48, 48, 52, 1);

    background-color: rgba(48, 48, 52, var(--tw-bg-opacity, 1));

    text-align: left;

    --tw-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);

    --tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);

    box-shadow: 0 0 rgba(0,0,0,0), 0 0 rgba(0,0,0,0), 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);

    box-shadow: var(--tw-ring-offset-shadow, 0 0 rgba(0,0,0,0)), var(--tw-ring-shadow, 0 0 rgba(0,0,0,0)), var(--tw-shadow);

    --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);

    --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color);

    box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);

    box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000);

    --tw-ring-color: rgba(22, 22, 24, var(--tw-ring-opacity, 1));

    --tw-ring-opacity: 0.8
}

.style-module_Lib9Jbcw {

    margin-bottom: 0.5rem;

    padding-right: 1rem;

    font-family: "IBM Plex Sans", "Roboto", system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif;

    font-size: 1.25rem;

    line-height: 1.75rem;

    font-weight: 500;

    --tw-text-opacity: 1;

    color: rgba(248, 247, 252, 1);

    color: rgba(248, 247, 252, var(--tw-text-opacity, 1))
}

.style-module_L2YCke5n {

    height: 1.25rem;

    width: 1.25rem;

    transition-property: transform;

    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);

    transition-duration: 100ms
}

.style-module_rzZMHkdw:hover .style-module_L2YCke5n {

    --tw-rotate: 90deg;

    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(90deg) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));

    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))
}

.style-module_uZ2Cn9WT {

    margin-right: 1rem;

    display: flex;

    height: 2.5rem;

    width: 2.5rem;

    align-items: center;

    justify-content: center;

    border-radius: 9999px
}

.style-module_uZ2Cn9WT.style-module_ofPLdxrk {

    --tw-bg-opacity: 1;

    background-color: rgba(239, 68, 68, 1);

    background-color: rgba(239, 68, 68, var(--tw-bg-opacity, 1));

    --tw-text-opacity: 1;

    color: rgba(254, 242, 242, 1);

    color: rgba(254, 242, 242, var(--tw-text-opacity, 1))
}

.style-module_uZ2Cn9WT.style-module_rm8UxQgQ {

    --tw-bg-opacity: 1;

    background-color: rgba(202, 138, 4, 1);

    background-color: rgba(202, 138, 4, var(--tw-bg-opacity, 1));

    --tw-text-opacity: 1;

    color: rgba(254, 252, 232, 1);

    color: rgba(254, 252, 232, var(--tw-text-opacity, 1))
}

.style-module_uZ2Cn9WT.style-module_UEH7_1Vj {

    --tw-bg-opacity: 1;

    background-color: rgba(22, 163, 74, 1);

    background-color: rgba(22, 163, 74, var(--tw-bg-opacity, 1));

    --tw-text-opacity: 1;

    color: rgba(240, 253, 244, 1);

    color: rgba(240, 253, 244, var(--tw-text-opacity, 1))
}

.style-module_uZ2Cn9WT.style-module_XoQFCVnW {

    --tw-bg-opacity: 1;

    background-color: rgba(127, 80, 242, 1);

    background-color: rgba(127, 80, 242, var(--tw-bg-opacity, 1));

    --tw-text-opacity: 1;

    color: rgba(250, 245, 255, 1);

    color: rgba(250, 245, 255, var(--tw-text-opacity, 1))
}
`, ""]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"container": `style-module_suvjioDE`,
	"panel": `style-module_roOGoeRb`,
	"title": `style-module_Lib9Jbcw`,
	"close_icon": `style-module_L2YCke5n`,
	"group": `style-module_rzZMHkdw`,
	"dialog_icon": `style-module_uZ2Cn9WT`,
	"danger": `style-module_ofPLdxrk`,
	"warning": `style-module_rm8UxQgQ`,
	"success": `style-module_UEH7_1Vj`,
	"info": `style-module_XoQFCVnW`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 624
(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2379);
/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(1364);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(3615);
/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__);
// Imports



var ___CSS_LOADER_URL_IMPORT_0___ = new URL(/* asset import */ __webpack_require__(2419), __webpack_require__.b);
var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
var ___CSS_LOADER_URL_REPLACEMENT_0___ = _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_0___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.styles-module_Plw8_Uve {
        height: 1rem;
        width: 1rem;
        border-radius: 0.125rem;
        --tw-border-opacity: 1;
        border-color: rgba(68, 58, 92, 1);
        border-color: rgba(68, 58, 92, var(--tw-border-opacity, 1));
        --tw-bg-opacity: 1;
        background-color: rgba(48, 48, 52, 1);
        background-color: rgba(48, 48, 52, var(--tw-bg-opacity, 1));
        --tw-text-opacity: 1;
        color: rgba(127, 80, 242, 1);
        color: rgba(127, 80, 242, var(--tw-text-opacity, 1))
}

.styles-module_Plw8_Uve:focus,.styles-module_Plw8_Uve:active {
        --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);
        --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);
        box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), 0 0 rgba(0,0,0,0);
        box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 rgba(0,0,0,0));
        --tw-ring-opacity: 1;
        --tw-ring-color: rgba(127, 80, 242, var(--tw-ring-opacity, 1));
        --tw-ring-offset-width: 2px;
        --tw-ring-offset-color: #242427
}

.styles-module_Plw8_Uve.styles-module_SseOCg1F:checked {
        border-width: 1px;
        --tw-border-opacity: 1;
        border-color: rgba(127, 80, 242, 1);
        border-color: rgba(127, 80, 242, var(--tw-border-opacity, 1));
        color: rgba(127, 80, 242, 0.5);
        background-image: url(${___CSS_LOADER_URL_REPLACEMENT_0___})
}

.styles-module_TkuF28YG {
        transition-property: box-shadow;
        transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
        transition-duration: 75ms;
        width: 100%;
        border-radius: 0.25rem;
        border-width: 0px;
        --tw-bg-opacity: 1;
        background-color: rgba(22, 22, 24, 1);
        background-color: rgba(22, 22, 24, var(--tw-bg-opacity, 1));
        padding-left: 1rem;
        padding-right: 1rem;
        padding-top: 0.5rem;
        padding-bottom: 0.5rem;
        outline: 2px solid transparent;
        outline-offset: 2px
}

.styles-module_TkuF28YG:focus,.styles-module_TkuF28YG:active {
        --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);
        --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color);
        box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), 0 0 rgba(0,0,0,0);
        box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 rgba(0,0,0,0));
        --tw-ring-color: rgba(201, 180, 254, var(--tw-ring-opacity, 1));
        --tw-ring-opacity: 0.75
}

.styles-module_TkuF28YG.styles-module_rCjuVwxB {
        padding-left: 1.5rem;
        padding-right: 1.5rem;
        padding-top: 0.75rem;
        padding-bottom: 0.75rem
}
`, ""]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"checkbox_input": `styles-module_Plw8_Uve`,
	"indeterminate": `styles-module_SseOCg1F`,
	"text_input": `styles-module_TkuF28YG`,
	"loose": `styles-module_rCjuVwxB`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 6681
(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2379);
/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(1364);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.style-module_V4CSEpa4 {position: relative;display: flex;align-items: center;border-radius: 0.25rem;--tw-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow: 0 0 rgba(0,0,0,0), 0 0 rgba(0,0,0,0), 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);box-shadow: var(--tw-ring-offset-shadow, 0 0 rgba(0,0,0,0)), var(--tw-ring-shadow, 0 0 rgba(0,0,0,0)), var(--tw-shadow);grid-column: span 3 / span 3
}@media (min-width: 768px) {.style-module_V4CSEpa4 {grid-column: span 2 / span 2
    }
}@media (min-width: 1024px) {.style-module_V4CSEpa4 {grid-column: span 6 / span 6
    }
}.style-module_V4CSEpa4 {padding-left: 0.75rem;padding-right: 0.75rem;padding-top: 0.5rem;padding-bottom: 0.5rem
}@media (min-width: 768px) {.style-module_V4CSEpa4 {padding: 0.75rem
    }
}@media (min-width: 1024px) {.style-module_V4CSEpa4 {padding: 1rem
    }
}

.style-module_V4CSEpa4 > .style-module_M2eytJMi {position: absolute;left: 0px;top: 0px;height: 100%;width: 0.25rem;border-top-left-radius: 0.25rem;border-bottom-left-radius: 0.25rem
}

@media (min-width: 640px) {.style-module_V4CSEpa4 > .style-module_M2eytJMi {display: none
    }
}

.style-module_V4CSEpa4 > .style-module_ea5im15k {display: none;height: 3rem;width: 3rem;flex-shrink: 0;align-items: center;justify-content: center;border-radius: 0.5rem;--tw-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow: 0 0 rgba(0,0,0,0), 0 0 rgba(0,0,0,0), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);box-shadow: var(--tw-ring-offset-shadow, 0 0 rgba(0,0,0,0)), var(--tw-ring-shadow, 0 0 rgba(0,0,0,0)), var(--tw-shadow);transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);transition-duration: 500ms
}

@media (min-width: 640px) {.style-module_V4CSEpa4 > .style-module_ea5im15k {margin-right: 1rem;display: flex
    }
}

.style-module_V4CSEpa4 > .style-module_ea5im15k > svg {margin: auto;height: 1.5rem;width: 1.5rem
}

.style-module_uC90C8g3 {display: flex;height: 100%;width: 100%;flex-direction: column
}

.style-module_uC90C8g3 .style-module_kBA8Pcfy {width: 100%
}

.style-module_uC90C8g3 > .style-module_LI1icUp6 {height: 100%;width: 100%;overflow: hidden;border-radius: 0.75rem;--tw-bg-opacity: 1;background-color: rgba(11, 11, 13, 1);background-color: rgba(11, 11, 13, var(--tw-bg-opacity, 1));padding: 0.5rem;font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;font-size: 0.75rem;line-height: 1rem
}

.style-module_uC90C8g3 > .style-module_LI1icUp6 #style-module_uC90C8g3 {height: 100%;width: 100%
}

.style-module_uC90C8g3 > .style-module_LI1icUp6 #style-module_uC90C8g3::-webkit-scrollbar-track {width: 0.5rem;--tw-bg-opacity: 1;background-color: rgba(16, 16, 18, 1);background-color: rgba(16, 16, 18, var(--tw-bg-opacity, 1))
}

.style-module_uC90C8g3 > .style-module_LI1icUp6 #style-module_uC90C8g3::-webkit-scrollbar-thumb {border-radius: 9999px;--tw-bg-opacity: 1;background-color: rgba(48, 48, 52, 1);background-color: rgba(48, 48, 52, var(--tw-bg-opacity, 1))
}

.style-module_uC90C8g3 .style-module_MPCsivIB {position: absolute;top: 0px;left: 0px;z-index: 10;display: flex;height: 100%;-webkit-user-select: none;-moz-user-select: none;user-select: none;align-items: center;padding-left: 0.75rem;padding-right: 0.75rem;transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);transition-duration: 100ms
}

.style-module_uC90C8g3 .style-module_g8HBAuZB {position: relative;width: 100%;border-radius: 0.75rem;--tw-bg-opacity: 1;background-color: rgba(22, 22, 24, 1);background-color: rgba(22, 22, 24, var(--tw-bg-opacity, 1));padding-top: 0.5rem;padding-bottom: 0.5rem;padding-left: 2.5rem;padding-right: 1rem;font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;font-size: 0.75rem;line-height: 1rem;--tw-text-opacity: 1;color: rgba(236, 233, 245, 1);color: rgba(236, 233, 245, var(--tw-text-opacity, 1));outline: 2px solid transparent;outline-offset: 2px
}

.style-module_uC90C8g3 .style-module_g8HBAuZB:focus {--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(0px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), 0 0 rgba(0,0,0,0);box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 rgba(0,0,0,0))
}

.style-module_uC90C8g3 .style-module_g8HBAuZB:focus-visible {outline: 2px solid transparent;outline-offset: 2px
}

.style-module_uC90C8g3 .style-module_g8HBAuZB {border-width: 1px;--tw-border-opacity: 1;border-color: rgba(48, 48, 52, 1);border-color: rgba(48, 48, 52, var(--tw-border-opacity, 1));transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);transition-duration: 100ms
}

.style-module_uC90C8g3 .style-module_g8HBAuZB:focus {--tw-border-opacity: 1;border-color: rgba(119, 98, 172, 1);border-color: rgba(119, 98, 172, var(--tw-border-opacity, 1))
}

.style-module_uC90C8g3 .style-module_g8HBAuZB:active {--tw-border-opacity: 1;border-color: rgba(119, 98, 172, 1);border-color: rgba(119, 98, 172, var(--tw-border-opacity, 1))
}

.style-module_j35sQtg2 {position: relative;border-radius: 0.25rem;border-bottom-width: 4px;--tw-border-opacity: 1;border-color: rgba(36, 36, 39, 1);border-color: rgba(36, 36, 39, var(--tw-border-opacity, 1));--tw-bg-opacity: 1;background-color: rgba(48, 48, 52, 1);background-color: rgba(48, 48, 52, var(--tw-bg-opacity, 1));padding-top: 0.5rem;--tw-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow: 0 0 rgba(0,0,0,0), 0 0 rgba(0,0,0,0), 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);box-shadow: var(--tw-ring-offset-shadow, 0 0 rgba(0,0,0,0)), var(--tw-ring-shadow, 0 0 rgba(0,0,0,0)), var(--tw-shadow)
}
`, ""]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"stat_block": `style-module_V4CSEpa4`,
	"status_bar": `style-module_M2eytJMi`,
	"icon": `style-module_ea5im15k`,
	"terminal": `style-module_uC90C8g3`,
	"overflows_container": `style-module_kBA8Pcfy`,
	"container": `style-module_LI1icUp6`,
	"command_icon": `style-module_MPCsivIB`,
	"command_input": `style-module_g8HBAuZB`,
	"chart_container": `style-module_j35sQtg2`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 2419
(module) {

"use strict";
module.exports = "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 20 20%27 fill=%27white%27%3E%3Cpath fill-rule=%27evenodd%27 d=%27M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z%27 clip-rule=%27evenodd%27 /%3E%3C/svg%3E";

/***/ }

}]);