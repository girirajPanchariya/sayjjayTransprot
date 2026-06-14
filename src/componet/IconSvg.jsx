import React from "react";

const aliases = {
  arrowUp: "chevron-up",
  basket: "shopping-bag",
  building: "settings-2",
  cart: "shopping-cart",
  document: "file-check",
  flask: "flask-conical",
  location: "map-pin",
  message: "message-square",
  screen: "cpu",
  shield: "shield-check",
  warehouse: "package",
};

const IconSvg = ({
  name = "package",
  className = "icon-line",
  ariaHidden = true,
  label,
}) => {
  const rawName = String(name);

  const normalizedName = rawName
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Za-z])([0-9])/g, "$1-$2")
    .replace(/[^a-zA-Z0-9-]/g, "")
    .toLowerCase()
    .replace(/^-/, "");

  const iconName =
    aliases[rawName] ||
    aliases[normalizedName] ||
    normalizedName ||
    "package";

  const style = {
    "--icon-url": `url("/icons/${iconName}.svg")`,
  };

  if (ariaHidden) {
    return (
      <span
        className={className}
        style={style}
        data-icon={iconName}
        aria-hidden="true"
      />
    );
  }

  return (
    <span
      className={className}
      style={style}
      data-icon={iconName}
      role="img"
      aria-label={label || iconName.replace(/-/g, " ")}
    />
  );
};

export default IconSvg;