"use strict";
(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[921],{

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

/***/ 6921
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ FileEditContainer)
});

// EXTERNAL MODULE: ./node_modules/styled-components/dist/styled-components.browser.esm.js + 4 modules
var styled_components_browser_esm = __webpack_require__(4859);
// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(7810);
// EXTERNAL MODULE: ./resources/scripts/api/http.ts
var http = __webpack_require__(4134);
;// ./resources/scripts/api/server/files/getFileContents.ts

/* harmony default export */ const getFileContents = ((server, file) => {
  return new Promise((resolve, reject) => {
    http/* default */.Ay.get(`/api/client/servers/${server}/files/contents`, {
      params: {
        file
      },
      transformResponse: res => res,
      responseType: 'text'
    }).then(_ref => {
      let {
        data
      } = _ref;
      return resolve(data);
    }).catch(reject);
  });
});
// EXTERNAL MODULE: ./resources/scripts/components/elements/SpinnerOverlay.tsx
var SpinnerOverlay = __webpack_require__(4675);
// EXTERNAL MODULE: ./resources/scripts/api/server/files/saveFileContents.ts
var saveFileContents = __webpack_require__(3761);
// EXTERNAL MODULE: ./resources/scripts/components/server/files/FileManagerBreadcrumbs.tsx
var FileManagerBreadcrumbs = __webpack_require__(4299);
// EXTERNAL MODULE: ./node_modules/react-router/esm/react-router.js + 2 modules
var react_router = __webpack_require__(5603);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/extends.js
var esm_extends = __webpack_require__(4180);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js
var objectWithoutProperties = __webpack_require__(8801);
// EXTERNAL MODULE: ./resources/scripts/components/elements/Modal.tsx
var Modal = __webpack_require__(6015);
// EXTERNAL MODULE: ./node_modules/formik/dist/formik.esm.js + 6 modules
var formik_esm = __webpack_require__(4768);
// EXTERNAL MODULE: ./node_modules/yup/es/index.js + 95 modules
var es = __webpack_require__(3617);
// EXTERNAL MODULE: ./resources/scripts/components/elements/Field.tsx
var Field = __webpack_require__(8332);
// EXTERNAL MODULE: ./resources/scripts/state/server/index.ts + 5 modules
var server = __webpack_require__(9748);
// EXTERNAL MODULE: ./node_modules/pathe/dist/index.mjs + 1 modules
var dist = __webpack_require__(5595);
// EXTERNAL MODULE: ./resources/scripts/components/elements/Button.tsx
var Button = __webpack_require__(6454);
;// ./resources/scripts/components/server/files/FileNameModal.tsx











/* harmony default export */ const FileNameModal = (_ref => {
  let {
      onFileNamed,
      onDismissed
    } = _ref,
    props = (0,objectWithoutProperties/* default */.A)(_ref, ["onFileNamed", "onDismissed"]);
  const directory = server/* ServerContext */.P.useStoreState(state => state.files.directory);
  const submit = (values, _ref2) => {
    let {
      setSubmitting
    } = _ref2;
    onFileNamed((0,dist/* join */.fj)(directory, values.fileName));
    setSubmitting(false);
  };
  return /*#__PURE__*/react.createElement(formik_esm/* Formik */.l1, {
    onSubmit: submit,
    initialValues: {
      fileName: ''
    },
    validationSchema: (0,es/* object */.Ik)().shape({
      fileName: (0,es/* string */.Yj)().required().min(1)
    })
  }, _ref3 => {
    let {
      resetForm
    } = _ref3;
    return /*#__PURE__*/react.createElement(Modal/* default */.A, (0,esm_extends/* default */.A)({
      onDismissed: () => {
        resetForm();
        onDismissed();
      }
    }, props), /*#__PURE__*/react.createElement(formik_esm/* Form */.lV, null, /*#__PURE__*/react.createElement(Field/* default */.A, {
      id: 'fileName',
      name: 'fileName',
      label: 'File Name',
      description: 'Enter the name that this file should be saved as.',
      autoFocus: true
    }), /*#__PURE__*/react.createElement(_StyledDiv, null, /*#__PURE__*/react.createElement(Button/* default */.Ay, {
      type: 'submit'
    }, "Create File"))));
  });
});
var _StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "FileNameModal___StyledDiv",
  componentId: "sc-11rjmp3-0"
})({
  "marginTop": "1.5rem",
  "textAlign": "right"
});
// EXTERNAL MODULE: ./resources/scripts/components/elements/Can.tsx
var Can = __webpack_require__(7418);
// EXTERNAL MODULE: ./resources/scripts/components/FlashMessageRender.tsx
var FlashMessageRender = __webpack_require__(713);
// EXTERNAL MODULE: ./resources/scripts/components/elements/PageContentBlock.tsx
var PageContentBlock = __webpack_require__(3481);
// EXTERNAL MODULE: ./resources/scripts/components/elements/ScreenBlock.tsx
var ScreenBlock = __webpack_require__(5859);
// EXTERNAL MODULE: ./resources/scripts/components/elements/Select.tsx
var Select = __webpack_require__(4254);
;// ./resources/scripts/modes.ts
const modes = [{
  name: 'C',
  mime: 'text/x-csrc',
  mode: 'clike',
  ext: ['c', 'h', 'ino']
}, {
  name: 'C++',
  mime: 'text/x-c++src',
  mode: 'clike',
  ext: ['cpp', 'c++', 'cc', 'cxx', 'hpp', 'h++', 'hh', 'hxx'],
  alias: ['cpp']
}, {
  name: 'C#',
  mime: 'text/x-csharp',
  mode: 'clike',
  ext: ['cs'],
  alias: ['csharp', 'cs']
}, {
  name: 'CSS',
  mime: 'text/css',
  mode: 'css',
  ext: ['css']
}, {
  name: 'CQL',
  mime: 'text/x-cassandra',
  mode: 'sql',
  ext: ['cql']
}, {
  name: 'Diff',
  mime: 'text/x-diff',
  mode: 'diff',
  ext: ['diff', 'patch']
}, {
  name: 'Dockerfile',
  mime: 'text/x-dockerfile',
  mode: 'dockerfile',
  file: /^Dockerfile$/
}, {
  name: 'Git Markdown',
  mime: 'text/x-gfm',
  mode: 'gfm',
  file: /^(readme|contributing|history|license).md$/i
}, {
  name: 'Golang',
  mime: 'text/x-go',
  mode: 'go',
  ext: ['go']
}, {
  name: 'HTML',
  mime: 'text/html',
  mode: 'htmlmixed',
  ext: ['html', 'htm', 'handlebars', 'hbs'],
  alias: ['xhtml']
}, {
  name: 'HTTP',
  mime: 'message/http',
  mode: 'http'
}, {
  name: 'JavaScript',
  mime: 'text/javascript',
  mimes: ['text/javascript', 'text/ecmascript', 'application/javascript', 'application/x-javascript', 'application/ecmascript'],
  mode: 'javascript',
  ext: ['js'],
  alias: ['ecmascript', 'js', 'node']
}, {
  name: 'JSON',
  mime: 'application/json',
  mimes: ['application/json', 'application/x-json'],
  mode: 'javascript',
  ext: ['json', 'map'],
  alias: ['json5']
}, {
  name: 'Lua',
  mime: 'text/x-lua',
  mode: 'lua',
  ext: ['lua']
}, {
  name: 'Markdown',
  mime: 'text/x-markdown',
  mode: 'markdown',
  ext: ['markdown', 'md', 'mkd']
}, {
  name: 'MariaDB',
  mime: 'text/x-mariadb',
  mode: 'sql'
}, {
  name: 'MS SQL',
  mime: 'text/x-mssql',
  mode: 'sql'
}, {
  name: 'MySQL',
  mime: 'text/x-mysql',
  mode: 'sql'
}, {
  name: 'Nginx',
  mime: 'text/x-nginx-conf',
  mode: 'nginx',
  file: /nginx.*\.conf$/i
}, {
  name: 'PHP',
  mime: 'text/x-php',
  mimes: ['text/x-php', 'application/x-httpd-php', 'application/x-httpd-php-open'],
  mode: 'php',
  ext: ['php', 'php3', 'php4', 'php5', 'php7', 'phtml']
}, {
  name: 'Plain Text',
  mime: 'text/plain',
  mode: 'null',
  ext: ['txt', 'text', 'conf', 'def', 'list', 'log']
}, {
  name: 'PostgreSQL',
  mime: 'text/x-pgsql',
  mode: 'sql'
}, {
  name: 'Properties',
  mime: 'text/x-properties',
  mode: 'properties',
  ext: ['properties', 'ini', 'in'],
  alias: ['ini', 'properties']
}, {
  name: 'Pug',
  mime: 'text/x-pug',
  mimes: ['text/x-pug', 'text/x-jade'],
  mode: 'null',
  ext: ['pug']
}, {
  name: 'Python',
  mime: 'text/x-python',
  mode: 'python',
  ext: ['BUILD', 'bzl', 'py', 'pyw'],
  file: /^(BUCK|BUILD)$/
}, {
  name: 'Ruby',
  mime: 'text/x-ruby',
  mode: 'ruby',
  ext: ['rb'],
  alias: ['jruby', 'macruby', 'rake', 'rb', 'rbx']
}, {
  name: 'Rust',
  mime: 'text/x-rustsrc',
  mode: 'rust',
  ext: ['rs']
}, {
  name: 'Sass',
  mime: 'text/x-sass',
  mode: 'sass',
  ext: ['sass']
}, {
  name: 'SCSS',
  mime: 'text/x-scss',
  mode: 'css',
  ext: ['scss']
}, {
  name: 'Shell',
  mime: 'text/x-sh',
  mimes: ['text/x-sh', 'application/x-sh'],
  mode: 'shell',
  ext: ['sh', 'ksh', 'bash'],
  alias: ['bash', 'sh', 'zsh'],
  file: /^PKGBUILD$/
}, {
  name: 'SQL',
  mime: 'text/x-sql',
  mode: 'sql',
  ext: ['sql']
}, {
  name: 'SQLite',
  mime: 'text/x-sqlite',
  mode: 'sql'
}, {
  name: 'TOML',
  mime: 'text/x-toml',
  mode: 'toml',
  ext: ['toml']
}, {
  name: 'TypeScript',
  mime: 'application/typescript',
  mode: 'javascript',
  ext: ['ts'],
  alias: ['ts']
}, {
  name: 'Vue',
  mime: 'script/x-vue',
  mimes: ['script/x-vue', 'text/x-vue'],
  mode: 'vue',
  ext: ['vue']
}, {
  name: 'XML',
  mime: 'application/xml',
  mimes: ['application/xml', 'text/xml'],
  mode: 'xml',
  ext: ['xml', 'xsl', 'xsd', 'svg'],
  alias: ['rss', 'wsdl', 'xsd']
}, {
  name: 'YAML',
  mime: 'text/x-yaml',
  mimes: ['text/x-yaml', 'text/yaml'],
  mode: 'yaml',
  ext: ['yaml', 'yml'],
  alias: ['yml']
}];
/* harmony default export */ const scripts_modes = (modes);
// EXTERNAL MODULE: ./resources/scripts/plugins/useFlash.ts
var useFlash = __webpack_require__(5161);
// EXTERNAL MODULE: ./resources/scripts/components/elements/ErrorBoundary.tsx
var ErrorBoundary = __webpack_require__(2268);
// EXTERNAL MODULE: ./resources/scripts/helpers.ts
var helpers = __webpack_require__(6562);
// EXTERNAL MODULE: ./node_modules/codemirror/lib/codemirror.js
var codemirror = __webpack_require__(1719);
var codemirror_default = /*#__PURE__*/__webpack_require__.n(codemirror);
;// ./resources/scripts/components/elements/CodemirrorEditor.tsx




__webpack_require__(4125);
__webpack_require__(392);
__webpack_require__(4468);
__webpack_require__(9345);
__webpack_require__(8709);
__webpack_require__(1785);
__webpack_require__(4939);
__webpack_require__(9754);
__webpack_require__(3452);
__webpack_require__(2448);
__webpack_require__(666);
__webpack_require__(5259);
__webpack_require__(3980);
__webpack_require__(7261);
__webpack_require__(7623);
__webpack_require__(2569);
__webpack_require__(3945);
__webpack_require__(5943);
__webpack_require__(5103);
__webpack_require__(5397);
__webpack_require__(5976);
__webpack_require__(3075);
__webpack_require__(2758);
__webpack_require__(4535);
__webpack_require__(8997);
__webpack_require__(9298);
__webpack_require__(4618);
__webpack_require__(6385);
__webpack_require__(6439);
__webpack_require__(4202);
__webpack_require__(9082);
__webpack_require__(4869);
__webpack_require__(6583);
__webpack_require__(5341);
__webpack_require__(8023);
__webpack_require__(278);
__webpack_require__(8070);
__webpack_require__(8110);
__webpack_require__(7238);
__webpack_require__(798);
__webpack_require__(692);
__webpack_require__(9286);
__webpack_require__(4570);
__webpack_require__(3844);
__webpack_require__(268);
__webpack_require__(7366);
__webpack_require__(3294);
__webpack_require__(8712);
__webpack_require__(7518);
__webpack_require__(8726);
__webpack_require__(8274);
__webpack_require__(8050);
__webpack_require__(6158);
__webpack_require__(2570);
__webpack_require__(174);
__webpack_require__(1982);
__webpack_require__(9138);
__webpack_require__(4734);
__webpack_require__(5802);
__webpack_require__(1292);
__webpack_require__(7298);
__webpack_require__(8936);
__webpack_require__(5480);
__webpack_require__(3220);
__webpack_require__(6938);
__webpack_require__(1964);
__webpack_require__(9402);
__webpack_require__(4038);
__webpack_require__(960);
__webpack_require__(6778);
__webpack_require__(9834);
__webpack_require__(1262);
__webpack_require__(9406);
const EditorContainer = /*#__PURE__*/styled_components_browser_esm/* default */.Ay.div.withConfig({
  displayName: "CodemirrorEditor__EditorContainer",
  componentId: "sc-1dzlt6m-0"
})(["min-height:16rem;height:calc(100vh - 20rem);", ";> div{", ";}.CodeMirror{font-size:12px;line-height:1.375rem;}.CodeMirror-linenumber{padding:1px 12px 0 12px !important;}.CodeMirror-foldmarker{color:#cbccc6;text-shadow:none;margin-left:0.25rem;margin-right:0.25rem;}"], {
  "position": "relative"
}, {
  "borderRadius": "0.25rem",
  "height": "100%"
});
const findModeByFilename = filename => {
  for (let i = 0; i < scripts_modes.length; i++) {
    const info = scripts_modes[i];
    if (info.file && info.file.test(filename)) {
      return info;
    }
  }
  const dot = filename.lastIndexOf('.');
  const ext = dot > -1 && filename.substring(dot + 1, filename.length);
  if (ext) {
    for (let i = 0; i < scripts_modes.length; i++) {
      const info = scripts_modes[i];
      if (info.ext) {
        for (let j = 0; j < info.ext.length; j++) {
          if (info.ext[j] === ext) {
            return info;
          }
        }
      }
    }
  }
  return undefined;
};
/* harmony default export */ const CodemirrorEditor = (_ref => {
  let {
    style,
    initialContent,
    filename,
    mode,
    fetchContent,
    onContentSaved,
    onModeChanged,
    onContentChanged
  } = _ref;
  const [editor, setEditor] = (0,react.useState)();
  const ref = (0,react.useCallback)(node => {
    if (!node) return;
    const e = codemirror_default().fromTextArea(node, {
      mode: 'text/plain',
      theme: 'ayu-mirage',
      indentUnit: 4,
      smartIndent: true,
      tabSize: 4,
      indentWithTabs: false,
      lineWrapping: true,
      lineNumbers: true,
      foldGutter: true,
      fixedGutter: true,
      scrollbarStyle: 'overlay',
      coverGutterNextToScrollbar: false,
      readOnly: false,
      showCursorWhenSelecting: false,
      autofocus: false,
      spellcheck: true,
      autocorrect: false,
      autocapitalize: false,
      lint: false,
      // @ts-expect-error this property is actually used, the d.ts file for CodeMirror is incorrect.
      autoCloseBrackets: true,
      matchBrackets: true,
      gutters: ['CodeMirror-linenumbers', 'CodeMirror-foldgutter']
    });
    setEditor(e);
  }, []);
  (0,react.useEffect)(() => {
    var _findModeByFilename;
    if (filename === undefined) {
      return;
    }
    onModeChanged(((_findModeByFilename = findModeByFilename(filename)) === null || _findModeByFilename === void 0 ? void 0 : _findModeByFilename.mime) || 'text/plain');
  }, [filename]);
  (0,react.useEffect)(() => {
    editor && editor.setOption('mode', mode);
  }, [editor, mode]);
  (0,react.useEffect)(() => {
    if (editor) {
      editor.setValue(initialContent || '');
      // Reset the history so that "Ctrl+Z" doesn't delete the intial content
      // we just set above.
      editor.setHistory({
        done: [],
        undone: []
      });
    }
  }, [editor, initialContent]);
  (0,react.useEffect)(() => {
    if (!editor || !onContentChanged) return;
    const onChange = () => onContentChanged(editor.getValue());
    editor.on('change', onChange);
    return () => editor.off('change', onChange);
  }, [editor, onContentChanged]);
  (0,react.useEffect)(() => {
    if (!editor) {
      fetchContent(() => Promise.reject(new Error('no editor session has been configured')));
      return;
    }
    editor.addKeyMap({
      'Ctrl-S': () => onContentSaved(),
      'Cmd-S': () => onContentSaved()
    });
    fetchContent(() => Promise.resolve(editor.getValue()));
  }, [editor, fetchContent, onContentSaved]);
  return /*#__PURE__*/react.createElement(EditorContainer, {
    style: style
  }, /*#__PURE__*/react.createElement("textarea", {
    ref: ref
  }));
});
;// ./resources/scripts/components/server/files/FileEditContainer.tsx

































const getNewFileDraftKey = (uuid, directory) => `pterodactyl:new-file:${uuid}:${directory}`;
/* harmony default export */ const FileEditContainer = (() => {
  const [error, setError] = (0,react.useState)('');
  const {
    action
  } = (0,react_router/* useParams */.g)();
  const [loading, setLoading] = (0,react.useState)(action === 'edit');
  const [content, setContent] = (0,react.useState)('');
  const [modalVisible, setModalVisible] = (0,react.useState)(false);
  const [mode, setMode] = (0,react.useState)('text/plain');
  const history = (0,react_router/* useHistory */.W6)();
  const {
    hash
  } = (0,react_router/* useLocation */.zy)();
  const id = server/* ServerContext */.P.useStoreState(state => state.server.data.id);
  const uuid = server/* ServerContext */.P.useStoreState(state => state.server.data.uuid);
  const setDirectory = server/* ServerContext */.P.useStoreActions(actions => actions.files.setDirectory);
  const {
    addError,
    clearFlashes
  } = (0,useFlash/* default */.A)();
  const filePath = (0,helpers/* hashToPath */.DS)(hash);
  const directory = action === 'new' ? filePath : (0,dist/* dirname */.pD)(filePath);
  const draftKey = action === 'new' ? getNewFileDraftKey(uuid, directory) : undefined;
  const saveDraft = (0,react.useCallback)(value => {
    if (!draftKey) return;
    if (value.length > 0) {
      sessionStorage.setItem(draftKey, value);
    } else {
      sessionStorage.removeItem(draftKey);
    }
  }, [draftKey]);
  let fetchFileContent = null;
  (0,react.useEffect)(() => {
    setDirectory(directory);
  }, [directory, setDirectory]);
  (0,react.useEffect)(() => {
    if (!draftKey) return;
    setContent(sessionStorage.getItem(draftKey) || '');
  }, [draftKey]);
  (0,react.useEffect)(() => {
    if (action === 'new') return;
    setError('');
    setLoading(true);
    getFileContents(uuid, filePath).then(setContent).catch(error => {
      console.error(error);
      setError((0,http/* httpErrorToHuman */.Tn)(error));
    }).then(() => setLoading(false));
  }, [action, uuid, filePath]);
  const save = async name => {
    if (!fetchFileContent) {
      return;
    }
    setLoading(true);
    clearFlashes('files:view');
    let redirecting = false;
    try {
      const content = await fetchFileContent();
      await (0,saveFileContents/* default */.A)(uuid, name || filePath, content);
      if (name) {
        if (draftKey) {
          sessionStorage.removeItem(draftKey);
        }
        history.push(`/server/${id}/files/edit#/${(0,helpers/* encodePathSegments */.Kn)(name)}`);
        redirecting = true;
        return;
      }
    } catch (error) {
      console.error(error);
      addError({
        message: (0,http/* httpErrorToHuman */.Tn)(error),
        key: 'files:view'
      });
    } finally {
      if (!redirecting) {
        setLoading(false);
      }
    }
  };
  if (error) {
    return /*#__PURE__*/react.createElement(ScreenBlock/* ServerError */.gP, {
      message: error,
      onBack: () => history.goBack()
    });
  }
  return /*#__PURE__*/react.createElement(PageContentBlock/* default */.A, null, /*#__PURE__*/react.createElement(_StyledFlashMessageRender, {
    byKey: 'files:view'
  }), /*#__PURE__*/react.createElement(ErrorBoundary/* default */.A, null, /*#__PURE__*/react.createElement(FileEditContainer_StyledDiv, null, /*#__PURE__*/react.createElement(FileManagerBreadcrumbs/* default */.A, {
    withinFileEditor: true,
    isNewFile: action !== 'edit'
  }))), hash.replace(/^#/, '').endsWith('.pteroignore') && /*#__PURE__*/react.createElement(_StyledDiv2, null, /*#__PURE__*/react.createElement(_StyledP, null, "You're editing a ", /*#__PURE__*/react.createElement(_StyledCode, null, ".pteroignore"), ' ', "file. Any files or directories listed in here will be excluded from backups. Wildcards are supported by using an asterisk (", /*#__PURE__*/react.createElement(_StyledCode2, null, "*"), "). You can negate a prior rule by prepending an exclamation point (", /*#__PURE__*/react.createElement(_StyledCode3, null, "!"), ").")), /*#__PURE__*/react.createElement(FileNameModal, {
    visible: modalVisible,
    onDismissed: () => setModalVisible(false),
    onFileNamed: name => {
      setModalVisible(false);
      save(name);
    }
  }), /*#__PURE__*/react.createElement(_StyledDiv3, null, /*#__PURE__*/react.createElement(SpinnerOverlay/* default */.A, {
    visible: loading
  }), /*#__PURE__*/react.createElement(CodemirrorEditor, {
    mode: mode,
    filename: hash.replace(/^#/, ''),
    onModeChanged: setMode,
    initialContent: content,
    fetchContent: value => {
      fetchFileContent = value;
    },
    onContentSaved: () => {
      if (action !== 'edit') {
        setModalVisible(true);
      } else {
        save();
      }
    },
    onContentChanged: action === 'new' ? saveDraft : undefined
  })), /*#__PURE__*/react.createElement(_StyledDiv4, null, /*#__PURE__*/react.createElement(_StyledDiv5, null, /*#__PURE__*/react.createElement(Select/* default */.A, {
    value: mode,
    onChange: e => setMode(e.currentTarget.value)
  }, scripts_modes.map(mode => /*#__PURE__*/react.createElement("option", {
    key: `${mode.name}_${mode.mime}`,
    value: mode.mime
  }, mode.name)))), action === 'edit' ? /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'file.update'
  }, /*#__PURE__*/react.createElement(_StyledButton, {
    onClick: () => save()
  }, "Save Content")) : /*#__PURE__*/react.createElement(Can/* default */.A, {
    action: 'file.create'
  }, /*#__PURE__*/react.createElement(_StyledButton2, {
    onClick: () => setModalVisible(true)
  }, "Create File"))));
});
var _StyledFlashMessageRender = (0,styled_components_browser_esm/* default */.Ay)(FlashMessageRender/* default */.A).withConfig({
  displayName: "FileEditContainer___StyledFlashMessageRender",
  componentId: "sc-48rzpu-0"
})({
  "marginBottom": "1rem"
});
var FileEditContainer_StyledDiv = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "FileEditContainer___StyledDiv",
  componentId: "sc-48rzpu-1"
})({
  "marginBottom": "1rem"
});
var _StyledDiv2 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "FileEditContainer___StyledDiv2",
  componentId: "sc-48rzpu-2"
})({
  "marginBottom": "1rem",
  "padding": "1rem",
  "borderLeftWidth": "4px",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(16, 16, 18, var(--tw-bg-opacity))",
  "borderRadius": "0.25rem",
  "--tw-border-opacity": "1",
  "borderColor": "rgba(127, 80, 242, var(--tw-border-opacity))"
});
var _StyledP = (0,styled_components_browser_esm/* default */.Ay)("p").withConfig({
  displayName: "FileEditContainer___StyledP",
  componentId: "sc-48rzpu-3"
})({
  "--tw-text-opacity": "1",
  "color": "rgba(163, 154, 184, var(--tw-text-opacity))",
  "fontSize": "0.875rem",
  "lineHeight": "1.25rem"
});
var _StyledCode = (0,styled_components_browser_esm/* default */.Ay)("code").withConfig({
  displayName: "FileEditContainer___StyledCode",
  componentId: "sc-48rzpu-4"
})({
  "fontFamily": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(9, 6, 15, var(--tw-bg-opacity))",
  "borderRadius": "0.25rem",
  "paddingTop": "1px",
  "paddingBottom": "1px",
  "paddingLeft": "0.25rem",
  "paddingRight": "0.25rem"
});
var _StyledCode2 = (0,styled_components_browser_esm/* default */.Ay)("code").withConfig({
  displayName: "FileEditContainer___StyledCode2",
  componentId: "sc-48rzpu-5"
})({
  "fontFamily": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(9, 6, 15, var(--tw-bg-opacity))",
  "borderRadius": "0.25rem",
  "paddingTop": "1px",
  "paddingBottom": "1px",
  "paddingLeft": "0.25rem",
  "paddingRight": "0.25rem"
});
var _StyledCode3 = (0,styled_components_browser_esm/* default */.Ay)("code").withConfig({
  displayName: "FileEditContainer___StyledCode3",
  componentId: "sc-48rzpu-6"
})({
  "fontFamily": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(9, 6, 15, var(--tw-bg-opacity))",
  "borderRadius": "0.25rem",
  "paddingTop": "1px",
  "paddingBottom": "1px",
  "paddingLeft": "0.25rem",
  "paddingRight": "0.25rem"
});
var _StyledDiv3 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "FileEditContainer___StyledDiv3",
  componentId: "sc-48rzpu-7"
})({
  "position": "relative"
});
var _StyledDiv4 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "FileEditContainer___StyledDiv4",
  componentId: "sc-48rzpu-8"
})({
  "display": "flex",
  "justifyContent": "flex-end",
  "marginTop": "1rem"
});
var _StyledDiv5 = (0,styled_components_browser_esm/* default */.Ay)("div").withConfig({
  displayName: "FileEditContainer___StyledDiv5",
  componentId: "sc-48rzpu-9"
})({
  "flex": "1 1 0%",
  "borderRadius": "0.25rem",
  "--tw-bg-opacity": "1",
  "backgroundColor": "rgba(16, 16, 18, var(--tw-bg-opacity))",
  "marginRight": "1rem",
  "@media (min-width: 640px)": {
    "flex": "none"
  }
});
var _StyledButton = (0,styled_components_browser_esm/* default */.Ay)(Button/* default */.Ay).withConfig({
  displayName: "FileEditContainer___StyledButton",
  componentId: "sc-48rzpu-10"
})({
  "flex": "1 1 0%",
  "@media (min-width: 640px)": {
    "flex": "none"
  }
});
var _StyledButton2 = (0,styled_components_browser_esm/* default */.Ay)(Button/* default */.Ay).withConfig({
  displayName: "FileEditContainer___StyledButton2",
  componentId: "sc-48rzpu-11"
})({
  "flex": "1 1 0%",
  "@media (min-width: 640px)": {
    "flex": "none"
  }
});

/***/ }

}]);