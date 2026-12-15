"use strict";
(self["webpackChunkpterodactyl_panel"] = self["webpackChunkpterodactyl_panel"] || []).push([[945],{

/***/ 98
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ DashboardRouter)
});

// EXTERNAL MODULE: ./resources/scripts/components/theme/PanelTheme.tsx
var PanelTheme = __webpack_require__(8881);
// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(7810);
// EXTERNAL MODULE: ./node_modules/react-router-dom/esm/react-router-dom.js
var react_router_dom = __webpack_require__(7275);
// EXTERNAL MODULE: ./resources/scripts/api/getServers.ts
var getServers = __webpack_require__(2654);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/extends.js
var esm_extends = __webpack_require__(4180);
// EXTERNAL MODULE: ./node_modules/@fortawesome/react-fontawesome/index.es.js + 1 modules
var index_es = __webpack_require__(4457);
// EXTERNAL MODULE: ./node_modules/@fortawesome/free-solid-svg-icons/index.es.js
var free_solid_svg_icons_index_es = __webpack_require__(7648);
// EXTERNAL MODULE: ./node_modules/copy-to-clipboard/index.js
var copy_to_clipboard = __webpack_require__(623);
var copy_to_clipboard_default = /*#__PURE__*/__webpack_require__.n(copy_to_clipboard);
// EXTERNAL MODULE: ./resources/scripts/api/server/getServerResourceUsage.ts
var getServerResourceUsage = __webpack_require__(290);
// EXTERNAL MODULE: ./resources/scripts/lib/formatters.ts
var formatters = __webpack_require__(5872);
// EXTERNAL MODULE: ./resources/scripts/api/http.ts
var http = __webpack_require__(4134);
// EXTERNAL MODULE: ./resources/scripts/components/runtime/profile.ts
var runtime_profile = __webpack_require__(8958);
// EXTERNAL MODULE: ./resources/scripts/components/runtime/RuntimeIcon.tsx
var RuntimeIcon = __webpack_require__(4746);
;// ./resources/scripts/components/dashboard/ServerRow.tsx











const ServerRow = _ref => {
  var _stats$minecraft, _stats$minecraft2;
  let {
    server,
    className = '',
    reorder
  } = _ref;
  const [stats, setStats] = (0,react.useState)(null);
  const [copied, setCopied] = (0,react.useState)(false);
  const [pending, setPending] = (0,react.useState)(false);
  const [error, setError] = (0,react.useState)('');
  const [unavailable, setUnavailable] = (0,react.useState)(false);
  const profile = (0,runtime_profile/* runtimeProfile */.k)(server);
  const suspended = server.status === 'suspended' || (stats === null || stats === void 0 ? void 0 : stats.isSuspended);
  (0,react.useEffect)(() => {
    if (suspended || server.isNodeUnderMaintenance) return;
    let cancelled = false;
    const load = () => (0,getServerResourceUsage/* default */.A)(server.id).then(s => {
      if (!cancelled) {
        setStats(s);
        setUnavailable(false);
      }
    }).catch(() => {
      if (!cancelled) setUnavailable(true);
    });
    load();
    const timer = setInterval(load, 30000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [server.id, suspended, server.isNodeUnderMaintenance]);
  const allocation = server.allocations.find(a => a.isDefault) || server.allocations[0];
  const address = allocation ? `${allocation.alias || (0,formatters.ip)(allocation.ip)}:${allocation.port}` : 'No allocation';
  const state = suspended ? 'suspended' : server.isNodeUnderMaintenance ? 'maintenance' : unavailable ? 'unavailable' : (stats === null || stats === void 0 ? void 0 : stats.status) || 'loading';
  const power = signal => {
    setPending(true);
    setError('');
    http/* default */.Ay.post(`/api/client/servers/${server.id}/power`, {
      signal
    }).then(() => (0,getServerResourceUsage/* default */.A)(server.id)).then(setStats).catch(e => setError((0,http/* httpErrorToHuman */.Tn)(e))).finally(() => setPending(false));
  };
  const disabled = !stats || suspended || server.isNodeUnderMaintenance || pending || unavailable;
  const copyAddress = () => {
    if (allocation && copy_to_clipboard_default()(address)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  const metric = (label, icon, value, percent) => /*#__PURE__*/react.createElement("div", {
    className: 'bh-card-metric',
    title: label
  }, /*#__PURE__*/react.createElement("span", null, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: icon
  }), label), /*#__PURE__*/react.createElement("strong", null, value), /*#__PURE__*/react.createElement("div", {
    className: 'bh-meter'
  }, /*#__PURE__*/react.createElement("i", {
    style: {
      width: `${Math.min(100, Math.max(0, percent))}%`
    }
  })));
  const banner = server.bannerUrl || (profile.minecraft ? '/assets/eggs/minecraft_banner_new.png' : null);
  return /*#__PURE__*/react.createElement("article", (0,esm_extends/* default */.A)({}, reorder === null || reorder === void 0 ? void 0 : reorder.article, {
    className: `bh-panel bh-server-card ${className}`
  }), /*#__PURE__*/react.createElement("div", (0,esm_extends/* default */.A)({}, reorder === null || reorder === void 0 ? void 0 : reorder.heading, {
    className: `bh-card-heading ${banner ? 'bh-card-with-art' : ''}`
  }), banner && /*#__PURE__*/react.createElement("img", {
    draggable: false,
    className: 'bh-card-art',
    src: banner,
    alt: ''
  }), /*#__PURE__*/react.createElement("div", {
    className: 'bh-card-identity'
  }, /*#__PURE__*/react.createElement(RuntimeIcon/* default */.A, {
    kind: profile.kind,
    src: server.iconUrl || (profile.minecraft ? '/assets/eggs/minecraft_icon_new.png' : null)
  }), /*#__PURE__*/react.createElement("div", null, /*#__PURE__*/react.createElement(react_router_dom/* Link */.N_, {
    className: 'bh-card-name',
    to: `/server/${server.id}`
  }, server.name), /*#__PURE__*/react.createElement("span", {
    className: `bh-status bh-status-${state}`,
    title: profile.label
  }, /*#__PURE__*/react.createElement("i", null), state === 'running' ? 'Online' : state.charAt(0).toUpperCase() + state.slice(1))))), /*#__PURE__*/react.createElement("div", {
    className: `bh-card-metrics ${profile.minecraft ? 'bh-card-minecraft' : ''}`
  }, profile.minecraft && metric('Players', free_solid_svg_icons_index_es/* faUsers */.gdJ, (stats === null || stats === void 0 ? void 0 : (_stats$minecraft = stats.minecraft) === null || _stats$minecraft === void 0 ? void 0 : _stats$minecraft.available) ? `${stats.minecraft.online} / ${stats.minecraft.max}` : '—', (stats === null || stats === void 0 ? void 0 : (_stats$minecraft2 = stats.minecraft) === null || _stats$minecraft2 === void 0 ? void 0 : _stats$minecraft2.available) && stats.minecraft.max ? (stats.minecraft.online || 0) / stats.minecraft.max * 100 : 0), metric('CPU', free_solid_svg_icons_index_es/* faMicrochip */.YSV, stats ? `${stats.cpuUsagePercent.toFixed(1)}%` : '—', stats && server.limits.cpu ? stats.cpuUsagePercent / server.limits.cpu * 100 : 0), metric('Memory', free_solid_svg_icons_index_es/* faMemory */.HqV, stats ? (0,formatters/* bytesToString */.A)(stats.memoryUsageInBytes) : '—', stats && server.limits.memory ? stats.memoryUsageInBytes / (0,formatters/* mbToBytes */.h)(server.limits.memory) * 100 : 0), metric('Storage', free_solid_svg_icons_index_es/* faHdd */.MBK, stats ? (0,formatters/* bytesToString */.A)(stats.diskUsageInBytes) : '—', stats && server.limits.disk ? stats.diskUsageInBytes / (0,formatters/* mbToBytes */.h)(server.limits.disk) * 100 : 0)), error && /*#__PURE__*/react.createElement("p", {
    className: 'bh-error',
    role: 'alert'
  }, error), /*#__PURE__*/react.createElement("div", {
    className: 'bh-card-power bh-card-compact-actions'
  }, /*#__PURE__*/react.createElement("button", {
    className: 'bh-button bh-primary',
    disabled: !!disabled || state !== 'offline',
    onClick: () => power('start')
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faPlay */.ijD
  }), /*#__PURE__*/react.createElement("span", null, "Start")), /*#__PURE__*/react.createElement(react_router_dom/* Link */.N_, {
    className: 'bh-button',
    to: `/server/${server.id}/settings`
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faCog */.dB
  }), /*#__PURE__*/react.createElement("span", null, "Settings")), /*#__PURE__*/react.createElement("details", {
    className: 'bh-card-more',
    onBlur: e => {
      if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false;
    },
    onKeyDown: e => {
      if (e.key === 'Escape') e.currentTarget.open = false;
    }
  }, /*#__PURE__*/react.createElement("summary", {
    "aria-label": 'More server actions'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faEllipsisH */.vHW
  })), /*#__PURE__*/react.createElement("div", {
    className: 'bh-card-menu'
  }, reorder && /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement("button", {
    disabled: !reorder.previous,
    onClick: reorder.previous
  }, "\u2191 Move earlier"), /*#__PURE__*/react.createElement("button", {
    disabled: !reorder.next,
    onClick: reorder.next
  }, "\u2193 Move later")), /*#__PURE__*/react.createElement(react_router_dom/* Link */.N_, {
    to: `/server/${server.id}`
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faTerminal */.MNM
  }), /*#__PURE__*/react.createElement("span", null, "Console")), /*#__PURE__*/react.createElement("button", {
    disabled: !!disabled || !['running', 'starting'].includes(state),
    onClick: () => power('restart')
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faSyncAlt */.OtC
  }), "Restart"), /*#__PURE__*/react.createElement("button", {
    disabled: !!disabled || !['running', 'starting'].includes(state),
    onClick: () => power('stop')
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faSquare */.Nfw
  }), "Stop"), /*#__PURE__*/react.createElement("button", {
    onClick: copyAddress,
    title: address
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: copied ? free_solid_svg_icons_index_es/* faCheck */.e68 : free_solid_svg_icons_index_es/* faCopy */.jPR
  }), copied ? 'Copied' : 'Copy address')))));
};
/* harmony default export */ const dashboard_ServerRow = (/*#__PURE__*/(0,react.memo)(ServerRow));
;// ./resources/scripts/components/dashboard/cardOrder.ts
const readOrder = value => Array.isArray(value) ? Array.from(new Set(value.filter(id => typeof id === 'string'))) : [];
const sortCards = (items, order) => {
  const ranks = new Map(order.map((id, index) => [id, index]));
  return items.map((item, index) => ({
    item,
    index
  })).sort((a, b) => {
    var _ranks$get, _ranks$get2;
    return ((_ranks$get = ranks.get(a.item.uuid)) !== null && _ranks$get !== void 0 ? _ranks$get : order.length + a.index) - ((_ranks$get2 = ranks.get(b.item.uuid)) !== null && _ranks$get2 !== void 0 ? _ranks$get2 : order.length + b.index);
  }).map(_ref => {
    let {
      item
    } = _ref;
    return item;
  });
};
const moveCard = (ids, source, target) => {
  if (source === target || !ids.includes(source) || !ids.includes(target)) return ids;
  const next = ids.filter(id => id !== source);
  next.splice(ids.indexOf(target), 0, source);
  return next;
};
;// ./resources/scripts/components/dashboard/ReorderableServerGrid.tsx



function ReorderableServerGrid(_ref) {
  let {
    items,
    storageKey
  } = _ref;
  const [order, setOrder] = (0,react.useState)(() => {
    try {
      return readOrder(JSON.parse(localStorage.getItem(storageKey) || '[]'));
    } catch {
      return [];
    }
  });
  const dragging = (0,react.useRef)(null);
  const preview = (0,react.useRef)(null);
  const offset = (0,react.useRef)({
    x: 28,
    y: 28
  });
  const removePreview = () => {
    var _preview$current;
    (_preview$current = preview.current) === null || _preview$current === void 0 ? void 0 : _preview$current.remove();
    preview.current = null;
  };
  (0,react.useEffect)(() => {
    const followPointer = event => {
      if (preview.current) preview.current.style.transform = `translate3d(${event.clientX - offset.current.x}px, ${event.clientY - offset.current.y}px, 0)`;
    };
    document.addEventListener('dragover', followPointer, true);
    document.addEventListener('dragend', removePreview, true);
    document.addEventListener('drop', removePreview, true);
    return () => {
      removePreview();
      document.removeEventListener('dragover', followPointer, true);
      document.removeEventListener('dragend', removePreview, true);
      document.removeEventListener('drop', removePreview, true);
    };
  }, []);
  const [target, setTarget] = (0,react.useState)(null);
  const [announcement, setAnnouncement] = (0,react.useState)('');
  const sorted = sortCards(items, order);
  const reorder = (source, destination) => {
    const ids = moveCard(sorted.map(s => s.uuid), source, destination);
    // Preserve ordering on other pagination pages too.
    const visible = new Set(ids);
    const next = [...ids, ...order.filter(id => !visible.has(id))];
    setOrder(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {/* Session ordering still works when storage is unavailable. */}
    setAnnouncement('Server order updated.');
  };
  return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement("span", {
    className: 'sr-only',
    role: 'status',
    "aria-live": 'polite'
  }, announcement), /*#__PURE__*/react.createElement("div", {
    className: 'bh-server-grid'
  }, sorted.map((server, index) => /*#__PURE__*/react.createElement(dashboard_ServerRow, {
    key: server.uuid,
    server: server,
    className: target === server.uuid ? 'bh-reorder-target' : '',
    reorder: {
      heading: {
        draggable: true,
        title: 'Drag to rearrange server cards',
        onDragStart: event => {
          if (event.target.closest('a,button')) {
            event.preventDefault();
            return;
          }
          dragging.current = server.uuid;
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData('application/x-kyven-server', server.uuid);
          event.dataTransfer.setData('text/plain', server.name);
          removePreview();
          const card = event.currentTarget.parentElement;
          const rect = card.getBoundingClientRect();
          offset.current = {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top
          };
          const clone = card.cloneNode(true);
          clone.classList.remove('bh-reorder-target');
          clone.classList.add('bh-drag-preview');
          clone.setAttribute('aria-hidden', 'true');
          clone.removeAttribute('id');
          clone.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
          Object.assign(clone.style, {
            position: 'fixed',
            left: '0',
            top: '0',
            width: `${rect.width}px`,
            height: `${rect.height}px`,
            margin: '0',
            zIndex: '9999',
            pointerEvents: 'none',
            transform: `translate3d(${rect.left}px, ${rect.top}px, 0)`
          });
          card.closest('.bh-app').appendChild(clone);
          preview.current = clone;
          // Use our full-opacity preview rather than a browser-faded snapshot.
          const empty = document.createElement('canvas');
          empty.width = empty.height = 1;
          event.dataTransfer.setDragImage(empty, 0, 0);
        },
        onDragEnd: () => {
          removePreview();
          dragging.current = null;
          setTarget(null);
        }
      },
      article: {
        onDragOver: event => {
          if (!dragging.current) return;
          event.preventDefault();
          event.dataTransfer.dropEffect = 'move';
          if (dragging.current !== server.uuid) setTarget(server.uuid);
        },
        onDrop: event => {
          if (!dragging.current) return;
          event.preventDefault();
          reorder(dragging.current, server.uuid);
          dragging.current = null;
          setTarget(null);
        }
      },
      previous: index > 0 ? () => reorder(server.uuid, sorted[index - 1].uuid) : undefined,
      next: index < sorted.length - 1 ? () => reorder(server.uuid, sorted[index + 1].uuid) : undefined
    }
  }))));
}
// EXTERNAL MODULE: ./resources/scripts/components/elements/Spinner.tsx
var Spinner = __webpack_require__(2259);
// EXTERNAL MODULE: ./resources/scripts/plugins/useFlash.ts
var useFlash = __webpack_require__(5161);
// EXTERNAL MODULE: ./node_modules/easy-peasy/dist/easy-peasy.js
var easy_peasy = __webpack_require__(5298);
;// ./resources/scripts/plugins/usePersistedState.ts

function usePersistedState(key, defaultValue) {
  const [state, setState] = (0,react.useState)(() => {
    try {
      const item = localStorage.getItem(key);
      return JSON.parse(item || String(defaultValue));
    } catch (e) {
      console.warn('Failed to retrieve persisted value from store.', e);
      return defaultValue;
    }
  });
  (0,react.useEffect)(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);
  return [state, setState];
}
// EXTERNAL MODULE: ./node_modules/swr/esm/index.js + 9 modules
var esm = __webpack_require__(6642);
// EXTERNAL MODULE: ./resources/scripts/components/elements/Pagination.tsx
var Pagination = __webpack_require__(1898);
;// ./resources/scripts/components/dashboard/DashboardContainer.tsx












/* harmony default export */ const DashboardContainer = (() => {
  const {
    search
  } = (0,react_router_dom/* useLocation */.zy)();
  const defaultPage = Number(new URLSearchParams(search).get('page') || '1');
  const [page, setPage] = (0,react.useState)(!isNaN(defaultPage) && defaultPage > 0 ? defaultPage : 1);
  const {
    clearFlashes,
    clearAndAddHttpError
  } = (0,useFlash/* default */.A)();
  const uuid = (0,easy_peasy/* useStoreState */.O$)(state => state.user.data.uuid);
  const rootAdmin = (0,easy_peasy/* useStoreState */.O$)(state => state.user.data.rootAdmin);
  const [showOnlyAdmin, setShowOnlyAdmin] = usePersistedState(`${uuid}:show_all_servers`, false);
  const {
    data: servers,
    error
  } = (0,esm/* default */.Ay)(['/api/client/servers', showOnlyAdmin && rootAdmin, page], () => (0,getServers/* default */.A)({
    page,
    type: showOnlyAdmin && rootAdmin ? 'admin' : undefined
  }));
  (0,react.useEffect)(() => {
    setPage(1);
  }, [showOnlyAdmin]);
  (0,react.useEffect)(() => {
    if (!servers) return;
    if (servers.pagination.currentPage > 1 && !servers.items.length) {
      setPage(1);
    }
  }, [servers === null || servers === void 0 ? void 0 : servers.pagination.currentPage]);
  (0,react.useEffect)(() => {
    window.history.replaceState(null, document.title, `/${page <= 1 ? '' : `?page=${page}`}`);
  }, [page]);
  (0,react.useEffect)(() => {
    if (error) clearAndAddHttpError({
      key: 'dashboard',
      error
    });
    if (!error) clearFlashes('dashboard');
  }, [error]);
  return /*#__PURE__*/react.createElement("div", {
    className: 'bh-dashboard-page w-full select-none'
  }, /*#__PURE__*/react.createElement("div", {
    className: 'flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4'
  }, /*#__PURE__*/react.createElement("div", null, /*#__PURE__*/react.createElement("h1", {
    className: 'text-[19px] font-bold text-[#f4f4f5] tracking-tight leading-tight'
  }, "Dashboard"), /*#__PURE__*/react.createElement("p", {
    className: 'text-[11px] text-[#a1a1aa] mt-0.5'
  }, "Manage your game servers.")), /*#__PURE__*/react.createElement("div", {
    className: 'flex items-center gap-3'
  }, rootAdmin && /*#__PURE__*/react.createElement("div", {
    className: 'flex items-center gap-2'
  }, /*#__PURE__*/react.createElement("span", {
    className: 'text-[10px] font-semibold text-[#a1a1aa] uppercase tracking-wider'
  }, showOnlyAdmin ? "Showing others' servers" : 'Showing your servers'), /*#__PURE__*/react.createElement("button", {
    type: 'button',
    onClick: () => setShowOnlyAdmin(s => !s),
    className: `w-8 h-[18px] rounded-full transition-colors relative cursor-pointer border-0 ${showOnlyAdmin ? 'bg-[#8d7abb]' : 'bg-[#303034]'}`,
    title: 'Toggle Servers View'
  }, /*#__PURE__*/react.createElement("span", {
    className: `w-3.5 h-3.5 rounded-full bg-white absolute top-[2px] transition-all shadow-sm ${showOnlyAdmin ? 'left-[16px]' : 'left-[2px]'}`
  }))), rootAdmin && /*#__PURE__*/react.createElement("a", {
    href: '/admin/servers/new',
    className: 'bh-dashboard-create h-7 px-3 bg-[#8d7abb] hover:bg-[#7f50f2] text-white text-[11px] font-semibold rounded-[6px] flex items-center gap-1.5 transition no-underline shadow-sm cursor-pointer'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faPlus */.QLR,
    className: 'text-[10px]'
  }), /*#__PURE__*/react.createElement("span", null, "Create Server")))), !servers ? /*#__PURE__*/react.createElement("div", {
    className: 'py-16 flex justify-center'
  }, /*#__PURE__*/react.createElement(Spinner/* default */.A, {
    size: 'large'
  })) : /*#__PURE__*/react.createElement(Pagination/* default */.A, {
    data: servers,
    onPageSelect: setPage
  }, _ref => {
    let {
      items
    } = _ref;
    return items.length > 0 ? /*#__PURE__*/react.createElement(ReorderableServerGrid, {
      key: `${uuid}:${showOnlyAdmin}:${page}`,
      items: items,
      storageKey: `${uuid}:server-card-order:${showOnlyAdmin ? 'admin' : 'own'}`
    }) : /*#__PURE__*/react.createElement("div", {
      className: 'text-center py-16 px-4 bg-[#171719] border border-[#303034] rounded-xl text-[#a1a1aa] text-sm w-full'
    }, "No servers found.");
  }));
});
// EXTERNAL MODULE: ./resources/scripts/components/elements/ScreenBlock.tsx
var ScreenBlock = __webpack_require__(5859);
// EXTERNAL MODULE: ./resources/scripts/TransitionRouter.tsx
var TransitionRouter = __webpack_require__(2615);
// EXTERNAL MODULE: ./resources/scripts/routers/routes.ts + 128 modules
var routes = __webpack_require__(177);
// EXTERNAL MODULE: ./resources/scripts/components/elements/SpinnerOverlay.tsx
var SpinnerOverlay = __webpack_require__(4675);
;// ./resources/scripts/components/dashboard/KyvenSidebar.tsx








/* harmony default export */ const KyvenSidebar = (_ref => {
  let {
    onOpenSearch
  } = _ref;
  const rootAdmin = (0,easy_peasy/* useStoreState */.O$)(s => s.user.data.rootAdmin);
  const [loggingOut, setLoggingOut] = (0,react.useState)(false);
  const logout = () => {
    setLoggingOut(true);
    http/* default */.Ay.post('/auth/logout').finally(() => window.location.assign('/'));
  };
  return /*#__PURE__*/react.createElement("aside", {
    className: 'bh-sidebar'
  }, /*#__PURE__*/react.createElement(SpinnerOverlay/* default */.A, {
    visible: loggingOut
  }), /*#__PURE__*/react.createElement(react_router_dom/* NavLink */.k2, {
    to: '/',
    className: 'bh-brand',
    title: 'Kyven'
  }, /*#__PURE__*/react.createElement(PanelTheme/* ThemeBrand */.zE, null)), /*#__PURE__*/react.createElement("nav", {
    className: 'bh-nav',
    "aria-label": 'Workspace navigation'
  }, /*#__PURE__*/react.createElement(react_router_dom/* NavLink */.k2, {
    to: '/',
    exact: true,
    className: 'bh-nav-link',
    activeClassName: 'bh-nav-active',
    title: 'Dashboard'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faLayerGroup */.qIE
  }), /*#__PURE__*/react.createElement("span", null, "Dashboard")), /*#__PURE__*/react.createElement(react_router_dom/* NavLink */.k2, {
    to: '/account',
    className: 'bh-nav-link',
    activeClassName: 'bh-nav-active',
    title: 'Account'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faUser */.X46
  }), /*#__PURE__*/react.createElement("span", null, "Account")), rootAdmin && /*#__PURE__*/react.createElement("a", {
    href: '/admin',
    className: 'bh-nav-link',
    title: 'Administration'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faCogs */.Ubc
  }), /*#__PURE__*/react.createElement("span", null, "Admin")), /*#__PURE__*/react.createElement("button", {
    className: 'bh-nav-link',
    onClick: onOpenSearch,
    title: 'Search servers'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faSearch */.MjD
  }), /*#__PURE__*/react.createElement("span", null, "Search"))), /*#__PURE__*/react.createElement("button", {
    className: 'bh-back-dashboard',
    onClick: logout,
    title: 'Sign out'
  }, /*#__PURE__*/react.createElement(index_es/* FontAwesomeIcon */.g, {
    icon: free_solid_svg_icons_index_es/* faSignOutAlt */.GxD
  }), /*#__PURE__*/react.createElement("span", null, "Sign out")));
});
// EXTERNAL MODULE: ./resources/scripts/components/dashboard/KyvenHeader.tsx + 1 modules
var KyvenHeader = __webpack_require__(682);
// EXTERNAL MODULE: ./resources/scripts/components/dashboard/search/SearchModal.tsx
var SearchModal = __webpack_require__(7219);
;// ./resources/scripts/routers/DashboardRouter.tsx











/* harmony default export */ const DashboardRouter = (() => {
  const location = (0,react_router_dom/* useLocation */.zy)();
  const [searchModalOpen, setSearchModalOpen] = (0,react.useState)(false);
  return /*#__PURE__*/react.createElement("div", {
    className: 'bh-app min-h-screen flex bg-[#0c0c0e] text-[#f4f4f5]'
  }, /*#__PURE__*/react.createElement(KyvenSidebar, {
    onOpenSearch: () => setSearchModalOpen(true)
  }), /*#__PURE__*/react.createElement("div", {
    className: 'bh-workspace flex-1 flex flex-col min-w-0 bg-[#0c0c0e]'
  }, /*#__PURE__*/react.createElement(KyvenHeader/* default */.A, {
    onOpenSearch: () => setSearchModalOpen(true)
  }), location.pathname.startsWith('/account') && /*#__PURE__*/react.createElement("nav", {
    className: 'bh-account-tabs',
    "aria-label": 'Account sections'
  }, /*#__PURE__*/react.createElement("div", null, routes/* default */.A.account.filter(route => !!route.name).map(_ref => {
    let {
      path,
      name,
      exact = false
    } = _ref;
    return /*#__PURE__*/react.createElement(react_router_dom/* NavLink */.k2, {
      key: path,
      to: `/account/${path}`.replace('//', '/'),
      exact: exact
    }, name);
  }))), /*#__PURE__*/react.createElement("main", {
    className: 'bh-main'
  }, /*#__PURE__*/react.createElement(PanelTheme/* ThemeAnnouncement */.j7, null), /*#__PURE__*/react.createElement(TransitionRouter/* default */.A, null, /*#__PURE__*/react.createElement(react.Suspense, {
    fallback: /*#__PURE__*/react.createElement(Spinner/* default */.A, {
      centered: true
    })
  }, /*#__PURE__*/react.createElement(react_router_dom/* Switch */.dO, {
    location: location
  }, /*#__PURE__*/react.createElement(react_router_dom/* Route */.qh, {
    path: '/',
    exact: true
  }, /*#__PURE__*/react.createElement(DashboardContainer, null)), routes/* default */.A.account.map(_ref2 => {
    let {
      path,
      component: Component
    } = _ref2;
    return /*#__PURE__*/react.createElement(react_router_dom/* Route */.qh, {
      key: path,
      path: `/account/${path}`.replace('//', '/'),
      exact: true
    }, /*#__PURE__*/react.createElement(Component, null));
  }), /*#__PURE__*/react.createElement(react_router_dom/* Route */.qh, {
    path: '*'
  }, /*#__PURE__*/react.createElement(ScreenBlock/* NotFound */.Mk, null))))), /*#__PURE__*/react.createElement(PanelTheme/* ThemeFooter */.Rg, null))), searchModalOpen && /*#__PURE__*/react.createElement(SearchModal/* default */.A, {
    appear: true,
    visible: searchModalOpen,
    onDismissed: () => setSearchModalOpen(false)
  }));
});

/***/ }

}]);