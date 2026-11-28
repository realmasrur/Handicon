import { createElement, forwardRef } from "react";

const defaults = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function createIcon(name, displayName, nodes) {
  const Icon = forwardRef(function Icon(
    { size = 24, color = "currentColor", strokeWidth = 1.75, className, children, ...rest },
    ref
  ) {
    return createElement(
      "svg",
      {
        ref,
        ...defaults,
        width: size,
        height: size,
        stroke: color,
        strokeWidth,
        className: ["handicon", "handicon-" + name, className].filter(Boolean).join(" "),
        "aria-hidden": rest["aria-label"] || rest["aria-labelledby"] || rest.role ? undefined : true,
        ...rest,
      },
      ...nodes.map(([tag, props], i) => createElement(tag, { key: i, ...props })),
      children
    );
  });
  Icon.displayName = displayName;
  return Icon;
}

const Message = /*#__PURE__*/ createIcon("message", "Message", [["path",{"d":"M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-4 3.5V17H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"}],["circle",{"cx":"8","cy":"10.5","r":"1","fill":"currentColor","stroke":"none"}],["circle",{"cx":"12","cy":"10.5","r":"1","fill":"currentColor","stroke":"none"}],["circle",{"cx":"16","cy":"10.5","r":"1","fill":"currentColor","stroke":"none"}]]);
const Code = /*#__PURE__*/ createIcon("code", "Code", [["path",{"d":"m8 8-4 4 4 4"}],["path",{"d":"m16 8 4 4-4 4"}],["path",{"d":"m13.5 5-3 14"}]]);
const Analytics = /*#__PURE__*/ createIcon("analytics", "Analytics", [["path",{"d":"M3 20.5h18"}],["rect",{"x":"5","y":"15","width":"3.5","height":"5.5","rx":"1"}],["rect",{"x":"10.25","y":"10","width":"3.5","height":"10.5","rx":"1"}],["rect",{"x":"15.5","y":"4","width":"3.5","height":"16.5","rx":"1"}]]);
const Wallet = /*#__PURE__*/ createIcon("wallet", "Wallet", [["rect",{"x":"3","y":"6.5","width":"18","height":"13.5","rx":"2.5"}],["path",{"d":"m6 6.5 9-2.7a1.3 1.3 0 0 1 1.6.9l.4 1.8"}],["path",{"d":"M21 11h-3.2a2.25 2.25 0 0 0 0 4.5H21"}]]);
const Image = /*#__PURE__*/ createIcon("image", "Image", [["rect",{"x":"3","y":"4","width":"18","height":"16","rx":"2.5"}],["circle",{"cx":"15.5","cy":"9.5","r":"1.6"}],["path",{"d":"m3.5 17 5-5 4 4 2.5-2.5 5.5 5.5"}]]);
const Video = /*#__PURE__*/ createIcon("video", "Video", [["rect",{"x":"3","y":"5","width":"18","height":"14","rx":"4"}],["path",{"d":"M10.5 9.5v5l4-2.5z"}]]);
const Zap = /*#__PURE__*/ createIcon("zap", "Zap", [["path",{"d":"M13 2.5 5 13.5h6l-1 8 8-11h-6z"}]]);
const Settings = /*#__PURE__*/ createIcon("settings", "Settings", [["path",{"d":"M9.87 5.02L10.39 2.84L13.61 2.84L14.13 5.02L15.43 5.55L17.33 4.38L19.62 6.67L18.45 8.57L18.98 9.87L21.16 10.39L21.16 13.61L18.98 14.13L18.45 15.43L19.62 17.33L17.33 19.62L15.43 18.45L14.13 18.98L13.61 21.16L10.39 21.16L9.87 18.98L8.57 18.45L6.67 19.62L4.38 17.33L5.55 15.43L5.02 14.13L2.84 13.61L2.84 10.39L5.02 9.87L5.55 8.57L4.38 6.67L6.67 4.38L8.57 5.55z"}],["circle",{"cx":"12","cy":"12","r":"3"}]]);
const Search = /*#__PURE__*/ createIcon("search", "Search", [["circle",{"cx":"10.5","cy":"10.5","r":"6.5"}],["path",{"d":"m20 20-4.9-4.9"}]]);
const Bell = /*#__PURE__*/ createIcon("bell", "Bell", [["path",{"d":"M6 17v-6a6 6 0 0 1 12 0v6l1.5 1.5h-15z"}],["path",{"d":"M10 21a2 2 0 0 0 4 0"}]]);
const Calendar = /*#__PURE__*/ createIcon("calendar", "Calendar", [["rect",{"x":"3.5","y":"5","width":"17","height":"15.5","rx":"2.5"}],["path",{"d":"M8 3v4M16 3v4M3.5 10h17"}],["circle",{"cx":"8","cy":"14","r":"0.9","fill":"currentColor","stroke":"none"}],["circle",{"cx":"12","cy":"14","r":"0.9","fill":"currentColor","stroke":"none"}],["circle",{"cx":"16","cy":"14","r":"0.9","fill":"currentColor","stroke":"none"}],["circle",{"cx":"8","cy":"17.4","r":"0.9","fill":"currentColor","stroke":"none"}],["circle",{"cx":"12","cy":"17.4","r":"0.9","fill":"currentColor","stroke":"none"}],["circle",{"cx":"16","cy":"17.4","r":"0.9","fill":"currentColor","stroke":"none"}]]);
const Mail = /*#__PURE__*/ createIcon("mail", "Mail", [["rect",{"x":"3","y":"5","width":"18","height":"14","rx":"2.5"}],["path",{"d":"m3.5 7 8.5 6.5L20.5 7"}]]);
const Folder = /*#__PURE__*/ createIcon("folder", "Folder", [["path",{"d":"M3 7.5a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]]);
const FileText = /*#__PURE__*/ createIcon("file-text", "FileText", [["path",{"d":"M14 3H7.5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7.5z"}],["path",{"d":"M14 3v3.5a1 1 0 0 0 1 1h3.5"}],["path",{"d":"M9 12.5h6M9 16h6"}]]);
const CloudUpload = /*#__PURE__*/ createIcon("cloud-upload", "CloudUpload", [["path",{"d":"M7.5 18.5a4 4 0 0 1-.5-7.97 5.5 5.5 0 0 1 10.6-1.1A4.5 4.5 0 0 1 17 18.5z"}],["path",{"d":"M12 16v-5.5m0 0-2.2 2.2M12 10.5l2.2 2.2"}]]);
const CloudDownload = /*#__PURE__*/ createIcon("cloud-download", "CloudDownload", [["path",{"d":"M7.5 18.5a4 4 0 0 1-.5-7.97 5.5 5.5 0 0 1 10.6-1.1A4.5 4.5 0 0 1 17 18.5z"}],["path",{"d":"M12 10.5V16m0 0-2.2-2.2M12 16l2.2-2.2"}]]);
const Link = /*#__PURE__*/ createIcon("link", "Link", [["path",{"d":"M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"}],["path",{"d":"M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"}]]);
const User = /*#__PURE__*/ createIcon("user", "User", [["circle",{"cx":"12","cy":"8","r":"4"}],["path",{"d":"M4.5 20.5c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5z"}]]);
const Users = /*#__PURE__*/ createIcon("users", "Users", [["circle",{"cx":"8.5","cy":"8","r":"3"}],["path",{"d":"M2.5 19.5c0-3.3 2.6-5.5 6-5.5s6 2.2 6 5.5z"}],["circle",{"cx":"16.5","cy":"8","r":"3"}],["path",{"d":"M15.8 14.2c3 .2 5.7 2 5.7 5.3"}]]);
const Lock = /*#__PURE__*/ createIcon("lock", "Lock", [["rect",{"x":"5","y":"10.5","width":"14","height":"10","rx":"2.5"}],["path",{"d":"M8 10.5V8a4 4 0 0 1 8 0v2.5"}],["circle",{"cx":"12","cy":"14.8","r":"1.2","fill":"currentColor","stroke":"none"}],["path",{"d":"M12 15.5v2"}]]);
const ShieldCheck = /*#__PURE__*/ createIcon("shield-check", "ShieldCheck", [["path",{"d":"M12 3 4.5 5.8v5.7c0 4.6 3.1 8 7.5 9.5 4.4-1.5 7.5-4.9 7.5-9.5V5.8z"}],["path",{"d":"m8.8 12 2.2 2.2 4.2-4.4"}]]);
const Trash = /*#__PURE__*/ createIcon("trash", "Trash", [["path",{"d":"M4 6.5h16"}],["path",{"d":"M9.5 6.5v-2a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2"}],["path",{"d":"m6 6.5 1 12.5a2 2 0 0 0 2 1.8h6a2 2 0 0 0 2-1.8l1-12.5"}],["path",{"d":"M10 10.5v6M14 10.5v6"}]]);
const Star = /*#__PURE__*/ createIcon("star", "Star", [["path",{"d":"M12 3.7L14.47 9.5L20.75 10.06L15.99 14.2L17.41 20.34L12 17.1L6.59 20.34L8.01 14.2L3.25 10.06L9.53 9.5z"}]]);
const Heart = /*#__PURE__*/ createIcon("heart", "Heart", [["path",{"d":"M12 20.5C7 17 3.5 13.8 3.5 9.8A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 8.5 1.8c0 4-3.5 7.2-8.5 10.7z"}]]);
const MapPin = /*#__PURE__*/ createIcon("map-pin", "MapPin", [["path",{"d":"M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0c0 5.3-6.5 11-6.5 11z"}],["circle",{"cx":"12","cy":"10","r":"2.5"}]]);
const Home = /*#__PURE__*/ createIcon("home", "Home", [["path",{"d":"m3.5 11 8.5-7.5 8.5 7.5"}],["path",{"d":"M5.5 9.5V20h13V9.5"}],["path",{"d":"M10 20v-5h4v5"}]]);
const Grid = /*#__PURE__*/ createIcon("grid", "Grid", [["rect",{"x":"4","y":"4","width":"7","height":"7","rx":"1.5"}],["rect",{"x":"13","y":"4","width":"7","height":"7","rx":"1.5"}],["rect",{"x":"4","y":"13","width":"7","height":"7","rx":"1.5"}],["rect",{"x":"13","y":"13","width":"7","height":"7","rx":"1.5"}]]);
const ToggleOn = /*#__PURE__*/ createIcon("toggle-on", "ToggleOn", [["rect",{"x":"2","y":"7","width":"20","height":"10","rx":"5"}],["circle",{"cx":"16.5","cy":"12","r":"2.6","fill":"currentColor"}]]);
const ToggleOff = /*#__PURE__*/ createIcon("toggle-off", "ToggleOff", [["rect",{"x":"2","y":"7","width":"20","height":"10","rx":"5"}],["circle",{"cx":"7.5","cy":"12","r":"2.6"}]]);
const Refresh = /*#__PURE__*/ createIcon("refresh", "Refresh", [["path",{"d":"M20 11a8 8 0 0 0-14.4-4.3L4 8.5"}],["path",{"d":"M4 4v4.5h4.5"}],["path",{"d":"M4 13a8 8 0 0 0 14.4 4.3l1.6-1.8"}],["path",{"d":"M20 20v-4.5h-4.5"}]]);
const Share = /*#__PURE__*/ createIcon("share", "Share", [["circle",{"cx":"6","cy":"12","r":"2.5"}],["circle",{"cx":"17.5","cy":"6","r":"2.5"}],["circle",{"cx":"17.5","cy":"18","r":"2.5"}],["path",{"d":"m8.2 10.8 7.1-3.6M8.2 13.2l7.1 3.6"}]]);
const Download = /*#__PURE__*/ createIcon("download", "Download", [["path",{"d":"M12 4v11m0 0-4-4m4 4 4-4"}],["path",{"d":"M4.5 16v3.5h15V16"}]]);
const PlusCircle = /*#__PURE__*/ createIcon("plus-circle", "PlusCircle", [["circle",{"cx":"12","cy":"12","r":"9"}],["path",{"d":"M12 8v8M8 12h8"}]]);
const MinusCircle = /*#__PURE__*/ createIcon("minus-circle", "MinusCircle", [["circle",{"cx":"12","cy":"12","r":"9"}],["path",{"d":"M8 12h8"}]]);
const CheckCircle = /*#__PURE__*/ createIcon("check-circle", "CheckCircle", [["circle",{"cx":"12","cy":"12","r":"9"}],["path",{"d":"m8.2 12.3 2.6 2.6 5-5.3"}]]);
const XCircle = /*#__PURE__*/ createIcon("x-circle", "XCircle", [["circle",{"cx":"12","cy":"12","r":"9"}],["path",{"d":"m9 9 6 6m0-6-6 6"}]]);
const ArrowLeftCircle = /*#__PURE__*/ createIcon("arrow-left-circle", "ArrowLeftCircle", [["circle",{"cx":"12","cy":"12","r":"9"}],["path",{"d":"M16 12H8m0 0 3.5-3.5M8 12l3.5 3.5"}]]);
const ArrowRightCircle = /*#__PURE__*/ createIcon("arrow-right-circle", "ArrowRightCircle", [["circle",{"cx":"12","cy":"12","r":"9"}],["path",{"d":"M8 12h8m0 0-3.5-3.5M16 12l-3.5 3.5"}]]);
const ArrowUpCircle = /*#__PURE__*/ createIcon("arrow-up-circle", "ArrowUpCircle", [["circle",{"cx":"12","cy":"12","r":"9"}],["path",{"d":"M12 16V8m0 0-3.5 3.5M12 8l3.5 3.5"}]]);
const ArrowDownCircle = /*#__PURE__*/ createIcon("arrow-down-circle", "ArrowDownCircle", [["circle",{"cx":"12","cy":"12","r":"9"}],["path",{"d":"M12 8v8m0 0-3.5-3.5M12 16l3.5-3.5"}]]);
const Crop = /*#__PURE__*/ createIcon("crop", "Crop", [["path",{"d":"M6.5 3v14.5H21"}],["path",{"d":"M3 6.5h14.5V21"}]]);
const Scan = /*#__PURE__*/ createIcon("scan", "Scan", [["path",{"d":"M4 9V6a2 2 0 0 1 2-2h3M15 4h3a2 2 0 0 1 2 2v3M20 15v3a2 2 0 0 1-2 2h-3M9 20H6a2 2 0 0 1-2-2v-3"}],["path",{"d":"M8 12h8"}]]);
const ChevronDown = /*#__PURE__*/ createIcon("chevron-down", "ChevronDown", [["path",{"d":"m6 9.5 6 6 6-6"}]]);
const ChevronUp = /*#__PURE__*/ createIcon("chevron-up", "ChevronUp", [["path",{"d":"m6 14.5 6-6 6 6"}]]);
const ChevronLeft = /*#__PURE__*/ createIcon("chevron-left", "ChevronLeft", [["path",{"d":"m14.5 6-6 6 6 6"}]]);
const ChevronRight = /*#__PURE__*/ createIcon("chevron-right", "ChevronRight", [["path",{"d":"m9.5 6 6 6-6 6"}]]);
const Menu = /*#__PURE__*/ createIcon("menu", "Menu", [["path",{"d":"M4 7h16M4 12h16M4 17h16"}]]);
const Apps = /*#__PURE__*/ createIcon("apps", "Apps", [["circle",{"cx":"6","cy":"6","r":"1.3","fill":"currentColor","stroke":"none"}],["circle",{"cx":"12","cy":"6","r":"1.3","fill":"currentColor","stroke":"none"}],["circle",{"cx":"18","cy":"6","r":"1.3","fill":"currentColor","stroke":"none"}],["circle",{"cx":"6","cy":"12","r":"1.3","fill":"currentColor","stroke":"none"}],["circle",{"cx":"12","cy":"12","r":"1.3","fill":"currentColor","stroke":"none"}],["circle",{"cx":"18","cy":"12","r":"1.3","fill":"currentColor","stroke":"none"}],["circle",{"cx":"6","cy":"18","r":"1.3","fill":"currentColor","stroke":"none"}],["circle",{"cx":"12","cy":"18","r":"1.3","fill":"currentColor","stroke":"none"}],["circle",{"cx":"18","cy":"18","r":"1.3","fill":"currentColor","stroke":"none"}]]);
const Brush = /*#__PURE__*/ createIcon("brush", "Brush", [["path",{"d":"M20.5 3.5 12 12"}],["path",{"d":"m9 11.5 3.5 3.5c0 3-2 5.5-6 5.5-2 0-3-.5-3.5-.5 1.5-1 2-2.5 2-4 0-2.3 1.7-4.5 4-4.5z"}]]);
const Pencil = /*#__PURE__*/ createIcon("pencil", "Pencil", [["path",{"d":"m4 20 1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5z"}],["path",{"d":"m14.5 6 3 3"}]]);
const Wand = /*#__PURE__*/ createIcon("wand", "Wand", [["path",{"d":"M14 7.5 16.5 10 7 19.5a1.77 1.77 0 0 1-2.5-2.5z"}],["path",{"d":"M7 3.5v4M5 5.5h4"}],["path",{"d":"M18 15.5v4M16 17.5h4"}]]);
const Box = /*#__PURE__*/ createIcon("box", "Box", [["path",{"d":"M12 3 4 7.5v9L12 21l8-4.5v-9z"}],["path",{"d":"M4 7.5 12 12l8-4.5M12 12v9"}]]);
const Layers = /*#__PURE__*/ createIcon("layers", "Layers", [["path",{"d":"m12 3.5 8.5 4.5-8.5 4.5L3.5 8z"}],["path",{"d":"m3.5 12 8.5 4.5 8.5-4.5"}],["path",{"d":"m3.5 16 8.5 4.5 8.5-4.5"}]]);
const PieChart = /*#__PURE__*/ createIcon("pie-chart", "PieChart", [["path",{"d":"M12 12.75v-7.5a7.5 7.5 0 1 0 7.5 7.5z"}],["path",{"d":"M14.5 3.75a6.5 6.5 0 0 1 6.5 6.5h-6.5z"}]]);
const TrendingUp = /*#__PURE__*/ createIcon("trending-up", "TrendingUp", [["path",{"d":"m3.5 17 6-6 4 4 7-7.5"}],["path",{"d":"M15.5 7.5h5v5"}]]);
const BarChart = /*#__PURE__*/ createIcon("bar-chart", "BarChart", [["rect",{"x":"4","y":"13","width":"4","height":"7","rx":"1"}],["rect",{"x":"10","y":"8.5","width":"4","height":"11.5","rx":"1"}],["rect",{"x":"16","y":"4","width":"4","height":"16","rx":"1"}]]);
const Send = /*#__PURE__*/ createIcon("send", "Send", [["path",{"d":"M20.5 3.5 3.5 10.5l6.5 3 3 6.5z"}],["path",{"d":"m10 13.5 10.5-10"}]]);
const Bookmark = /*#__PURE__*/ createIcon("bookmark", "Bookmark", [["path",{"d":"M7 3.5h10a1 1 0 0 1 1 1v16l-6-4.5-6 4.5v-16a1 1 0 0 1 1-1z"}]]);
const UsersGroup = /*#__PURE__*/ createIcon("users-group", "UsersGroup", [["circle",{"cx":"12","cy":"8","r":"3"}],["path",{"d":"M6.5 20.5c0-3.3 2.4-5.5 5.5-5.5s5.5 2.2 5.5 5.5z"}],["circle",{"cx":"4.8","cy":"9.5","r":"2"}],["path",{"d":"M1.5 18c0-2.2 1.3-3.8 3.3-3.8.5 0 .9.1 1.3.2"}],["circle",{"cx":"19.2","cy":"9.5","r":"2"}],["path",{"d":"M22.5 18c0-2.2-1.3-3.8-3.3-3.8-.5 0-.9.1-1.3.2"}]]);
const Brain = /*#__PURE__*/ createIcon("brain", "Brain", [["path",{"d":"M12 5A2.6 2.6 0 0 0 7.5 5.2A2.6 2.6 0 0 0 4.5 8.5A4.5 4.5 0 0 0 4.5 15A3 3 0 0 0 8 19A2.6 2.6 0 0 0 12 19.5V5"}],["path",{"d":"M12 5A2.6 2.6 0 0 1 16.5 5.2A2.6 2.6 0 0 1 19.5 8.5A4.5 4.5 0 0 1 19.5 15A3 3 0 0 1 16 19A2.6 2.6 0 0 1 12 19.5"}],["path",{"d":"M8.5 10.5c1.4 0 2.5.9 3.5 2.5M15.5 10.5c-1.4 0-2.5.9-3.5 2.5"}]]);
const Bot = /*#__PURE__*/ createIcon("bot", "Bot", [["rect",{"x":"4","y":"8","width":"16","height":"11.5","rx":"4"}],["path",{"d":"M12 8V5.2"}],["circle",{"cx":"12","cy":"4","r":"1.2"}],["path",{"d":"M2 12.5v3M22 12.5v3M10.2 16.8h3.6"}],["circle",{"cx":"9","cy":"13.2","r":"1.1","fill":"currentColor","stroke":"none"}],["circle",{"cx":"15","cy":"13.2","r":"1.1","fill":"currentColor","stroke":"none"}]]);
const Sparkles = /*#__PURE__*/ createIcon("sparkles", "Sparkles", [["path",{"d":"M10 4.5C10.39 8.98 12.02 10.61 16.5 11C12.02 11.39 10.39 13.02 10 17.5C9.61 13.02 7.98 11.39 3.5 11C7.98 10.61 9.61 8.98 10 4.5z"}],["path",{"d":"M18.5 2.5C18.65 4.22 19.28 4.85 21 5C19.28 5.15 18.65 5.78 18.5 7.5C18.35 5.78 17.72 5.15 16 5C17.72 4.85 18.35 4.22 18.5 2.5z"}],["path",{"d":"M17.5 15C17.68 17.07 18.43 17.82 20.5 18C18.43 18.18 17.68 18.93 17.5 21C17.32 18.93 16.57 18.18 14.5 18C16.57 17.82 17.32 17.07 17.5 15z"}]]);
const NeuralNetwork = /*#__PURE__*/ createIcon("neural-network", "NeuralNetwork", [["circle",{"cx":"4.5","cy":"6","r":"1.9"}],["circle",{"cx":"4.5","cy":"18","r":"1.9"}],["circle",{"cx":"12","cy":"6","r":"1.9"}],["circle",{"cx":"12","cy":"18","r":"1.9"}],["circle",{"cx":"19.5","cy":"12","r":"1.9"}],["path",{"d":"M6.4 6L10.1 6"}],["path",{"d":"M5.51 7.61L10.99 16.39"}],["path",{"d":"M5.51 16.39L10.99 7.61"}],["path",{"d":"M6.4 18L10.1 18"}],["path",{"d":"M13.48 7.19L18.02 10.81"}],["path",{"d":"M13.48 16.81L18.02 13.19"}]]);
const AiChip = /*#__PURE__*/ createIcon("ai-chip", "AiChip", [["rect",{"x":"6","y":"6","width":"12","height":"12","rx":"2.5"}],["path",{"d":"M10 3v3M14 3v3M10 18v3M14 18v3M3 10h3M3 14h3M18 10h3M18 14h3"}],["path",{"d":"M12 8.6C12.2 10.95 13.05 11.8 15.4 12C13.05 12.2 12.2 13.05 12 15.4C11.8 13.05 10.95 12.2 8.6 12C10.95 11.8 11.8 10.95 12 8.6z"}]]);
const WandSparkle = /*#__PURE__*/ createIcon("wand-sparkle", "WandSparkle", [["path",{"d":"M4.5 19.5 14.2 9.8"}],["path",{"d":"M17.5 2.9C17.72 5.38 18.62 6.28 21.1 6.5C18.62 6.72 17.72 7.62 17.5 10.1C17.28 7.62 16.38 6.72 13.9 6.5C16.38 6.28 17.28 5.38 17.5 2.9z"}],["path",{"d":"M6 3.5v3M4.5 5h3"}],["path",{"d":"M19.5 15.5v3M18 17h3"}]]);
const Robot = /*#__PURE__*/ createIcon("robot", "Robot", [["rect",{"x":"6.5","y":"6.5","width":"11","height":"7","rx":"2.5"}],["path",{"d":"M12 6.5V4.3"}],["circle",{"cx":"12","cy":"3.2","r":"1.1"}],["rect",{"x":"4.5","y":"15.5","width":"15","height":"5.5","rx":"2"}],["path",{"d":"M12 13.5v2M9.5 18.2h5"}],["circle",{"cx":"9.8","cy":"10","r":"1","fill":"currentColor","stroke":"none"}],["circle",{"cx":"14.2","cy":"10","r":"1","fill":"currentColor","stroke":"none"}]]);
const MagicCursor = /*#__PURE__*/ createIcon("magic-cursor", "MagicCursor", [["path",{"d":"M4 4 15.5 8.5l-5.2 1.8L8.5 15.5z"}],["path",{"d":"M18 14C18.18 16.07 18.93 16.82 21 17C18.93 17.18 18.18 17.93 18 20C17.82 17.93 17.07 17.18 15 17C17.07 16.82 17.82 16.07 18 14z"}],["path",{"d":"M19 2.5v3.5M17.25 4.25h3.5"}]]);
const Model = /*#__PURE__*/ createIcon("model", "Model", [["path",{"d":"M12 3 4.5 7.5v9L12 21l7.5-4.5v-9z"}],["circle",{"cx":"12","cy":"12","r":"2.2"}],["path",{"d":"M12 9.8V3M10.1 13.1 4.5 16.5M13.9 13.1l5.6 3.4"}]]);
const Workflow = /*#__PURE__*/ createIcon("workflow", "Workflow", [["rect",{"x":"3","y":"3.5","width":"6","height":"5","rx":"1.5"}],["rect",{"x":"15","y":"3.5","width":"6","height":"5","rx":"1.5"}],["rect",{"x":"9","y":"15.5","width":"6","height":"5","rx":"1.5"}],["path",{"d":"M6 8.5v1.5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8.5M12 12v3.5"}]]);
const HelpCircle = /*#__PURE__*/ createIcon("help-circle", "HelpCircle", [["circle",{"cx":"12","cy":"12","r":"9"}],["path",{"d":"M9.3 9.4a2.7 2.7 0 1 1 3.9 2.4c-.7.4-1.2 1-1.2 1.8"}],["circle",{"cx":"12","cy":"16.8","r":"1","fill":"currentColor","stroke":"none"}]]);
const InfoCircle = /*#__PURE__*/ createIcon("info-circle", "InfoCircle", [["circle",{"cx":"12","cy":"12","r":"9"}],["path",{"d":"M12 11v5.5"}],["circle",{"cx":"12","cy":"7.8","r":"1","fill":"currentColor","stroke":"none"}]]);
const AlertTriangle = /*#__PURE__*/ createIcon("alert-triangle", "AlertTriangle", [["path",{"d":"M12 3.5 2.8 19.5a1 1 0 0 0 .9 1.5h16.6a1 1 0 0 0 .9-1.5z"}],["path",{"d":"M12 9.5v4.5"}],["circle",{"cx":"12","cy":"17.2","r":"1","fill":"currentColor","stroke":"none"}]]);
const Warning = /*#__PURE__*/ createIcon("warning", "Warning", [["path",{"d":"M8.6 3h6.8L21 8.6v6.8L15.4 21H8.6L3 15.4V8.6z"}],["path",{"d":"M12 8v5"}],["circle",{"cx":"12","cy":"16.3","r":"1","fill":"currentColor","stroke":"none"}]]);
const Eye = /*#__PURE__*/ createIcon("eye", "Eye", [["path",{"d":"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{"cx":"12","cy":"12","r":"3"}]]);
const EyeOff = /*#__PURE__*/ createIcon("eye-off", "EyeOff", [["path",{"d":"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{"cx":"12","cy":"12","r":"3"}],["path",{"d":"M4.5 4.5l15 15"}]]);
const Copy = /*#__PURE__*/ createIcon("copy", "Copy", [["rect",{"x":"9","y":"9","width":"11.5","height":"11.5","rx":"2.5"}],["path",{"d":"M5.5 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v.5"}]]);
const Clipboard = /*#__PURE__*/ createIcon("clipboard", "Clipboard", [["rect",{"x":"5","y":"4.5","width":"14","height":"16.5","rx":"2.5"}],["rect",{"x":"9","y":"2.5","width":"6","height":"4","rx":"1.5"}],["path",{"d":"M9 12h6M9 16h4"}]]);
const Undo = /*#__PURE__*/ createIcon("undo", "Undo", [["path",{"d":"M9 14 4 9l5-5"}],["path",{"d":"M4 9h10.5a5.5 5.5 0 0 1 0 11H11"}]]);
const Redo = /*#__PURE__*/ createIcon("redo", "Redo", [["path",{"d":"m15 14 5-5-5-5"}],["path",{"d":"M20 9H9.5a5.5 5.5 0 0 0 0 11H13"}]]);
const Filter = /*#__PURE__*/ createIcon("filter", "Filter", [["path",{"d":"M3.5 5h17l-6.5 7.5V19l-4 2v-8.5z"}]]);
const Sort = /*#__PURE__*/ createIcon("sort", "Sort", [["path",{"d":"M8 20V4m0 0L4.5 7.5M8 4l3.5 3.5"}],["path",{"d":"M16 4v16m0 0 3.5-3.5M16 20l-3.5-3.5"}]]);
const ExternalLink = /*#__PURE__*/ createIcon("external-link", "ExternalLink", [["path",{"d":"M13 4h7v7"}],["path",{"d":"M20 4 11 13"}],["path",{"d":"M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"}]]);
const MoreHorizontal = /*#__PURE__*/ createIcon("more-horizontal", "MoreHorizontal", [["circle",{"cx":"5","cy":"12","r":"1.4","fill":"currentColor","stroke":"none"}],["circle",{"cx":"12","cy":"12","r":"1.4","fill":"currentColor","stroke":"none"}],["circle",{"cx":"19","cy":"12","r":"1.4","fill":"currentColor","stroke":"none"}]]);
const MoreVertical = /*#__PURE__*/ createIcon("more-vertical", "MoreVertical", [["circle",{"cx":"12","cy":"5","r":"1.4","fill":"currentColor","stroke":"none"}],["circle",{"cx":"12","cy":"12","r":"1.4","fill":"currentColor","stroke":"none"}],["circle",{"cx":"12","cy":"19","r":"1.4","fill":"currentColor","stroke":"none"}]]);
const Command = /*#__PURE__*/ createIcon("command", "Command", [["path",{"d":"M9 9h6v6H9z"}],["path",{"d":"M9 9V6.5A2.5 2.5 0 1 0 6.5 9H9M15 9V6.5A2.5 2.5 0 1 1 17.5 9H15M9 15v2.5A2.5 2.5 0 1 1 6.5 15H9M15 15v2.5A2.5 2.5 0 1 0 17.5 15H15"}]]);
const Keyboard = /*#__PURE__*/ createIcon("keyboard", "Keyboard", [["rect",{"x":"2.5","y":"5.5","width":"19","height":"13","rx":"2.5"}],["circle",{"cx":"6.5","cy":"9.5","r":"0.9","fill":"currentColor","stroke":"none"}],["circle",{"cx":"10.2","cy":"9.5","r":"0.9","fill":"currentColor","stroke":"none"}],["circle",{"cx":"13.8","cy":"9.5","r":"0.9","fill":"currentColor","stroke":"none"}],["circle",{"cx":"17.5","cy":"9.5","r":"0.9","fill":"currentColor","stroke":"none"}],["circle",{"cx":"6.5","cy":"12.7","r":"0.9","fill":"currentColor","stroke":"none"}],["circle",{"cx":"10.2","cy":"12.7","r":"0.9","fill":"currentColor","stroke":"none"}],["circle",{"cx":"13.8","cy":"12.7","r":"0.9","fill":"currentColor","stroke":"none"}],["circle",{"cx":"17.5","cy":"12.7","r":"0.9","fill":"currentColor","stroke":"none"}],["path",{"d":"M8 15.8h8"}]]);
const CalendarDays = /*#__PURE__*/ createIcon("calendar-days", "CalendarDays", [["rect",{"x":"3.5","y":"5","width":"17","height":"15.5","rx":"2.5"}],["path",{"d":"M8 3v4M16 3v4M3.5 10h17"}],["path",{"d":"M7.5 14h2M11 14h2M14.5 14h2M7.5 17.2h2M11 17.2h2"}]]);
const Briefcase = /*#__PURE__*/ createIcon("briefcase", "Briefcase", [["rect",{"x":"3","y":"7.5","width":"18","height":"12.5","rx":"2.5"}],["path",{"d":"M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 13h18"}],["path",{"d":"M12 11.5v3"}]]);
const Building = /*#__PURE__*/ createIcon("building", "Building", [["rect",{"x":"4.5","y":"3","width":"11","height":"18","rx":"1.5"}],["path",{"d":"M15.5 9.5h3a1.5 1.5 0 0 1 1.5 1.5v10M2.5 21h19M8 7h4M8 10.5h4M8 14h4M8.5 21v-3h3v3"}]]);
const Receipt = /*#__PURE__*/ createIcon("receipt", "Receipt", [["path",{"d":"M5.5 3.5h13V21l-2.17-1.5-2.16 1.5L12 19.5 9.83 21l-2.16-1.5L5.5 21z"}],["path",{"d":"M9 8h6M9 11.5h6M9 15h3"}]]);
const Invoice = /*#__PURE__*/ createIcon("invoice", "Invoice", [["rect",{"x":"5","y":"3","width":"14","height":"18","rx":"2.5"}],["path",{"d":"M8.5 7.5h4M8.5 11h2M13.5 11h2M8.5 14h2M13.5 14h2M8.5 17.5h7"}]]);
const Calculator = /*#__PURE__*/ createIcon("calculator", "Calculator", [["rect",{"x":"5","y":"3","width":"14","height":"18","rx":"2.5"}],["rect",{"x":"8","y":"6","width":"8","height":"3.5","rx":"1"}],["circle",{"cx":"9","cy":"13.2","r":"1","fill":"currentColor","stroke":"none"}],["circle",{"cx":"12","cy":"13.2","r":"1","fill":"currentColor","stroke":"none"}],["circle",{"cx":"15","cy":"13.2","r":"1","fill":"currentColor","stroke":"none"}],["circle",{"cx":"9","cy":"17","r":"1","fill":"currentColor","stroke":"none"}],["circle",{"cx":"12","cy":"17","r":"1","fill":"currentColor","stroke":"none"}],["circle",{"cx":"15","cy":"17","r":"1","fill":"currentColor","stroke":"none"}]]);
const Bank = /*#__PURE__*/ createIcon("bank", "Bank", [["path",{"d":"M3.5 9.5 12 4l8.5 5.5z"}],["path",{"d":"M7.5 13v7.5M12 13v7.5M16.5 13v7.5M3.5 20.5h17"}]]);
const Coins = /*#__PURE__*/ createIcon("coins", "Coins", [["circle",{"cx":"9","cy":"9","r":"5.5"}],["path",{"d":"M9 6.8v4.4"}],["path",{"d":"M14.47 9.6A5.5 5.5 0 1 1 10.03 14.4"}]]);
const ProjectTimeline = /*#__PURE__*/ createIcon("project-timeline", "ProjectTimeline", [["rect",{"x":"4","y":"4.5","width":"9","height":"3.5","rx":"1.2"}],["rect",{"x":"8","y":"10.5","width":"10","height":"3.5","rx":"1.2"}],["rect",{"x":"12","y":"16.5","width":"8","height":"3.5","rx":"1.2"}]]);
const KanbanBoard = /*#__PURE__*/ createIcon("kanban-board", "KanbanBoard", [["rect",{"x":"3","y":"4","width":"18","height":"16","rx":"2.5"}],["path",{"d":"M8 8v7M12 8v9.5M16 8v4"}]]);
const TaskList = /*#__PURE__*/ createIcon("task-list", "TaskList", [["path",{"d":"m3.8 6.8 1.5 1.5L8 5.2M3.8 12.3l1.5 1.5L8 10.7M11.5 6.5H20M11.5 12H20M11.5 17.5H17"}],["rect",{"x":"4","y":"15.6","width":"3.8","height":"3.8","rx":"1"}]]);
const Milestone = /*#__PURE__*/ createIcon("milestone", "Milestone", [["path",{"d":"M5.5 21.5V3.5"}],["path",{"d":"M5.5 4.5h13l-3 4 3 4h-13"}]]);
const Meeting = /*#__PURE__*/ createIcon("meeting", "Meeting", [["circle",{"cx":"7","cy":"7.5","r":"2.3"}],["path",{"d":"M3 15c0-2.4 1.8-4 4-4s4 1.6 4 4"}],["circle",{"cx":"17","cy":"7.5","r":"2.3"}],["path",{"d":"M13 15c0-2.4 1.8-4 4-4s4 1.6 4 4"}],["path",{"d":"M3 18.5h18M5.5 18.5V21M18.5 18.5V21"}]]);
const Presentation = /*#__PURE__*/ createIcon("presentation", "Presentation", [["rect",{"x":"3","y":"4","width":"18","height":"11","rx":"2"}],["path",{"d":"m6.5 11.5 3.5-3.5 2.5 2.5 5-3.5M12 15v2.5M7.5 21l4.5-3.5 4.5 3.5"}]]);
const Contract = /*#__PURE__*/ createIcon("contract", "Contract", [["rect",{"x":"5","y":"3","width":"14","height":"18","rx":"2.5"}],["path",{"d":"M8.5 7.5h7M8.5 10.5h7M8.5 13.5h3"}],["path",{"d":"M8.5 18c1-2 2-2 2.5-.5s1.4 1 2.2-.2c.5-.7 1.2-.7 2 .2"}]]);
const Signature = /*#__PURE__*/ createIcon("signature", "Signature", [["path",{"d":"M3 20h18"}],["path",{"d":"M4 16c1.4-3.8 2.7-6.5 3.9-6.5 1 0 .6 3.2 0 4.8 1.6-2.4 3-3.4 3.8-2.6.6.7-.2 2.4.8 2.2 1.2-.2 1.6-1.9 3.4-1.9 1 0 1.4.8 2.1.8"}]]);
const Fingerprint = /*#__PURE__*/ createIcon("fingerprint", "Fingerprint", [["path",{"d":"M3.8 10.2a8.2 8.2 0 0 1 16.4 0v2.3"}],["path",{"d":"M7 20c-.4-1.5-.6-3.2-.6-5v-4.3a5.6 5.6 0 0 1 11.2 0V13"}],["path",{"d":"M10.2 21c-.3-1.8-.4-3.4-.4-5.4v-4.9a2.2 2.2 0 0 1 4.4 0v3.8c0 1.8.3 3.2.7 4.7"}],["path",{"d":"M3.9 15c.2 1.8.6 3.2 1.4 4.6M20.1 15.5c-.2 2-.6 3.3-1.2 4.5"}]]);
const X = /*#__PURE__*/ createIcon("x", "X", [["path",{"d":"m6 6 12 12M18 6 6 18"}]]);
const Plus = /*#__PURE__*/ createIcon("plus", "Plus", [["path",{"d":"M12 5v14M5 12h14"}]]);
const Minus = /*#__PURE__*/ createIcon("minus", "Minus", [["path",{"d":"M5 12h14"}]]);
const Edit = /*#__PURE__*/ createIcon("edit", "Edit", [["path",{"d":"M11 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V13"}],["path",{"d":"M19.2 3.6a2.1 2.1 0 0 1 3 3L12.3 16.5l-3.8 1 1-3.8z"}]]);
const Save = /*#__PURE__*/ createIcon("save", "Save", [["path",{"d":"M6 3.5h10.2l4.3 4.3V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18V6A2.5 2.5 0 0 1 6 3.5z"}],["path",{"d":"M7.5 3.5v5h7.5v-5M7.5 20.5v-6.5h9v6.5"}]]);
const Print = /*#__PURE__*/ createIcon("print", "Print", [["path",{"d":"M6.5 8.5V3.5h11v5"}],["path",{"d":"M6.5 17H5a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V15a2 2 0 0 1-2 2h-1.5"}],["rect",{"x":"6.5","y":"14","width":"11","height":"6.5","rx":"1"}],["circle",{"cx":"17.3","cy":"11.7","r":"0.9","fill":"currentColor","stroke":"none"}]]);
const Play = /*#__PURE__*/ createIcon("play", "Play", [["path",{"d":"M7 4.5v15l12-7.5z"}]]);
const Pause = /*#__PURE__*/ createIcon("pause", "Pause", [["rect",{"x":"6","y":"4.5","width":"4","height":"15","rx":"1.2"}],["rect",{"x":"14","y":"4.5","width":"4","height":"15","rx":"1.2"}]]);
const Volume = /*#__PURE__*/ createIcon("volume", "Volume", [["path",{"d":"M4 9.5v5h3.5l5 4.5V5l-5 4.5z"}],["path",{"d":"M16 9a4.2 4.2 0 0 1 0 6M18.8 6.5a8 8 0 0 1 0 11"}]]);
const Mute = /*#__PURE__*/ createIcon("mute", "Mute", [["path",{"d":"M4 9.5v5h3.5l5 4.5V5l-5 4.5z"}],["path",{"d":"m16.5 9.5 5 5m0-5-5 5"}]]);
const Music = /*#__PURE__*/ createIcon("music", "Music", [["path",{"d":"M9 18V6l10-2v12"}],["circle",{"cx":"6.5","cy":"18","r":"2.5"}],["circle",{"cx":"16.5","cy":"16","r":"2.5"}]]);
const Headphones = /*#__PURE__*/ createIcon("headphones", "Headphones", [["path",{"d":"M4 15v-3a8 8 0 0 1 16 0v3"}],["rect",{"x":"3","y":"14","width":"4.5","height":"6.5","rx":"2"}],["rect",{"x":"16.5","y":"14","width":"4.5","height":"6.5","rx":"2"}]]);
const Film = /*#__PURE__*/ createIcon("film", "Film", [["rect",{"x":"3","y":"4","width":"18","height":"16","rx":"2.5"}],["path",{"d":"M7.5 4v16M16.5 4v16M3 9h4.5M3 15h4.5M16.5 9H21M16.5 15H21"}]]);
const Camera = /*#__PURE__*/ createIcon("camera", "Camera", [["path",{"d":"M4 8h3l1.5-2.5h7L17 8h3a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 8z"}],["circle",{"cx":"12","cy":"13.5","r":"3.5"}]]);
const Mic = /*#__PURE__*/ createIcon("mic", "Mic", [["rect",{"x":"9","y":"3","width":"6","height":"11","rx":"3"}],["path",{"d":"M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6"}]]);
const Clock = /*#__PURE__*/ createIcon("clock", "Clock", [["circle",{"cx":"12","cy":"12","r":"9"}],["path",{"d":"M12 7v5l3.2 2"}]]);
const Timer = /*#__PURE__*/ createIcon("timer", "Timer", [["circle",{"cx":"12","cy":"13.5","r":"7.5"}],["path",{"d":"M10 3h4M12 3v3M12 10v3.5l2.2 1.5M18.6 6.9l1.4-1.4"}]]);
const Loading = /*#__PURE__*/ createIcon("loading", "Loading", [["path",{"d":"M12 3a9 9 0 1 0 9 9"}]]);
const Spinner = /*#__PURE__*/ createIcon("spinner", "Spinner", [["path",{"d":"M12 6.8L12 3"}],["path",{"d":"M15.68 8.32L18.36 5.64","opacity":"0.85"}],["path",{"d":"M17.2 12L21 12","opacity":"0.7"}],["path",{"d":"M15.68 15.68L18.36 18.36","opacity":"0.55"}],["path",{"d":"M12 17.2L12 21","opacity":"0.45"}],["path",{"d":"M8.32 15.68L5.64 18.36","opacity":"0.35"}],["path",{"d":"M6.8 12L3 12","opacity":"0.28"}],["path",{"d":"M8.32 8.32L5.64 5.64","opacity":"0.2"}]]);
const Sun = /*#__PURE__*/ createIcon("sun", "Sun", [["circle",{"cx":"12","cy":"12","r":"4"}],["path",{"d":"M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"}]]);
const Moon = /*#__PURE__*/ createIcon("moon", "Moon", [["path",{"d":"M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"}]]);
const Globe = /*#__PURE__*/ createIcon("globe", "Globe", [["circle",{"cx":"12","cy":"12","r":"9"}],["path",{"d":"M3 12h18"}],["path",{"d":"M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9z"}]]);
const Sidebar = /*#__PURE__*/ createIcon("sidebar", "Sidebar", [["rect",{"x":"3","y":"4","width":"18","height":"16","rx":"2.5"}],["path",{"d":"M9.5 4v16M5.5 8.5h1.5M5.5 11.5h1.5M5.5 14.5h1.5"}]]);
const PanelLeft = /*#__PURE__*/ createIcon("panel-left", "PanelLeft", [["rect",{"x":"3","y":"4","width":"18","height":"16","rx":"2.5"}],["path",{"d":"M9.5 4v16"}]]);
const PanelRight = /*#__PURE__*/ createIcon("panel-right", "PanelRight", [["rect",{"x":"3","y":"4","width":"18","height":"16","rx":"2.5"}],["path",{"d":"M14.5 4v16"}]]);
const Maximize = /*#__PURE__*/ createIcon("maximize", "Maximize", [["path",{"d":"M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"}]]);
const Minimize = /*#__PURE__*/ createIcon("minimize", "Minimize", [["path",{"d":"M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"}]]);
const Fullscreen = /*#__PURE__*/ createIcon("fullscreen", "Fullscreen", [["path",{"d":"M3 8.5V3h5.5M15.5 3H21v5.5M21 15.5V21h-5.5M8.5 21H3v-5.5"}]]);
const Wifi = /*#__PURE__*/ createIcon("wifi", "Wifi", [["path",{"d":"M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.6 16a5 5 0 0 1 6.8 0"}],["circle",{"cx":"12","cy":"19.5","r":"1.2","fill":"currentColor","stroke":"none"}]]);
const Battery = /*#__PURE__*/ createIcon("battery", "Battery", [["rect",{"x":"2.5","y":"7","width":"17","height":"10","rx":"2.5"}],["path",{"d":"M22 10.5v3M6 10.5v3M9.5 10.5v3M13 10.5v3"}]]);
const CalendarCheck = /*#__PURE__*/ createIcon("calendar-check", "CalendarCheck", [["rect",{"x":"3.5","y":"5","width":"17","height":"15.5","rx":"2.5"}],["path",{"d":"M8 3v4M16 3v4M3.5 10h17"}],["path",{"d":"m8.8 15.2 2.2 2.2 4.2-4.4"}]]);
const Phone = /*#__PURE__*/ createIcon("phone", "Phone", [["path",{"d":"M5 4h3.5l1.8 4.5L8 10a11.5 11.5 0 0 0 6 6l1.5-2.3 4.5 1.8V19a2 2 0 0 1-2 2C9.9 21 3 14.1 3 6a2 2 0 0 1 2-2z"}]]);
const Reply = /*#__PURE__*/ createIcon("reply", "Reply", [["path",{"d":"M9.5 7 4.5 12l5 5"}],["path",{"d":"M4.5 12h9a6 6 0 0 1 6 6v1.5"}]]);
const Forward = /*#__PURE__*/ createIcon("forward", "Forward", [["path",{"d":"m14.5 7 5 5-5 5"}],["path",{"d":"M19.5 12h-9a6 6 0 0 0-6 6v1.5"}]]);
const ThumbsUp = /*#__PURE__*/ createIcon("thumbs-up", "ThumbsUp", [["path",{"d":"M7.5 10.5V20H4.5a1 1 0 0 1-1-1v-7.5a1 1 0 0 1 1-1z"}],["path",{"d":"M7.5 10.5 11 4a2.2 2.2 0 0 1 2.2 2.2v3.3h5.2a2 2 0 0 1 2 2.3l-1.1 6.6a2 2 0 0 1-2 1.6H7.5"}]]);
const ThumbsDown = /*#__PURE__*/ createIcon("thumbs-down", "ThumbsDown", [["path",{"d":"M7.5 13.5V4H4.5a1 1 0 0 0-1 1v7.5a1 1 0 0 0 1 1z"}],["path",{"d":"M7.5 13.5 11 20a2.2 2.2 0 0 0 2.2-2.2v-3.3h5.2a2 2 0 0 0 2-2.3l-1.1-6.6a2 2 0 0 0-2-1.6H7.5"}]]);
const File = /*#__PURE__*/ createIcon("file", "File", [["path",{"d":"M14 3H7.5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7.5z"}],["path",{"d":"M14 3v3.5a1 1 0 0 0 1 1h3.5"}]]);
const FilePlus = /*#__PURE__*/ createIcon("file-plus", "FilePlus", [["path",{"d":"M14 3H7.5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7.5z"}],["path",{"d":"M14 3v3.5a1 1 0 0 0 1 1h3.5"}],["path",{"d":"M12 11.5v6M9 14.5h6"}]]);
const Upload = /*#__PURE__*/ createIcon("upload", "Upload", [["path",{"d":"M12 15V4m0 0L8 8m4-4 4 4"}],["path",{"d":"M4.5 16v3.5h15V16"}]]);
const Cart = /*#__PURE__*/ createIcon("cart", "Cart", [["path",{"d":"M3 4h2.4l2.1 10.4a1.5 1.5 0 0 0 1.5 1.2h8a1.5 1.5 0 0 0 1.5-1.1L20.5 8H6.2"}],["circle",{"cx":"9.5","cy":"19.8","r":"1.3","fill":"currentColor","stroke":"none"}],["circle",{"cx":"17","cy":"19.8","r":"1.3","fill":"currentColor","stroke":"none"}]]);
const ShoppingBag = /*#__PURE__*/ createIcon("shopping-bag", "ShoppingBag", [["path",{"d":"M5.5 8h13l1 11.5a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5z"}],["path",{"d":"M9 8V6.5a3 3 0 0 1 6 0V8"}]]);
const CreditCard = /*#__PURE__*/ createIcon("credit-card", "CreditCard", [["rect",{"x":"2.5","y":"5","width":"19","height":"14","rx":"2.5"}],["path",{"d":"M2.5 10h19M6.5 15h4"}]]);
const Gift = /*#__PURE__*/ createIcon("gift", "Gift", [["rect",{"x":"3.5","y":"9","width":"17","height":"4","rx":"1"}],["path",{"d":"M5 13v6.5A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V13M12 9v12"}],["path",{"d":"M12 9C10 9 7.5 8 7.5 6.2 7.5 4.9 8.6 4 9.8 4 11 4 12 6 12 9zM12 9c2 0 4.5-1 4.5-2.8C16.5 4.9 15.4 4 14.2 4 13 4 12 6 12 9z"}]]);
const Tag = /*#__PURE__*/ createIcon("tag", "Tag", [["path",{"d":"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7a1 1 0 0 1 .7.3l8.1 8.1a1 1 0 0 1 0 1.4l-7.7 7.7a1 1 0 0 1-1.4 0L3.8 12.9a1 1 0 0 1-.3-.7z"}],["circle",{"cx":"8","cy":"8","r":"1.3","fill":"currentColor","stroke":"none"}]]);
const Percent = /*#__PURE__*/ createIcon("percent", "Percent", [["path",{"d":"M18.5 5.5 5.5 18.5"}],["circle",{"cx":"7","cy":"7","r":"2.3"}],["circle",{"cx":"17","cy":"17","r":"2.3"}]]);

export const iconNames = ["message","code","analytics","wallet","image","video","zap","settings","search","bell","calendar","mail","folder","file-text","cloud-upload","cloud-download","link","user","users","lock","shield-check","trash","star","heart","map-pin","home","grid","toggle-on","toggle-off","refresh","share","download","plus-circle","minus-circle","check-circle","x-circle","arrow-left-circle","arrow-right-circle","arrow-up-circle","arrow-down-circle","crop","scan","chevron-down","chevron-up","chevron-left","chevron-right","menu","apps","brush","pencil","wand","box","layers","pie-chart","trending-up","bar-chart","send","bookmark","users-group","brain","bot","sparkles","neural-network","ai-chip","wand-sparkle","robot","magic-cursor","model","workflow","help-circle","info-circle","alert-triangle","warning","eye","eye-off","copy","clipboard","undo","redo","filter","sort","external-link","more-horizontal","more-vertical","command","keyboard","calendar-days","briefcase","building","receipt","invoice","calculator","bank","coins","project-timeline","kanban-board","task-list","milestone","meeting","presentation","contract","signature","fingerprint","x","plus","minus","edit","save","print","play","pause","volume","mute","music","headphones","film","camera","mic","clock","timer","loading","spinner","sun","moon","globe","sidebar","panel-left","panel-right","maximize","minimize","fullscreen","wifi","battery","calendar-check","phone","reply","forward","thumbs-up","thumbs-down","file","file-plus","upload","cart","shopping-bag","credit-card","gift","tag","percent"];

export {
  Message,
  Message as MessageIcon,
  Code,
  Code as CodeIcon,
  Analytics,
  Analytics as AnalyticsIcon,
  Wallet,
  Wallet as WalletIcon,
  Image,
  Image as ImageIcon,
  Video,
  Video as VideoIcon,
  Zap,
  Zap as ZapIcon,
  Settings,
  Settings as SettingsIcon,
  Search,
  Search as SearchIcon,
  Bell,
  Bell as BellIcon,
  Calendar,
  Calendar as CalendarIcon,
  Mail,
  Mail as MailIcon,
  Folder,
  Folder as FolderIcon,
  FileText,
  FileText as FileTextIcon,
  CloudUpload,
  CloudUpload as CloudUploadIcon,
  CloudDownload,
  CloudDownload as CloudDownloadIcon,
  Link,
  Link as LinkIcon,
  User,
  User as UserIcon,
  Users,
  Users as UsersIcon,
  Lock,
  Lock as LockIcon,
  ShieldCheck,
  ShieldCheck as ShieldCheckIcon,
  Trash,
  Trash as TrashIcon,
  Star,
  Star as StarIcon,
  Heart,
  Heart as HeartIcon,
  MapPin,
  MapPin as MapPinIcon,
  Home,
  Home as HomeIcon,
  Grid,
  Grid as GridIcon,
  ToggleOn,
  ToggleOn as ToggleOnIcon,
  ToggleOff,
  ToggleOff as ToggleOffIcon,
  Refresh,
  Refresh as RefreshIcon,
  Share,
  Share as ShareIcon,
  Download,
  Download as DownloadIcon,
  PlusCircle,
  PlusCircle as PlusCircleIcon,
  MinusCircle,
  MinusCircle as MinusCircleIcon,
  CheckCircle,
  CheckCircle as CheckCircleIcon,
  XCircle,
  XCircle as XCircleIcon,
  ArrowLeftCircle,
  ArrowLeftCircle as ArrowLeftCircleIcon,
  ArrowRightCircle,
  ArrowRightCircle as ArrowRightCircleIcon,
  ArrowUpCircle,
  ArrowUpCircle as ArrowUpCircleIcon,
  ArrowDownCircle,
  ArrowDownCircle as ArrowDownCircleIcon,
  Crop,
  Crop as CropIcon,
  Scan,
  Scan as ScanIcon,
  ChevronDown,
  ChevronDown as ChevronDownIcon,
  ChevronUp,
  ChevronUp as ChevronUpIcon,
  ChevronLeft,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight,
  ChevronRight as ChevronRightIcon,
  Menu,
  Menu as MenuIcon,
  Apps,
  Apps as AppsIcon,
  Brush,
  Brush as BrushIcon,
  Pencil,
  Pencil as PencilIcon,
  Wand,
  Wand as WandIcon,
  Box,
  Box as BoxIcon,
  Layers,
  Layers as LayersIcon,
  PieChart,
  PieChart as PieChartIcon,
  TrendingUp,
  TrendingUp as TrendingUpIcon,
  BarChart,
  BarChart as BarChartIcon,
  Send,
  Send as SendIcon,
  Bookmark,
  Bookmark as BookmarkIcon,
  UsersGroup,
  UsersGroup as UsersGroupIcon,
  Brain,
  Brain as BrainIcon,
  Bot,
  Bot as BotIcon,
  Sparkles,
  Sparkles as SparklesIcon,
  NeuralNetwork,
  NeuralNetwork as NeuralNetworkIcon,
  AiChip,
  AiChip as AiChipIcon,
  WandSparkle,
  WandSparkle as WandSparkleIcon,
  Robot,
  Robot as RobotIcon,
  MagicCursor,
  MagicCursor as MagicCursorIcon,
  Model,
  Model as ModelIcon,
  Workflow,
  Workflow as WorkflowIcon,
  HelpCircle,
  HelpCircle as HelpCircleIcon,
  InfoCircle,
  InfoCircle as InfoCircleIcon,
  AlertTriangle,
  AlertTriangle as AlertTriangleIcon,
  Warning,
  Warning as WarningIcon,
  Eye,
  Eye as EyeIcon,
  EyeOff,
  EyeOff as EyeOffIcon,
  Copy,
  Copy as CopyIcon,
  Clipboard,
  Clipboard as ClipboardIcon,
  Undo,
  Undo as UndoIcon,
  Redo,
  Redo as RedoIcon,
  Filter,
  Filter as FilterIcon,
  Sort,
  Sort as SortIcon,
  ExternalLink,
  ExternalLink as ExternalLinkIcon,
  MoreHorizontal,
  MoreHorizontal as MoreHorizontalIcon,
  MoreVertical,
  MoreVertical as MoreVerticalIcon,
  Command,
  Command as CommandIcon,
  Keyboard,
  Keyboard as KeyboardIcon,
  CalendarDays,
  CalendarDays as CalendarDaysIcon,
  Briefcase,
  Briefcase as BriefcaseIcon,
  Building,
  Building as BuildingIcon,
  Receipt,
  Receipt as ReceiptIcon,
  Invoice,
  Invoice as InvoiceIcon,
  Calculator,
  Calculator as CalculatorIcon,
  Bank,
  Bank as BankIcon,
  Coins,
  Coins as CoinsIcon,
  ProjectTimeline,
  ProjectTimeline as ProjectTimelineIcon,
  KanbanBoard,
  KanbanBoard as KanbanBoardIcon,
  TaskList,
  TaskList as TaskListIcon,
  Milestone,
  Milestone as MilestoneIcon,
  Meeting,
  Meeting as MeetingIcon,
  Presentation,
  Presentation as PresentationIcon,
  Contract,
  Contract as ContractIcon,
  Signature,
  Signature as SignatureIcon,
  Fingerprint,
  Fingerprint as FingerprintIcon,
  X,
  X as XIcon,
  Plus,
  Plus as PlusIcon,
  Minus,
  Minus as MinusIcon,
  Edit,
  Edit as EditIcon,
  Save,
  Save as SaveIcon,
  Print,
  Print as PrintIcon,
  Play,
  Play as PlayIcon,
  Pause,
  Pause as PauseIcon,
  Volume,
  Volume as VolumeIcon,
  Mute,
  Mute as MuteIcon,
  Music,
  Music as MusicIcon,
  Headphones,
  Headphones as HeadphonesIcon,
  Film,
  Film as FilmIcon,
  Camera,
  Camera as CameraIcon,
  Mic,
  Mic as MicIcon,
  Clock,
  Clock as ClockIcon,
  Timer,
  Timer as TimerIcon,
  Loading,
  Loading as LoadingIcon,
  Spinner,
  Spinner as SpinnerIcon,
  Sun,
  Sun as SunIcon,
  Moon,
  Moon as MoonIcon,
  Globe,
  Globe as GlobeIcon,
  Sidebar,
  Sidebar as SidebarIcon,
  PanelLeft,
  PanelLeft as PanelLeftIcon,
  PanelRight,
  PanelRight as PanelRightIcon,
  Maximize,
  Maximize as MaximizeIcon,
  Minimize,
  Minimize as MinimizeIcon,
  Fullscreen,
  Fullscreen as FullscreenIcon,
  Wifi,
  Wifi as WifiIcon,
  Battery,
  Battery as BatteryIcon,
  CalendarCheck,
  CalendarCheck as CalendarCheckIcon,
  Phone,
  Phone as PhoneIcon,
  Reply,
  Reply as ReplyIcon,
  Forward,
  Forward as ForwardIcon,
  ThumbsUp,
  ThumbsUp as ThumbsUpIcon,
  ThumbsDown,
  ThumbsDown as ThumbsDownIcon,
  File,
  File as FileIcon,
  FilePlus,
  FilePlus as FilePlusIcon,
  Upload,
  Upload as UploadIcon,
  Cart,
  Cart as CartIcon,
  ShoppingBag,
  ShoppingBag as ShoppingBagIcon,
  CreditCard,
  CreditCard as CreditCardIcon,
  Gift,
  Gift as GiftIcon,
  Tag,
  Tag as TagIcon,
  Percent,
  Percent as PercentIcon,
  X as Close,
  X as CloseIcon,
};
