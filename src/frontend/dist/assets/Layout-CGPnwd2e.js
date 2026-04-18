import { a as createLucideIcon, m as motion, A as AnimatePresence } from "./proxy-CaE__vzk.js";
import { R as React, j as jsxRuntimeExports, r as reactExports, u as useRouterState, a as useAdminStore, L as Link, b as useNavigate } from "./index-ZBUK4wVs.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]];
const Play = createLucideIcon("play", __iconNode);
var DefaultContext = {
  color: void 0,
  size: void 0,
  className: void 0,
  style: void 0,
  attr: void 0
};
var IconContext = React.createContext && /* @__PURE__ */ React.createContext(DefaultContext);
var _excluded = ["attr", "size", "title"];
function _objectWithoutProperties(e, t) {
  if (null == e) return {};
  var o, r, i = _objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (-1 !== e.indexOf(n)) continue;
    t[n] = r[n];
  }
  return t;
}
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function(n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r2) {
      return Object.getOwnPropertyDescriptor(e, r2).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
      _defineProperty(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function Tree2Element(tree) {
  return tree && tree.map((node, i) => /* @__PURE__ */ React.createElement(node.tag, _objectSpread({
    key: i
  }, node.attr), Tree2Element(node.child)));
}
function GenIcon(data) {
  return (props) => /* @__PURE__ */ React.createElement(IconBase, _extends({
    attr: _objectSpread({}, data.attr)
  }, props), Tree2Element(data.child));
}
function IconBase(props) {
  var elem = (conf) => {
    var {
      attr,
      size,
      title
    } = props, svgProps = _objectWithoutProperties(props, _excluded);
    var computedSize = size || conf.size || "1em";
    var className;
    if (conf.className) className = conf.className;
    if (props.className) className = (className ? className + " " : "") + props.className;
    return /* @__PURE__ */ React.createElement("svg", _extends({
      stroke: "currentColor",
      fill: "currentColor",
      strokeWidth: "0"
    }, conf.attr, attr, svgProps, {
      className,
      style: _objectSpread(_objectSpread({
        color: props.color || conf.color
      }, conf.style), props.style),
      height: computedSize,
      width: computedSize,
      xmlns: "http://www.w3.org/2000/svg"
    }), title && /* @__PURE__ */ React.createElement("title", null, title), props.children);
  };
  return IconContext !== void 0 ? /* @__PURE__ */ React.createElement(IconContext.Consumer, null, (conf) => elem(conf)) : elem(DefaultContext);
}
function FaWhatsapp(props) {
  return GenIcon({ "attr": { "viewBox": "0 0 448 512" }, "child": [{ "tag": "path", "attr": { "d": "M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" }, "child": [] }] })(props);
}
function FaInstagram(props) {
  return GenIcon({ "attr": { "viewBox": "0 0 448 512" }, "child": [{ "tag": "path", "attr": { "d": "M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" }, "child": [] }] })(props);
}
function MdEmail(props) {
  return GenIcon({ "attr": { "viewBox": "0 0 24 24" }, "child": [{ "tag": "path", "attr": { "fill": "none", "d": "M0 0h24v24H0z" }, "child": [] }, { "tag": "path", "attr": { "d": "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" }, "child": [] }] })(props);
}
function SiWhatsapp(props) {
  return GenIcon({ "attr": { "role": "img", "viewBox": "0 0 24 24" }, "child": [{ "tag": "path", "attr": { "d": "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" }, "child": [] }] })(props);
}
function SiInstagram(props) {
  return GenIcon({ "attr": { "role": "img", "viewBox": "0 0 24 24" }, "child": [{ "tag": "path", "attr": { "d": "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" }, "child": [] }] })(props);
}
const contactMethods = [
  {
    id: "whatsapp",
    icon: SiWhatsapp,
    label: "WhatsApp",
    sublabel: "+91 8303403819",
    href: "https://wa.me/918303403819",
    ocid: "contact-whatsapp",
    gradientFrom: "oklch(0.55 0.15 145 / 0.12)",
    borderHoverColor: "oklch(0.55 0.15 145 / 0.5)",
    iconColorStyle: "oklch(0.72 0.17 145)"
  },
  {
    id: "instagram",
    icon: SiInstagram,
    label: "Instagram",
    sublabel: "@official.aurexstudio",
    href: "https://instagram.com/official.aurexstudio",
    ocid: "contact-instagram",
    gradientFrom: "oklch(0.55 0.22 320 / 0.12)",
    borderHoverColor: "oklch(0.55 0.22 320 / 0.5)",
    iconColorStyle: "oklch(0.72 0.22 320)"
  },
  {
    id: "email",
    icon: Mail,
    label: "Email",
    sublabel: "official.aurexstudio@gmail.com",
    href: "mailto:official.aurexstudio@gmail.com",
    ocid: "contact-email",
    gradientFrom: "oklch(0.68 0.15 52 / 0.12)",
    borderHoverColor: "oklch(0.68 0.15 52 / 0.5)",
    iconColorStyle: "oklch(0.68 0.15 52)"
  }
];
function ContactSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "contact",
      className: "section-pad bg-card border-t border-border/30 relative overflow-hidden grain-overlay",
      "aria-label": "Contact Aurex Studio",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "pointer-events-none absolute inset-0 opacity-20",
            style: {
              background: "radial-gradient(ellipse 60% 50% at 50% 100%, oklch(0.72 0.16 54 / 0.12), transparent)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-6 relative z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.p,
            {
              initial: { opacity: 0, y: 12 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              className: "text-label text-accent mb-4 text-center",
              children: "Get In Touch"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.h2,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.6, delay: 0.08 },
              className: "text-display text-center mb-4",
              children: [
                "Connect ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-accent", children: "With Us" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.p,
            {
              initial: { opacity: 0, y: 12 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.55, delay: 0.15 },
              className: "text-subheader text-center max-w-xl mx-auto mb-14",
              children: "Ready to elevate your visual story? Reach out through any channel — we respond within hours."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-5 mb-14", children: contactMethods.map(
            ({
              id,
              icon: Icon,
              label,
              sublabel,
              href,
              ocid,
              gradientFrom,
              borderHoverColor,
              iconColorStyle
            }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.a,
              {
                href,
                target: "_blank",
                rel: "noopener noreferrer",
                "data-ocid": ocid,
                initial: { opacity: 0, y: 24 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { duration: 0.5, delay: 0.1 + i * 0.1 },
                whileHover: { y: -4 },
                className: "group relative flex flex-col items-center gap-4 p-7 rounded-xl bg-background border border-border/50 transition-smooth gold-shimmer overflow-hidden focus-gold",
                style: {
                  "--hover-border": borderHoverColor
                },
                "aria-label": [label, sublabel].join(": "),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth rounded-xl",
                      style: {
                        background: `linear-gradient(to bottom, ${gradientFrom}, transparent)`
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 w-14 h-14 rounded-full border border-border/60 group-hover:border-border/80 bg-muted/60 flex items-center justify-center transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Icon,
                    {
                      className: "w-6 h-6 transition-smooth",
                      style: { color: iconColorStyle }
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-foreground/90 text-sm mb-1 group-hover:text-foreground transition-colors-smooth", children: label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground text-xs leading-relaxed break-all", children: sublabel })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "relative z-10 w-3.5 h-3.5 text-muted-foreground/40 group-hover:text-muted-foreground transition-colors-smooth mt-auto" })
                ]
              },
              id
            )
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.6, delay: 0.35 },
              className: "surface-elevated rounded-xl p-7 md:p-10 flex flex-col md:flex-row gap-8 md:gap-12 items-start",
              "data-ocid": "contact-studio-info",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-label text-accent mb-3", children: "Our Studio" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display italic text-2xl text-foreground mb-2", children: "Aurex Studio" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground text-sm leading-relaxed", children: "Cinematic video editing for influencers, brands, and modern creators. Elite post-production crafted with precision." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 flex items-start gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-accent mt-0.5 shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-label mb-2", children: "Location" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("address", { className: "not-italic font-body text-sm text-foreground/80 leading-relaxed", children: [
                      "Near Khadim Rasool, Loha Mandi",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                      "Brahmnipura, Bahraich",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                      "Uttar Pradesh 271801"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground/50 mt-2", children: "Plus Code: HHFV+C5 Bahraich, UP" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 flex items-start gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-accent mt-0.5 shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-label mb-2", children: "Business Hours" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-foreground/80", children: "Monday – Sunday" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-accent font-medium mt-1", children: "Open until 8:30 PM" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2", children: "WhatsApp for fastest response" })
                  ] })
                ] })
              ]
            }
          )
        ] })
      ]
    }
  );
}
const navLinks = [
  { label: "Work", id: "featured-work" },
  { label: "Services", id: "services" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" }
];
function AurexWordmark({ condensed = false }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex flex-col leading-none select-none", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: "font-display font-bold not-italic tracking-[0.18em] text-foreground uppercase",
        style: {
          fontSize: condensed ? "1.15rem" : "1.35rem",
          letterSpacing: "0.22em",
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 700
        },
        children: [
          "AUREX",
          !condensed && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "inline-block ml-2 align-middle",
              style: {
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 300,
                fontSize: "0.65rem",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "oklch(0.72 0.16 54)",
                verticalAlign: "middle",
                paddingBottom: "2px"
              },
              children: "STUDIO"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "block mt-[3px]",
        style: {
          height: "1px",
          background: "linear-gradient(90deg, oklch(0.72 0.16 54 / 0.9) 0%, oklch(0.72 0.16 54 / 0.2) 80%, transparent 100%)",
          width: condensed ? "100%" : "80%"
        }
      }
    )
  ] });
}
function NavLink({
  to,
  id,
  label,
  isActive,
  onClick,
  index
}) {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  function handleAnchorClick() {
    var _a;
    if (id) {
      if (currentPath !== "/") {
        navigate({ to: "/" }).then(() => {
          setTimeout(
            () => {
              var _a2;
              return (_a2 = document.getElementById(id)) == null ? void 0 : _a2.scrollIntoView({ behavior: "smooth" });
            },
            400
          );
        });
      } else {
        (_a = document.getElementById(id)) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
      }
    }
    onClick == null ? void 0 : onClick();
  }
  const baseClass = "relative text-sm font-body font-medium tracking-wide transition-colors-smooth focus-gold rounded-sm px-1 py-0.5 group outline-none";
  const colorClass = isActive ? "text-accent" : "text-foreground/65 hover:text-foreground";
  const inner = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    label,
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "absolute bottom-0 left-0 h-[1px] w-0 group-hover:w-full transition-all duration-300 ease-out",
        style: { background: "oklch(0.72 0.16 54)" },
        "aria-hidden": "true"
      }
    ),
    isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "absolute bottom-0 left-0 h-[1px] w-full",
        style: { background: "oklch(0.72 0.16 54)" },
        "aria-hidden": "true"
      }
    )
  ] });
  if (id) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.button,
      {
        type: "button",
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.05 + index * 0.07, duration: 0.4 },
        className: `${baseClass} ${colorClass}`,
        onClick: handleAnchorClick,
        "data-ocid": `nav-${label.toLowerCase()}`,
        children: inner
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: -8 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: 0.05 + index * 0.07, duration: 0.4 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to,
          className: `${baseClass} ${colorClass}`,
          "data-ocid": `nav-${label.toLowerCase()}`,
          children: inner
        }
      )
    }
  );
}
function Layout({ children, fullWidth = false }) {
  const [menuOpen, setMenuOpen] = reactExports.useState(false);
  const [scrolled, setScrolled] = reactExports.useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const isAdmin = useAdminStore((s) => s.isAdmin);
  const clearToken = useAdminStore((s) => s.clearToken);
  const drawerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  reactExports.useEffect(() => {
    setMenuOpen(false);
  }, []);
  reactExports.useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [menuOpen]);
  const isAdminArea = currentPath.startsWith("/admin");
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.header,
      {
        initial: { opacity: 0, y: -16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
        className: `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-2.5" : "py-4"}`,
        style: {
          background: scrolled ? "oklch(0.07 0 0 / 0.88)" : "oklch(0.07 0 0 / 0.6)",
          backdropFilter: "blur(18px) saturate(1.5)",
          WebkitBackdropFilter: "blur(18px) saturate(1.5)",
          borderBottom: "1px solid oklch(0.72 0.16 54 / 0.18)",
          boxShadow: scrolled ? "0 4px 32px oklch(0 0 0 / 0.35)" : "none"
        },
        "data-ocid": "nav",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `${fullWidth ? "px-6" : "max-w-7xl mx-auto px-6"} flex items-center justify-between`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/",
                  className: "group focus-gold rounded-sm outline-none",
                  "data-ocid": "nav-logo",
                  "aria-label": "Aurex Studio — home",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      whileHover: { scale: 1.025 },
                      transition: { duration: 0.25, ease: "easeOut" },
                      className: "group-hover:[--logo-glow:1]",
                      style: {
                        "--logo-glow": "0",
                        textShadow: "0 0 0px oklch(0.72 0.16 54 / 0)",
                        transition: "text-shadow 0.3s ease"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AurexWordmark, {}) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AurexWordmark, { condensed: true }) })
                      ]
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "nav",
                {
                  className: "hidden md:flex items-center gap-7",
                  "aria-label": "Main navigation",
                  children: [
                    navLinks.map(({ id, label }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      NavLink,
                      {
                        id,
                        label,
                        isActive: false,
                        index: i
                      },
                      label
                    )),
                    isAdmin ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.div,
                        {
                          initial: { opacity: 0, y: -8 },
                          animate: { opacity: 1, y: 0 },
                          transition: { delay: 0.35, duration: 0.4 },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Link,
                            {
                              to: "/admin/dashboard",
                              className: `relative text-sm font-body font-medium tracking-wide transition-colors-smooth focus-gold rounded-sm px-1 py-0.5 group outline-none ${currentPath.startsWith("/admin/dashboard") ? "text-accent" : "text-foreground/65 hover:text-foreground"}`,
                              "data-ocid": "nav-admin",
                              children: [
                                "Admin",
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "span",
                                  {
                                    className: "absolute bottom-0 left-0 h-[1px] w-0 group-hover:w-full transition-all duration-300 ease-out",
                                    style: { background: "oklch(0.72 0.16 54)" }
                                  }
                                )
                              ]
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.button,
                        {
                          initial: { opacity: 0, y: -8 },
                          animate: { opacity: 1, y: 0 },
                          transition: { delay: 0.4, duration: 0.4 },
                          type: "button",
                          onClick: clearToken,
                          className: "text-sm font-body text-muted-foreground hover:text-destructive transition-colors-smooth focus-gold rounded-sm px-1 py-0.5",
                          "data-ocid": "nav-logout",
                          children: "Logout"
                        }
                      )
                    ] }) : !isAdminArea && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.div,
                      {
                        initial: { opacity: 0, y: -8 },
                        animate: { opacity: 1, y: 0 },
                        transition: { delay: 0.38, duration: 0.4 },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Link,
                          {
                            to: "/admin/login",
                            className: "text-xs text-muted-foreground/40 hover:text-muted-foreground/70 transition-colors-smooth focus-gold rounded-sm px-1 py-0.5",
                            "data-ocid": "nav-admin-login",
                            children: "Admin"
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.button,
                      {
                        initial: { opacity: 0, y: -8 },
                        animate: { opacity: 1, y: 0 },
                        transition: { delay: 0.45, duration: 0.4 },
                        whileHover: { scale: 1.04 },
                        whileTap: { scale: 0.98 },
                        type: "button",
                        onClick: () => {
                          var _a;
                          return (_a = document.getElementById("contact")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
                        },
                        className: "relative px-5 py-2 text-sm font-body font-semibold tracking-wide rounded-sm focus-gold overflow-hidden gold-shimmer",
                        style: {
                          background: "linear-gradient(135deg, oklch(0.72 0.16 54) 0%, oklch(0.65 0.18 48) 100%)",
                          color: "oklch(0.07 0 0)",
                          boxShadow: "0 2px 16px oklch(0.72 0.16 54 / 0.25), 0 0 0 1px oklch(0.72 0.16 54 / 0.5)",
                          transition: "box-shadow 0.3s ease, transform 0.2s ease"
                        },
                        onMouseEnter: (e) => {
                          e.currentTarget.style.boxShadow = "0 4px 28px oklch(0.72 0.16 54 / 0.45), 0 0 0 1px oklch(0.72 0.16 54 / 0.8)";
                        },
                        onMouseLeave: (e) => {
                          e.currentTarget.style.boxShadow = "0 2px 16px oklch(0.72 0.16 54 / 0.25), 0 0 0 1px oklch(0.72 0.16 54 / 0.5)";
                        },
                        "data-ocid": "nav-cta",
                        children: "Get In Touch"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.button,
                {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { delay: 0.3 },
                  type: "button",
                  onClick: () => setMenuOpen((o) => !o),
                  className: "md:hidden w-10 h-10 flex items-center justify-center focus-gold rounded-sm outline-none",
                  "aria-label": menuOpen ? "Close menu" : "Open menu",
                  "aria-expanded": menuOpen,
                  "data-ocid": "nav-mobile-toggle",
                  style: { color: "oklch(0.72 0.16 54)" },
                  children: menuOpen ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "svg",
                    {
                      width: "20",
                      height: "20",
                      viewBox: "0 0 20 20",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "1.8",
                      strokeLinecap: "round",
                      "aria-hidden": "true",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "3", y1: "3", x2: "17", y2: "17" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "17", y1: "3", x2: "3", y2: "17" })
                      ]
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "svg",
                    {
                      width: "22",
                      height: "16",
                      viewBox: "0 0 22 16",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "1.8",
                      strokeLinecap: "round",
                      "aria-hidden": "true",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "0", y1: "1", x2: "22", y2: "1" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "4", y1: "8", x2: "22", y2: "8" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "8", y1: "15", x2: "22", y2: "15" })
                      ]
                    }
                  )
                }
              )
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: menuOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          transition: { duration: 0.3 },
          className: "fixed inset-0 z-40 md:hidden",
          style: { background: "oklch(0 0 0 / 0.6)" },
          onClick: () => setMenuOpen(false),
          "aria-hidden": "true"
        },
        "drawer-backdrop"
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          ref: drawerRef,
          initial: { x: "100%" },
          animate: { x: 0 },
          exit: { x: "100%" },
          transition: { duration: 0.38, ease: [0.4, 0, 0.2, 1] },
          className: "fixed top-0 right-0 bottom-0 z-50 md:hidden w-72 flex flex-col",
          style: {
            background: "oklch(0.09 0 0 / 0.97)",
            backdropFilter: "blur(24px)",
            borderLeft: "1px solid oklch(0.72 0.16 54 / 0.2)"
          },
          "data-ocid": "nav-mobile-menu",
          "aria-label": "Navigation menu",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between px-6 py-5",
                style: {
                  borderBottom: "1px solid oklch(0.72 0.16 54 / 0.15)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AurexWordmark, {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setMenuOpen(false),
                      className: "w-8 h-8 flex items-center justify-center focus-gold rounded-sm outline-none",
                      "aria-label": "Close menu",
                      style: { color: "oklch(0.72 0.16 54)" },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "svg",
                        {
                          width: "16",
                          height: "16",
                          viewBox: "0 0 16 16",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "2",
                          strokeLinecap: "round",
                          "aria-hidden": "true",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "1", y1: "1", x2: "15", y2: "15" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "15", y1: "1", x2: "1", y2: "15" })
                          ]
                        }
                      )
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex-1 flex flex-col gap-1 px-5 pt-6", children: [
              navLinks.map(({ id, label }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, x: 20 },
                  animate: { opacity: 1, x: 0 },
                  transition: {
                    delay: 0.06 + i * 0.08,
                    duration: 0.35
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "w-full text-left px-3 py-3 text-base font-body font-medium text-foreground/75 hover:text-accent transition-colors-smooth rounded-sm focus-gold outline-none tracking-wide",
                      onClick: () => {
                        setMenuOpen(false);
                        if (currentPath !== "/") {
                          window.location.href = `/#${id}`;
                        } else {
                          setTimeout(
                            () => {
                              var _a;
                              return (_a = document.getElementById(id)) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
                            },
                            300
                          );
                        }
                      },
                      "data-ocid": `nav-mobile-${label.toLowerCase()}`,
                      children: label
                    }
                  )
                },
                label
              )),
              isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { opacity: 0, x: 20 },
                    animate: { opacity: 1, x: 0 },
                    transition: { delay: 0.38, duration: 0.35 },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Link,
                      {
                        to: "/admin/dashboard",
                        className: "block px-3 py-3 text-base font-body font-medium text-foreground/75 hover:text-accent transition-colors-smooth rounded-sm focus-gold outline-none",
                        onClick: () => setMenuOpen(false),
                        "data-ocid": "nav-mobile-admin",
                        children: "Admin Dashboard"
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { opacity: 0, x: 20 },
                    animate: { opacity: 1, x: 0 },
                    transition: { delay: 0.44, duration: 0.35 },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          clearToken();
                          setMenuOpen(false);
                        },
                        className: "w-full text-left px-3 py-3 text-base font-body text-muted-foreground hover:text-destructive transition-colors-smooth rounded-sm focus-gold outline-none",
                        "data-ocid": "nav-mobile-logout",
                        children: "Logout"
                      }
                    )
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.4, duration: 0.4 },
                className: "px-5 pb-8",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      setMenuOpen(false);
                      setTimeout(
                        () => {
                          var _a;
                          return (_a = document.getElementById("contact")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
                        },
                        300
                      );
                    },
                    className: "w-full py-3 text-sm font-body font-semibold tracking-widest uppercase rounded-sm focus-gold",
                    style: {
                      background: "linear-gradient(135deg, oklch(0.72 0.16 54) 0%, oklch(0.65 0.18 48) 100%)",
                      color: "oklch(0.07 0 0)",
                      boxShadow: "0 4px 20px oklch(0.72 0.16 54 / 0.3)"
                    },
                    "data-ocid": "nav-mobile-cta",
                    children: "Get In Touch"
                  }
                )
              }
            )
          ]
        },
        "drawer-panel"
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1", children }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ContactSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "footer",
      {
        className: "relative",
        style: {
          background: "oklch(0.06 0 0)",
          borderTop: "1px solid oklch(0.72 0.16 54 / 0.35)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "aria-hidden": "true",
              style: {
                height: "1px",
                background: "linear-gradient(90deg, transparent 0%, oklch(0.72 0.16 54 / 0.6) 30%, oklch(0.72 0.16 54 / 0.9) 50%, oklch(0.72 0.16 54 / 0.6) 70%, transparent 100%)",
                marginTop: "-1px"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 py-14", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AurexWordmark, {}) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground leading-relaxed max-w-[220px]", children: "Precision. Creativity. Impact. — Engineering visual experiences that demand attention." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "text-xs font-body mt-1",
                    style: { color: "oklch(0.52 0 0)" },
                    children: [
                      "Near Khadim Rasool, Loha Mandi",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                      "Brahmnipura, Bahraich, UP 271801"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h4",
                  {
                    className: "text-label text-xs mb-1",
                    style: { color: "oklch(0.72 0.16 54 / 0.8)" },
                    children: "Connect"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "https://wa.me/918303403819",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "flex items-center gap-2.5 text-sm font-body text-muted-foreground hover:text-accent transition-colors-smooth group",
                    "data-ocid": "footer-whatsapp",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        FaWhatsapp,
                        {
                          className: "w-4 h-4 flex-shrink-0 group-hover:text-accent transition-colors-smooth",
                          style: { color: "oklch(0.72 0.16 54 / 0.6)" }
                        }
                      ),
                      "+91 8303403819"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "https://instagram.com/official.aurexstudio",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "flex items-center gap-2.5 text-sm font-body text-muted-foreground hover:text-accent transition-colors-smooth group",
                    "data-ocid": "footer-instagram",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        FaInstagram,
                        {
                          className: "w-4 h-4 flex-shrink-0 group-hover:text-accent transition-colors-smooth",
                          style: { color: "oklch(0.72 0.16 54 / 0.6)" }
                        }
                      ),
                      "@official.aurexstudio"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "mailto:official.aurexstudio@gmail.com",
                    className: "flex items-center gap-2.5 text-sm font-body text-muted-foreground hover:text-accent transition-colors-smooth group",
                    "data-ocid": "footer-email",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        MdEmail,
                        {
                          className: "w-4 h-4 flex-shrink-0 group-hover:text-accent transition-colors-smooth",
                          style: { color: "oklch(0.72 0.16 54 / 0.6)" }
                        }
                      ),
                      "official.aurexstudio@gmail.com"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h4",
                  {
                    className: "text-label text-xs mb-1",
                    style: { color: "oklch(0.72 0.16 54 / 0.8)" },
                    children: "Studio Hours"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-body text-muted-foreground", children: [
                  "Monday – Saturday",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-semibold",
                      style: { color: "oklch(0.72 0.16 54 / 0.9)" },
                      children: "Open until 8:30 PM"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs font-body mt-1 leading-relaxed",
                    style: { color: "oklch(0.44 0 0)" },
                    children: "Premium edits are crafted with care — allow 24–48 hrs for revisions."
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3",
                style: { borderTop: "1px solid oklch(0.72 0.16 54 / 0.1)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      className: "text-xs font-body",
                      style: { color: "oklch(0.4 0 0)" },
                      children: [
                        "© ",
                        year,
                        " Aurex Studio. All rights reserved."
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      className: "text-xs font-body",
                      style: { color: "oklch(0.36 0 0)" },
                      children: [
                        "Built with love using",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "a",
                          {
                            href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "hover:text-accent transition-colors-smooth underline-offset-2 hover:underline",
                            children: "caffeine.ai"
                          }
                        )
                      ]
                    }
                  )
                ]
              }
            )
          ] })
        ]
      }
    )
  ] });
}
export {
  Layout as L,
  Play as P
};
