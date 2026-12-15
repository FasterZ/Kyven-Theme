(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[933],{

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

/***/ 6476
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ AuthenticationRouter)
});

// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(7810);
// EXTERNAL MODULE: ./node_modules/react-router-dom/esm/react-router-dom.js
var react_router_dom = __webpack_require__(7275);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/defineProperty.js
var defineProperty = __webpack_require__(8175);
// EXTERNAL MODULE: ./resources/scripts/api/http.ts
var http = __webpack_require__(4134);
;// ./resources/scripts/api/auth/login.ts

/* harmony default export */ const login = (_ref => {
  let {
    username,
    password,
    recaptchaData
  } = _ref;
  return new Promise((resolve, reject) => {
    http/* default */.Ay.get('/sanctum/csrf-cookie').then(() => http/* default */.Ay.post('/auth/login', {
      user: username,
      password,
      'g-recaptcha-response': recaptchaData
    })).then(response => {
      if (!(response.data instanceof Object)) {
        return reject(new Error('An error occurred while processing the login request.'));
      }
      return resolve({
        complete: response.data.data.complete,
        intended: response.data.data.intended || undefined,
        confirmationToken: response.data.data.confirmation_token || undefined
      });
    }).catch(reject);
  });
});
// EXTERNAL MODULE: ./node_modules/formik/dist/formik.esm.js + 6 modules
var formik_esm = __webpack_require__(4768);
// EXTERNAL MODULE: ./resources/scripts/components/FlashMessageRender.tsx
var FlashMessageRender = __webpack_require__(713);
;// ./resources/scripts/components/auth/LoginFormContainer.tsx



const LoginFormContainer = _ref => {
  let {
    title,
    subtitle,
    children
  } = _ref;
  return /*#__PURE__*/react.createElement("div", {
    className: 'kyven-auth-shell'
  }, /*#__PURE__*/react.createElement("header", {
    className: 'kyven-auth-header'
  }, /*#__PURE__*/react.createElement("a", {
    href: '/',
    className: 'kyven-auth-brand',
    "aria-label": 'Kyven home'
  }, /*#__PURE__*/react.createElement("img", {
    src: '/assets/kyven_logo.png',
    alt: ''
  }), /*#__PURE__*/react.createElement("span", null, "KYVEN")), /*#__PURE__*/react.createElement("span", {
    className: 'kyven-auth-tagline'
  }, "GAME SERVER CONTROL PANEL")), /*#__PURE__*/react.createElement("main", {
    className: 'kyven-auth-main'
  }, /*#__PURE__*/react.createElement("section", {
    className: 'kyven-auth-card',
    "aria-labelledby": 'kyven-auth-title'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'kyven-auth-card-brand'
  }, /*#__PURE__*/react.createElement("img", {
    src: '/assets/kyven_logo.png',
    alt: ''
  }), /*#__PURE__*/react.createElement("span", null, "KYVEN")), title && /*#__PURE__*/react.createElement("h1", {
    id: 'kyven-auth-title',
    className: 'kyven-auth-title'
  }, title), subtitle && /*#__PURE__*/react.createElement("p", {
    className: 'kyven-auth-subtitle'
  }, subtitle), /*#__PURE__*/react.createElement(FlashMessageRender/* default */.A, {
    className: 'kyven-auth-flashes'
  }), /*#__PURE__*/react.createElement(formik_esm/* Form */.lV, {
    className: 'kyven-auth-form'
  }, children), /*#__PURE__*/react.createElement("p", {
    className: 'kyven-auth-powered'
  }, "Powered by", ' ', /*#__PURE__*/react.createElement("a", {
    href: 'https://pterodactyl.io',
    target: '_blank',
    rel: 'noopener noreferrer'
  }, "Pterodactyl Software")))), /*#__PURE__*/react.createElement("footer", {
    className: 'kyven-auth-footer'
  }, /*#__PURE__*/react.createElement("span", null, "\xA9 2025 - ", new Date().getFullYear(), " Kyven"), /*#__PURE__*/react.createElement("span", null, "Secure game server management")));
};
/* harmony default export */ const auth_LoginFormContainer = (LoginFormContainer);
// EXTERNAL MODULE: ./node_modules/easy-peasy/dist/easy-peasy.js
var easy_peasy = __webpack_require__(5298);
// EXTERNAL MODULE: ./node_modules/yup/es/index.js + 95 modules
var es = __webpack_require__(3617);
// EXTERNAL MODULE: ./resources/scripts/components/elements/Field.tsx
var Field = __webpack_require__(8332);
// EXTERNAL MODULE: ./resources/scripts/components/elements/Button.tsx
var Button = __webpack_require__(6454);
// EXTERNAL MODULE: ./node_modules/reaptcha/dist/index.js
var dist = __webpack_require__(7990);
var dist_default = /*#__PURE__*/__webpack_require__.n(dist);
// EXTERNAL MODULE: ./resources/scripts/plugins/useFlash.ts
var useFlash = __webpack_require__(5161);
;// ./resources/scripts/components/auth/LoginContainer.tsx

function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }











const discordErrorMessage = (code, registrationEnabled) => {
  if (code === 'discord_not_configured') {
    return 'Discord sign-in has not been configured by the panel administrator yet.';
  }
  if (code === 'discord_cancelled') {
    return 'Discord sign-in was cancelled.';
  }
  if (code === 'discord_account_not_found') {
    return registrationEnabled ? 'No panel account matches this verified Discord email. Create an account with the same email first, then try Discord sign-in again.' : 'No panel account matches this verified Discord email. Contact the panel administrator to request access.';
  }
  if (code === 'discord_unverified') {
    return 'Discord must provide a verified email address to sign in.';
  }
  return 'Discord sign-in could not be completed. Please try again or use your panel password.';
};
const LoginContainer = _ref => {
  var _window$KyvenAuthConf, _window$KyvenAuthConf2, _window$KyvenAuthConf3, _window$KyvenAuthConf4;
  let {
    history,
    location
  } = _ref;
  const ref = (0,react.useRef)(null);
  const [token, setToken] = (0,react.useState)('');
  const {
    clearFlashes,
    clearAndAddHttpError,
    addFlash
  } = (0,useFlash/* default */.A)();
  const {
    enabled: recaptchaEnabled,
    siteKey
  } = (0,easy_peasy/* useStoreState */.O$)(state => state.settings.data.recaptcha);
  const registrationEnabled = (_window$KyvenAuthConf = (_window$KyvenAuthConf2 = window.KyvenAuthConfig) === null || _window$KyvenAuthConf2 === void 0 ? void 0 : _window$KyvenAuthConf2.registrationEnabled) !== null && _window$KyvenAuthConf !== void 0 ? _window$KyvenAuthConf : true;
  const discordEnabled = (_window$KyvenAuthConf3 = (_window$KyvenAuthConf4 = window.KyvenAuthConfig) === null || _window$KyvenAuthConf4 === void 0 ? void 0 : _window$KyvenAuthConf4.discordEnabled) !== null && _window$KyvenAuthConf3 !== void 0 ? _window$KyvenAuthConf3 : false;
  const authError = new URLSearchParams(location.search).get('auth_error');
  (0,react.useEffect)(() => {
    clearFlashes();
  }, [clearFlashes]);
  (0,react.useEffect)(() => {
    if (!authError) return;
    addFlash({
      type: 'error',
      title: 'Sign-in failed',
      message: discordErrorMessage(authError, registrationEnabled)
    });
    history.replace('/auth/login');
  }, [authError, history, addFlash]);
  const onSubmit = (values, _ref2) => {
    let {
      setSubmitting
    } = _ref2;
    clearFlashes();

    // The panel's normal login client is responsible for CSRF-cookie setup,
    // optional reCAPTCHA data, the response shape, and its 2FA checkpoint.
    if (recaptchaEnabled && !token) {
      ref.current.execute().catch(error => {
        console.error(error);
        setSubmitting(false);
        clearAndAddHttpError({
          error
        });
      });
      return;
    }
    login(_objectSpread(_objectSpread({}, values), {}, {
      recaptchaData: token
    })).then(response => {
      if (response.complete) {
        // @ts-expect-error this is valid
        window.location = response.intended || '/';
        return;
      }
      history.replace('/auth/login/checkpoint', {
        token: response.confirmationToken
      });
    }).catch(error => {
      console.error(error);
      setToken('');
      if (ref.current) ref.current.reset();
      setSubmitting(false);
      clearAndAddHttpError({
        error
      });
    });
  };
  return /*#__PURE__*/react.createElement(formik_esm/* Formik */.l1, {
    onSubmit: onSubmit,
    initialValues: {
      username: '',
      password: ''
    },
    validationSchema: (0,es/* object */.Ik)().shape({
      username: (0,es/* string */.Yj)().required('An email address or username is required.'),
      password: (0,es/* string */.Yj)().required('Please enter your account password.')
    })
  }, _ref3 => {
    let {
      isSubmitting,
      setSubmitting,
      submitForm
    } = _ref3;
    return /*#__PURE__*/react.createElement(auth_LoginFormContainer, {
      title: 'Welcome Back',
      subtitle: 'Login to your Kyven account'
    }, /*#__PURE__*/react.createElement(Field/* default */.A, {
      light: true,
      type: 'text',
      label: 'Email Address or Username',
      name: 'username',
      autoComplete: 'username',
      disabled: isSubmitting
    }), /*#__PURE__*/react.createElement(Field/* default */.A, {
      light: true,
      type: 'password',
      label: 'Password',
      name: 'password',
      autoComplete: 'current-password',
      disabled: isSubmitting
    }), /*#__PURE__*/react.createElement("div", {
      className: 'kyven-auth-links'
    }, /*#__PURE__*/react.createElement(react_router_dom/* Link */.N_, {
      to: '/auth/password'
    }, "Forgot password?"), registrationEnabled && /*#__PURE__*/react.createElement(react_router_dom/* Link */.N_, {
      to: '/auth/register'
    }, "Create an account")), /*#__PURE__*/react.createElement(Button/* default */.Ay, {
      type: 'submit',
      size: 'xlarge',
      isLoading: isSubmitting,
      disabled: isSubmitting
    }, "Login ", /*#__PURE__*/react.createElement("span", {
      "aria-hidden": 'true'
    }, "\u2192")), discordEnabled && /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement("div", {
      className: 'kyven-auth-divider'
    }, "OR"), /*#__PURE__*/react.createElement("a", {
      href: '/auth/discord',
      className: 'kyven-auth-discord'
    }, /*#__PURE__*/react.createElement("svg", {
      width: "19",
      height: "19",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      "aria-hidden": "true"
    }, /*#__PURE__*/react.createElement("path", {
      d: "M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"
    })), /*#__PURE__*/react.createElement("span", null, "Login with Discord"))), recaptchaEnabled && /*#__PURE__*/react.createElement((dist_default()), {
      ref: ref,
      size: 'invisible',
      sitekey: siteKey || '_invalid_key',
      onVerify: response => {
        setToken(response);
        submitForm();
      },
      onExpire: () => {
        setSubmitting(false);
        setToken('');
      }
    }));
  });
};
/* harmony default export */ const auth_LoginContainer = (LoginContainer);
;// ./resources/scripts/api/auth/register.ts

/* harmony default export */ const register = (_ref => {
  let {
    email,
    username,
    firstname,
    lastname,
    recaptchaData
  } = _ref;
  return new Promise((resolve, reject) => {
    http/* default */.Ay.get('/sanctum/csrf-cookie').then(() => http/* default */.Ay.post('/auth/register', {
      email,
      username,
      firstname,
      lastname,
      'g-recaptcha-response': recaptchaData
    })).then(response => {
      var _response$data, _response$data$data;
      return resolve(((_response$data = response.data) === null || _response$data === void 0 ? void 0 : (_response$data$data = _response$data.data) === null || _response$data$data === void 0 ? void 0 : _response$data$data.message) || 'If the details are eligible, account setup instructions have been sent by email.');
    }).catch(reject);
  });
});
;// ./resources/scripts/components/auth/RegisterContainer.tsx

function RegisterContainer_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function RegisterContainer_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? RegisterContainer_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : RegisterContainer_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }











const RegisterContainer = () => {
  var _window$KyvenAuthConf, _window$KyvenAuthConf2;
  const ref = (0,react.useRef)(null);
  const [token, setToken] = (0,react.useState)('');
  const {
    clearFlashes,
    clearAndAddHttpError,
    addFlash
  } = (0,useFlash/* default */.A)();
  const {
    enabled: recaptchaEnabled,
    siteKey
  } = (0,easy_peasy/* useStoreState */.O$)(state => state.settings.data.recaptcha);
  const registrationEnabled = (_window$KyvenAuthConf = (_window$KyvenAuthConf2 = window.KyvenAuthConfig) === null || _window$KyvenAuthConf2 === void 0 ? void 0 : _window$KyvenAuthConf2.registrationEnabled) !== null && _window$KyvenAuthConf !== void 0 ? _window$KyvenAuthConf : true;
  (0,react.useEffect)(() => {
    clearFlashes();
  }, []);
  const onSubmit = (values, _ref) => {
    let {
      setSubmitting,
      resetForm
    } = _ref;
    clearFlashes();
    if (recaptchaEnabled && !token) {
      ref.current.execute().catch(error => {
        setSubmitting(false);
        clearAndAddHttpError({
          error
        });
      });
      return;
    }
    register(RegisterContainer_objectSpread(RegisterContainer_objectSpread({}, values), {}, {
      recaptchaData: token
    })).then(message => {
      resetForm();
      setToken('');
      if (ref.current) ref.current.reset();
      addFlash({
        type: 'success',
        title: 'Check your email',
        message
      });
    }).catch(error => {
      setToken('');
      if (ref.current) ref.current.reset();
      clearAndAddHttpError({
        error
      });
    }).finally(() => setSubmitting(false));
  };
  if (!registrationEnabled) {
    return /*#__PURE__*/react.createElement(formik_esm/* Formik */.l1, {
      initialValues: {},
      onSubmit: () => undefined
    }, /*#__PURE__*/react.createElement(auth_LoginFormContainer, {
      title: 'Registration is closed',
      subtitle: 'New panel accounts are not being accepted right now.'
    }, /*#__PURE__*/react.createElement(react_router_dom/* Link */.N_, {
      to: '/auth/login'
    }, "Return to login")));
  }
  return /*#__PURE__*/react.createElement(formik_esm/* Formik */.l1, {
    onSubmit: onSubmit,
    initialValues: {
      email: '',
      username: '',
      firstname: '',
      lastname: ''
    },
    validationSchema: (0,es/* object */.Ik)().shape({
      email: (0,es/* string */.Yj)().email('Enter a valid email address.').required('An email address is required.'),
      username: (0,es/* string */.Yj)().matches(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*[a-zA-Z0-9]$/, 'Use letters, numbers, dots, dashes, or underscores; start and end with a letter or number.').min(3, 'Your username must contain at least 3 characters.').max(191, 'Your username is too long.').required('A username is required.'),
      firstname: (0,es/* string */.Yj)().trim().max(191).required('A first name is required.'),
      lastname: (0,es/* string */.Yj)().trim().max(191).required('A last name is required.')
    })
  }, _ref2 => {
    let {
      isSubmitting,
      setSubmitting,
      submitForm
    } = _ref2;
    return /*#__PURE__*/react.createElement(auth_LoginFormContainer, {
      title: 'Create your account',
      subtitle: 'We will email you a secure link to set your password.'
    }, /*#__PURE__*/react.createElement(Field/* default */.A, {
      light: true,
      type: 'email',
      label: 'Email Address',
      name: 'email',
      autoComplete: 'email',
      disabled: isSubmitting
    }), /*#__PURE__*/react.createElement(Field/* default */.A, {
      light: true,
      type: 'text',
      label: 'Username',
      name: 'username',
      autoComplete: 'username',
      disabled: isSubmitting
    }), /*#__PURE__*/react.createElement(Field/* default */.A, {
      light: true,
      type: 'text',
      label: 'First Name',
      name: 'firstname',
      autoComplete: 'given-name',
      disabled: isSubmitting
    }), /*#__PURE__*/react.createElement(Field/* default */.A, {
      light: true,
      type: 'text',
      label: 'Last Name',
      name: 'lastname',
      autoComplete: 'family-name',
      disabled: isSubmitting
    }), /*#__PURE__*/react.createElement(Button/* default */.Ay, {
      type: 'submit',
      size: 'xlarge',
      isLoading: isSubmitting,
      disabled: isSubmitting
    }, "Send setup email"), recaptchaEnabled && /*#__PURE__*/react.createElement((dist_default()), {
      ref: ref,
      size: 'invisible',
      sitekey: siteKey || '_invalid_key',
      onVerify: response => {
        setToken(response);
        submitForm();
      },
      onExpire: () => {
        setSubmitting(false);
        setToken('');
      }
    }), /*#__PURE__*/react.createElement("div", {
      className: 'kyven-auth-links'
    }, /*#__PURE__*/react.createElement("span", null), /*#__PURE__*/react.createElement(react_router_dom/* Link */.N_, {
      to: '/auth/login'
    }, "Already have an account?")));
  });
};
/* harmony default export */ const auth_RegisterContainer = (RegisterContainer);
// EXTERNAL MODULE: ./node_modules/styled-components/dist/styled-components.browser.esm.js + 4 modules
var styled_components_browser_esm = __webpack_require__(4859);
;// ./resources/scripts/api/auth/requestPasswordResetEmail.ts

/* harmony default export */ const requestPasswordResetEmail = ((email, recaptchaData) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.post('/auth/password', {
      email,
      'g-recaptcha-response': recaptchaData
    }).then(response => resolve(response.data.status || '')).catch(reject);
  });
});
;// ./resources/scripts/components/auth/ForgotPasswordContainer.tsx
















/* harmony default export */ const ForgotPasswordContainer = (() => {
  const ref = (0,react.useRef)(null);
  const [token, setToken] = (0,react.useState)('');
  const {
    clearFlashes,
    addFlash
  } = (0,useFlash/* default */.A)();
  const {
    enabled: recaptchaEnabled,
    siteKey
  } = (0,easy_peasy/* useStoreState */.O$)(state => state.settings.data.recaptcha);
  (0,react.useEffect)(() => {
    clearFlashes();
  }, []);
  const handleSubmission = (_ref, _ref2) => {
    let {
      email
    } = _ref;
    let {
      setSubmitting,
      resetForm
    } = _ref2;
    clearFlashes();

    // If there is no token in the state yet, request the token and then abort this submit request
    // since it will be re-submitted when the recaptcha data is returned by the component.
    if (recaptchaEnabled && !token) {
      ref.current.execute().catch(error => {
        console.error(error);
        setSubmitting(false);
        addFlash({
          type: 'error',
          title: 'Error',
          message: (0,http/* httpErrorToHuman */.Tn)(error)
        });
      });
      return;
    }
    requestPasswordResetEmail(email, token).then(response => {
      resetForm();
      addFlash({
        type: 'success',
        title: 'Success',
        message: response
      });
    }).catch(error => {
      console.error(error);
      addFlash({
        type: 'error',
        title: 'Error',
        message: (0,http/* httpErrorToHuman */.Tn)(error)
      });
    }).then(() => {
      setToken('');
      if (ref.current) ref.current.reset();
      setSubmitting(false);
    });
  };
  return /*#__PURE__*/react.createElement(formik_esm/* Formik */.l1, {
    onSubmit: handleSubmission,
    initialValues: {
      email: ''
    },
    validationSchema: (0,es/* object */.Ik)().shape({
      email: (0,es/* string */.Yj)().email('A valid email address must be provided to continue.').required('A valid email address must be provided to continue.')
    })
  }, _ref3 => {
    let {
      isSubmitting,
      setSubmitting,
      submitForm
    } = _ref3;
    return /*#__PURE__*/react.createElement(auth_LoginFormContainer, {
      title: 'Reset your password',
      subtitle: 'Enter your account email and we will send you a reset link.'
    }, /*#__PURE__*/react.createElement(Field/* default */.A, {
      light: true,
      label: 'Email',
      description: 'Enter your account email address to receive instructions on resetting your password.',
      name: 'email',
      type: 'email'
    }), /*#__PURE__*/react.createElement(_StyledDiv, null, /*#__PURE__*/react.createElement(Button/* default */.Ay, {
      type: 'submit',
      size: 'xlarge',
      disabled: isSubmitting,
      isLoading: isSubmitting
    }, "Send Email")), recaptchaEnabled && /*#__PURE__*/react.createElement((dist_default()), {
      ref: ref,
      size: 'invisible',
      sitekey: siteKey || '_invalid_key',
      onVerify: response => {
        setToken(response);
        submitForm();
      },
      onExpire: () => {
        setSubmitting(false);
        setToken('');
      }
    }), /*#__PURE__*/react.createElement(_StyledDiv2, null, /*#__PURE__*/react.createElement(_StyledLink, {
      to: '/auth/login'
    }, "Return to Login")));
  });
});
var _StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ForgotPasswordContainer___StyledDiv",
  componentId: "sc-1crept1-0"
})({
  "marginTop": "1.5rem"
});
var _StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ForgotPasswordContainer___StyledDiv2",
  componentId: "sc-1crept1-1"
})({
  "marginTop": "1.5rem",
  "textAlign": "center"
});
var _StyledLink = (0,styled_components_browser_esm/* default */.Ay)(react_router_dom/* Link */.N_).withConfig({
  displayName: "ForgotPasswordContainer___StyledLink",
  componentId: "sc-1crept1-2"
})({
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(68, 58, 92, var(--tw-text-opacity))",
  "letterSpacing": "0.025em",
  "textTransform": "uppercase",
  "textDecoration": "none",
  ":hover": {
    "--tw-text-opacity": "1",
    "color": "rgba(36, 36, 39, var(--tw-text-opacity))"
  }
});
;// ./resources/scripts/api/auth/performPasswordReset.ts

/* harmony default export */ const performPasswordReset = ((email, data) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.post('/auth/password/reset', {
      email,
      token: data.token,
      password: data.password,
      password_confirmation: data.passwordConfirmation
    }).then(response => resolve({
      redirectTo: response.data.redirect_to,
      sendToLogin: response.data.send_to_login
    })).catch(reject);
  });
});
// EXTERNAL MODULE: ./resources/scripts/components/elements/Input.tsx
var Input = __webpack_require__(5960);
;// ./resources/scripts/components/auth/ResetPasswordContainer.tsx
















/* harmony default export */ const ResetPasswordContainer = (_ref => {
  let {
    match,
    location
  } = _ref;
  const [email, setEmail] = (0,react.useState)('');
  const {
    clearFlashes,
    addFlash
  } = (0,easy_peasy/* useStoreActions */.E9)(actions => actions.flashes);
  const parsed = new URLSearchParams(location.search);
  if (email.length === 0 && parsed.get('email')) {
    setEmail(parsed.get('email') || '');
  }
  const submit = (_ref2, _ref3) => {
    let {
      password,
      passwordConfirmation
    } = _ref2;
    let {
      setSubmitting
    } = _ref3;
    clearFlashes();
    performPasswordReset(email, {
      token: match.params.token,
      password,
      passwordConfirmation
    }).then(() => {
      // @ts-expect-error this is valid
      window.location = '/';
    }).catch(error => {
      console.error(error);
      setSubmitting(false);
      addFlash({
        type: 'error',
        title: 'Error',
        message: (0,http/* httpErrorToHuman */.Tn)(error)
      });
    });
  };
  return /*#__PURE__*/react.createElement(formik_esm/* Formik */.l1, {
    onSubmit: submit,
    initialValues: {
      password: '',
      passwordConfirmation: ''
    },
    validationSchema: (0,es/* object */.Ik)().shape({
      password: (0,es/* string */.Yj)().required('A new password is required.').min(8, 'Your new password should be at least 8 characters in length.'),
      passwordConfirmation: (0,es/* string */.Yj)().required('Your new password does not match.')
      // @ts-expect-error this is valid
      .oneOf([(0,es/* ref */.KR)('password'), null], 'Your new password does not match.')
    })
  }, _ref4 => {
    let {
      isSubmitting
    } = _ref4;
    return /*#__PURE__*/react.createElement(auth_LoginFormContainer, {
      title: 'Choose a new password',
      subtitle: 'Set a new password for your Kyven account.'
    }, /*#__PURE__*/react.createElement("div", null, /*#__PURE__*/react.createElement("label", null, "Email"), /*#__PURE__*/react.createElement(Input/* default */.A, {
      value: email,
      isLight: true,
      disabled: true
    })), /*#__PURE__*/react.createElement(ResetPasswordContainer_StyledDiv, null, /*#__PURE__*/react.createElement(Field/* default */.A, {
      light: true,
      label: 'New Password',
      name: 'password',
      type: 'password',
      description: 'Passwords must be at least 8 characters in length.'
    })), /*#__PURE__*/react.createElement(ResetPasswordContainer_StyledDiv2, null, /*#__PURE__*/react.createElement(Field/* default */.A, {
      light: true,
      label: 'Confirm New Password',
      name: 'passwordConfirmation',
      type: 'password'
    })), /*#__PURE__*/react.createElement(_StyledDiv3, null, /*#__PURE__*/react.createElement(Button/* default */.Ay, {
      size: 'xlarge',
      type: 'submit',
      disabled: isSubmitting,
      isLoading: isSubmitting
    }, "Reset Password")), /*#__PURE__*/react.createElement(_StyledDiv4, null, /*#__PURE__*/react.createElement(ResetPasswordContainer_StyledLink, {
      to: '/auth/login'
    }, "Return to Login")));
  });
});
var ResetPasswordContainer_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ResetPasswordContainer___StyledDiv",
  componentId: "sc-1gvxg4x-0"
})({
  "marginTop": "1.5rem"
});
var ResetPasswordContainer_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ResetPasswordContainer___StyledDiv2",
  componentId: "sc-1gvxg4x-1"
})({
  "marginTop": "1.5rem"
});
var _StyledDiv3 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ResetPasswordContainer___StyledDiv3",
  componentId: "sc-1gvxg4x-2"
})({
  "marginTop": "1.5rem"
});
var _StyledDiv4 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "ResetPasswordContainer___StyledDiv4",
  componentId: "sc-1gvxg4x-3"
})({
  "marginTop": "1.5rem",
  "textAlign": "center"
});
var ResetPasswordContainer_StyledLink = (0,styled_components_browser_esm/* default */.Ay)(react_router_dom/* Link */.N_).withConfig({
  displayName: "ResetPasswordContainer___StyledLink",
  componentId: "sc-1gvxg4x-4"
})({
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(68, 58, 92, var(--tw-text-opacity))",
  "letterSpacing": "0.025em",
  "textDecoration": "none",
  "textTransform": "uppercase",
  ":hover": {
    "--tw-text-opacity": "1",
    "color": "rgba(48, 48, 52, var(--tw-text-opacity))"
  }
});
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/extends.js
var esm_extends = __webpack_require__(4180);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js
var objectWithoutProperties = __webpack_require__(8801);
;// ./resources/scripts/api/auth/loginCheckpoint.ts

/* harmony default export */ const loginCheckpoint = ((token, code, recoveryToken) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.post('/auth/login/checkpoint', {
      confirmation_token: token,
      authentication_code: code,
      recovery_token: recoveryToken && recoveryToken.length > 0 ? recoveryToken : undefined
    }).then(response => resolve({
      complete: response.data.data.complete,
      intended: response.data.data.intended || undefined
    })).catch(reject);
  });
});
;// ./resources/scripts/components/auth/LoginCheckpointContainer.tsx
















const LoginCheckpointContainer = () => {
  const {
    isSubmitting,
    setFieldValue
  } = (0,formik_esm/* useFormikContext */.j7)();
  const [isMissingDevice, setIsMissingDevice] = (0,react.useState)(false);
  return /*#__PURE__*/react.createElement(auth_LoginFormContainer, {
    title: 'Device Checkpoint',
    subtitle: 'Enter the code from your authenticator app to continue.'
  }, /*#__PURE__*/react.createElement(LoginCheckpointContainer_StyledDiv, null, /*#__PURE__*/react.createElement(Field/* default */.A, {
    light: true,
    name: isMissingDevice ? 'recoveryCode' : 'code',
    label: isMissingDevice ? 'Recovery Code' : 'Authentication Code',
    description: isMissingDevice ? 'Enter one of the recovery codes generated when you setup 2-Factor authentication on this account in order to continue.' : 'Enter the two-factor token generated by your device.',
    type: 'text',
    autoComplete: 'one-time-code',
    autoFocus: true
  })), /*#__PURE__*/react.createElement(LoginCheckpointContainer_StyledDiv2, null, /*#__PURE__*/react.createElement(Button/* default */.Ay, {
    size: 'xlarge',
    type: 'submit',
    disabled: isSubmitting,
    isLoading: isSubmitting
  }, "Continue")), /*#__PURE__*/react.createElement(LoginCheckpointContainer_StyledDiv3, null, /*#__PURE__*/react.createElement(_StyledSpan, {
    onClick: () => {
      setFieldValue('code', '');
      setFieldValue('recoveryCode', '');
      setIsMissingDevice(s => !s);
    }
  }, !isMissingDevice ? "I've Lost My Device" : 'I Have My Device')), /*#__PURE__*/react.createElement(LoginCheckpointContainer_StyledDiv4, null, /*#__PURE__*/react.createElement(LoginCheckpointContainer_StyledLink, {
    to: '/auth/login'
  }, "Return to Login")));
};
const EnhancedForm = (0,formik_esm/* withFormik */.bk)({
  handleSubmit: (_ref, _ref2) => {
    var _location$state, _window$KyvenAuthConf;
    let {
      code,
      recoveryCode
    } = _ref;
    let {
      setSubmitting,
      props: {
        clearAndAddHttpError,
        location
      }
    } = _ref2;
    loginCheckpoint(((_location$state = location.state) === null || _location$state === void 0 ? void 0 : _location$state.token) || ((_window$KyvenAuthConf = window.KyvenAuthConfig) === null || _window$KyvenAuthConf === void 0 ? void 0 : _window$KyvenAuthConf.confirmationToken) || '', code, recoveryCode).then(response => {
      if (response.complete) {
        // @ts-expect-error this is valid
        window.location = response.intended || '/';
        return;
      }
      setSubmitting(false);
    }).catch(error => {
      console.error(error);
      setSubmitting(false);
      clearAndAddHttpError({
        error
      });
    });
  },
  mapPropsToValues: () => ({
    code: '',
    recoveryCode: ''
  })
})(LoginCheckpointContainer);
/* harmony default export */ const auth_LoginCheckpointContainer = (_ref3 => {
  var _location$state2, _window$KyvenAuthConf2;
  let {
      history,
      location
    } = _ref3,
    props = (0,objectWithoutProperties/* default */.A)(_ref3, ["history", "location"]);
  const {
    clearAndAddHttpError
  } = (0,useFlash/* default */.A)();
  if (!((_location$state2 = location.state) === null || _location$state2 === void 0 ? void 0 : _location$state2.token) && !((_window$KyvenAuthConf2 = window.KyvenAuthConfig) === null || _window$KyvenAuthConf2 === void 0 ? void 0 : _window$KyvenAuthConf2.confirmationToken)) {
    history.replace('/auth/login');
    return null;
  }
  return /*#__PURE__*/react.createElement(EnhancedForm, (0,esm_extends/* default */.A)({
    clearAndAddHttpError: clearAndAddHttpError,
    history: history,
    location: location
  }, props));
});
var LoginCheckpointContainer_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "LoginCheckpointContainer___StyledDiv",
  componentId: "sc-1a62wwr-0"
})({
  "marginTop": "1.5rem"
});
var LoginCheckpointContainer_StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "LoginCheckpointContainer___StyledDiv2",
  componentId: "sc-1a62wwr-1"
})({
  "marginTop": "1.5rem"
});
var LoginCheckpointContainer_StyledDiv3 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "LoginCheckpointContainer___StyledDiv3",
  componentId: "sc-1a62wwr-2"
})({
  "marginTop": "1.5rem",
  "textAlign": "center"
});
var _StyledSpan = (0,styled_components_browser_esm/* default */.Ay)("span").withConfig({
  displayName: "LoginCheckpointContainer___StyledSpan",
  componentId: "sc-1a62wwr-3"
})({
  "cursor": "pointer",
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(68, 58, 92, var(--tw-text-opacity))",
  "letterSpacing": "0.025em",
  "textTransform": "uppercase",
  "textDecoration": "none",
  ":hover": {
    "--tw-text-opacity": "1",
    "color": "rgba(36, 36, 39, var(--tw-text-opacity))"
  }
});
var LoginCheckpointContainer_StyledDiv4 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "LoginCheckpointContainer___StyledDiv4",
  componentId: "sc-1a62wwr-4"
})({
  "marginTop": "1.5rem",
  "textAlign": "center"
});
var LoginCheckpointContainer_StyledLink = (0,styled_components_browser_esm/* default */.Ay)(react_router_dom/* Link */.N_).withConfig({
  displayName: "LoginCheckpointContainer___StyledLink",
  componentId: "sc-1a62wwr-5"
})({
  "fontSize": "0.75rem",
  "lineHeight": "1rem",
  "--tw-text-opacity": "1",
  "color": "rgba(68, 58, 92, var(--tw-text-opacity))",
  "letterSpacing": "0.025em",
  "textTransform": "uppercase",
  "textDecoration": "none",
  ":hover": {
    "--tw-text-opacity": "1",
    "color": "rgba(36, 36, 39, var(--tw-text-opacity))"
  }
});
// EXTERNAL MODULE: ./resources/scripts/components/elements/ScreenBlock.tsx
var ScreenBlock = __webpack_require__(5859);
// EXTERNAL MODULE: ./node_modules/react-router/esm/react-router.js + 2 modules
var react_router = __webpack_require__(5603);
;// ./resources/scripts/routers/AuthenticationRouter.tsx









/* harmony default export */ const AuthenticationRouter = (() => {
  const history = (0,react_router/* useHistory */.W6)();
  const location = (0,react_router/* useLocation */.zy)();
  const {
    path
  } = (0,react_router_dom/* useRouteMatch */.W5)();
  return /*#__PURE__*/react.createElement("div", {
    className: 'pt-8 xl:pt-32'
  }, /*#__PURE__*/react.createElement(react_router_dom/* Switch */.dO, {
    location: location
  }, /*#__PURE__*/react.createElement(react_router_dom/* Route */.qh, {
    path: `${path}/login`,
    component: auth_LoginContainer,
    exact: true
  }), /*#__PURE__*/react.createElement(react_router_dom/* Route */.qh, {
    path: `${path}/register`,
    component: auth_RegisterContainer,
    exact: true
  }), /*#__PURE__*/react.createElement(react_router_dom/* Route */.qh, {
    path: `${path}/login/checkpoint`,
    component: auth_LoginCheckpointContainer
  }), /*#__PURE__*/react.createElement(react_router_dom/* Route */.qh, {
    path: `${path}/password`,
    component: ForgotPasswordContainer,
    exact: true
  }), /*#__PURE__*/react.createElement(react_router_dom/* Route */.qh, {
    path: `${path}/password/reset/:token`,
    component: ResetPasswordContainer
  }), /*#__PURE__*/react.createElement(react_router_dom/* Route */.qh, {
    path: `${path}/checkpoint`
  }), /*#__PURE__*/react.createElement(react_router_dom/* Route */.qh, {
    path: '*'
  }, /*#__PURE__*/react.createElement(ScreenBlock/* NotFound */.Mk, {
    onBack: () => history.push('/auth/login')
  }))));
});

/***/ },

/***/ 7990
(module, __unused_webpack_exports, __webpack_require__) {

(function webpackUniversalModuleDefinition(root, factory) {
	if(true)
		module.exports = factory(__webpack_require__(7810));
	else // removed by dead control flow
{}
})(__webpack_require__.g, function(__WEBPACK_EXTERNAL_MODULE__0__) {
return /******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __nested_webpack_require_623__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __nested_webpack_require_623__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__nested_webpack_require_623__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__nested_webpack_require_623__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__nested_webpack_require_623__.d = function(exports, name, getter) {
/******/ 		if(!__nested_webpack_require_623__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__nested_webpack_require_623__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__nested_webpack_require_623__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __nested_webpack_require_623__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__nested_webpack_require_623__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __nested_webpack_require_623__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__nested_webpack_require_623__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__nested_webpack_require_623__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__nested_webpack_require_623__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__nested_webpack_require_623__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __nested_webpack_require_623__(__nested_webpack_require_623__.s = 1);
/******/ })
/************************************************************************/
/******/ ([
/* 0 */
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE__0__;

/***/ }),
/* 1 */
/***/ (function(module, __nested_webpack_exports__, __nested_webpack_require_4203__) {

"use strict";
__nested_webpack_require_4203__.r(__nested_webpack_exports__);

// EXTERNAL MODULE: external {"amd":"react","commonjs":"react","commonjs2":"react","root":"React"}
var external_amd_react_commonjs_react_commonjs2_react_root_React_ = __nested_webpack_require_4203__(0);
var external_amd_react_commonjs_react_commonjs2_react_root_React_default = /*#__PURE__*/__nested_webpack_require_4203__.n(external_amd_react_commonjs_react_commonjs2_react_root_React_);

// CONCATENATED MODULE: ./utils/injectScript.js
/* harmony default export */ var injectScript = (function (scriptSrc) {
  var script = document.createElement('script');
  script.async = true;
  script.defer = true;
  script.src = scriptSrc;

  if (document.head) {
    document.head.appendChild(script);
  }
});
// CONCATENATED MODULE: ./utils/isAnyScriptPresent.js
/* harmony default export */ var isAnyScriptPresent = (function (regex) {
  return Array.from(document.scripts).reduce(function (isPresent, script) {
    return isPresent ? isPresent : regex.test(script.src);
  }, false);
});
// CONCATENATED MODULE: ./index.js
function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }




var RECAPTCHA_SCRIPT_URL = 'https://recaptcha.net/recaptcha/api.js';
var RECAPTCHA_SCRIPT_REGEX = /(http|https):\/\/(www)?.+\/recaptcha/;

var index_Reaptcha =
/*#__PURE__*/
function (_Component) {
  _inherits(Reaptcha, _Component);

  function Reaptcha(props) {
    var _this;

    _classCallCheck(this, Reaptcha);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(Reaptcha).call(this, props));

    _defineProperty(_assertThisInitialized(_this), "container", null);

    _defineProperty(_assertThisInitialized(_this), "_isAvailable", function () {
      return Boolean(window && window.grecaptcha && window.grecaptcha.ready);
    });

    _defineProperty(_assertThisInitialized(_this), "_inject", function () {
      if (_this.props.inject && !isAnyScriptPresent(RECAPTCHA_SCRIPT_REGEX)) {
        var hlParam = _this.props.hl ? "&hl=".concat(_this.props.hl) : '';
        var src = "".concat(RECAPTCHA_SCRIPT_URL, "?render=explicit").concat(hlParam);
        injectScript(src);
      }
    });

    _defineProperty(_assertThisInitialized(_this), "_prepare", function () {
      var _this$props = _this.props,
          explicit = _this$props.explicit,
          onLoad = _this$props.onLoad;
      window.grecaptcha.ready(function () {
        _this.setState({
          ready: true
        }, function () {
          if (!explicit) {
            _this.renderExplicitly();
          }

          if (onLoad) {
            onLoad();
          }
        });
      });
    });

    _defineProperty(_assertThisInitialized(_this), "_renderRecaptcha", function (container, config) {
      return window.grecaptcha.render(container, config);
    });

    _defineProperty(_assertThisInitialized(_this), "_resetRecaptcha", function () {
      return window.grecaptcha.reset(_this.state.instanceId);
    });

    _defineProperty(_assertThisInitialized(_this), "_executeRecaptcha", function () {
      return window.grecaptcha.execute(_this.state.instanceId);
    });

    _defineProperty(_assertThisInitialized(_this), "_getResponseRecaptcha", function () {
      return window.grecaptcha.getResponse(_this.state.instanceId);
    });

    _defineProperty(_assertThisInitialized(_this), "_stopTimer", function () {
      if (_this.state.timer) {
        clearInterval(_this.state.timer);
      }
    });

    _defineProperty(_assertThisInitialized(_this), "componentDidMount", function () {
      _this._inject();

      if (_this._isAvailable()) {
        _this._prepare();
      } else {
        var timer = setInterval(function () {
          if (_this._isAvailable()) {
            _this._prepare();

            _this._stopTimer();
          }
        }, 500);

        _this.setState({
          timer: timer
        });
      }
    });

    _defineProperty(_assertThisInitialized(_this), "shouldComponentUpdate", function (nextProps) {
      return _this.props.className !== nextProps.className || !_this.state.rendered;
    });

    _defineProperty(_assertThisInitialized(_this), "componentWillUnmount", function () {
      _this._stopTimer();

      if (_this.state.rendered) {
        _this._resetRecaptcha();
      }
    });

    _defineProperty(_assertThisInitialized(_this), "renderExplicitly", function () {
      return new Promise(function (resolve, reject) {
        if (_this.state.rendered) {
          return reject(new Error('This recaptcha instance has been already rendered.'));
        }

        if (_this.state.ready && _this.container) {
          var instanceId = _this._renderRecaptcha(_this.container, {
            sitekey: _this.props.sitekey,
            theme: _this.props.theme,
            size: _this.props.size,
            badge: _this.state.invisible ? _this.props.badge : null,
            tabindex: _this.props.tabindex,
            callback: _this.props.onVerify,
            'expired-callback': _this.props.onExpire,
            'error-callback': _this.props.onError,
            isolated: _this.state.invisible ? _this.props.isolated : null,
            hl: _this.state.invisible ? null : _this.props.hl
          });

          _this.setState({
            instanceId: instanceId,
            rendered: true
          }, function () {
            if (_this.props.onRender) {
              _this.props.onRender();
            }

            resolve();
          });
        } else {
          return reject(new Error('Recaptcha is not ready for rendering yet.'));
        }
      });
    });

    _defineProperty(_assertThisInitialized(_this), "reset", function () {
      return new Promise(function (resolve, reject) {
        if (_this.state.rendered) {
          _this._resetRecaptcha();

          return resolve();
        }

        reject(new Error('This recaptcha instance did not render yet.'));
      });
    });

    _defineProperty(_assertThisInitialized(_this), "execute", function () {
      return new Promise(function (resolve, reject) {
        if (!_this.state.invisible) {
          return reject(new Error('Manual execution is only available for invisible size.'));
        }

        if (_this.state.rendered) {
          _this._executeRecaptcha();

          resolve();
        }

        return reject(new Error('This recaptcha instance did not render yet.'));
      });
    });

    _defineProperty(_assertThisInitialized(_this), "getResponse", function () {
      return new Promise(function (resolve, reject) {
        if (_this.state.rendered) {
          var _response = _this._getResponseRecaptcha();

          return resolve(_response);
        }

        reject(new Error('This recaptcha instance did not render yet.'));
      });
    });

    _defineProperty(_assertThisInitialized(_this), "render", function () {
      var container = external_amd_react_commonjs_react_commonjs2_react_root_React_default.a.createElement("div", {
        id: _this.props.id,
        className: _this.props.className,
        ref: function ref(e) {
          return _this.container = e;
        }
      });
      return _this.props.children ? _this.props.children({
        renderExplicitly: _this.renderExplicitly,
        reset: _this.reset,
        execute: _this.execute,
        getResponse: _this.getResponse,
        recaptchaComponent: container
      }) : container;
    });

    _this.state = {
      instanceId: null,
      ready: false,
      rendered: false,
      invisible: _this.props.size === 'invisible',
      timer: null
    };
    return _this;
  }

  return Reaptcha;
}(external_amd_react_commonjs_react_commonjs2_react_root_React_["Component"]);

_defineProperty(index_Reaptcha, "defaultProps", {
  id: '',
  className: 'g-recaptcha',
  theme: 'light',
  size: 'normal',
  badge: 'bottomright',
  tabindex: 0,
  explicit: false,
  inject: true,
  isolated: false,
  hl: ''
});

/* harmony default export */ var index = __nested_webpack_exports__["default"] = (index_Reaptcha);

/***/ })
/******/ ])["default"];
});

/***/ }

}]);