const React = require("react");

const motionPropKeys = new Set([
  "initial",
  "animate",
  "exit",
  "transition",
  "whileHover",
  "whileTap",
  "whileInView",
  "whileFocus",
  "whileDrag",
  "viewport",
  "layoutId",
  "layout",
  "layoutRoot",
  "drag",
  "dragConstraints",
  "onAnimationStart",
  "onAnimationComplete",
]);

function resolveMotionStyle(style) {
  if (!style || typeof style !== "object") return style;
  const out = {};
  Object.entries(style).forEach(([key, val]) => {
    if (val && typeof val === "object" && typeof val.get === "function") {
      out[key] = val.get();
    } else {
      out[key] = val;
    }
  });
  return out;
}

function stripMotionProps(props) {
  const next = {};
  Object.entries(props).forEach(([k, v]) => {
    if (!motionPropKeys.has(k)) next[k] = v;
  });
  return next;
}

function makeMotionComponent(tag) {
  return React.forwardRef((props, ref) => {
    const { children, style, ...rest } = props;
    const cleaned = stripMotionProps(rest);
    const mergedStyle = resolveMotionStyle(style);
    return React.createElement(
      tag,
      { ...cleaned, style: mergedStyle, ref },
      children
    );
  });
}

const motion = new Proxy(
  {},
  {
    get: (_, prop) => makeMotionComponent(prop),
  }
);

function motionValue(get) {
  return {
    get,
    on: () => () => {},
    onChange: () => () => {},
  };
}

module.exports = {
  motion,
  AnimatePresence: ({ children }) =>
    React.createElement(React.Fragment, null, children),
  useScroll: () => ({
    scrollYProgress: motionValue(() => 0.5),
  }),
  useTransform: (_progress, _input, output) => {
    const v = Array.isArray(output)
      ? output[Math.max(0, Math.floor((output.length - 1) / 2))]
      : output;
    return motionValue(() => v);
  },
  useMotionValue: (init) => motionValue(() => init),
};
