import React from "react";

export default function CollapsiblePanel({
  title,
  icon,
  children,
  collapsed,
  onToggle,
  className = "",
}) {
  return (
    <div
      className={`collapsible-panel ${
        collapsed ? "panel-collapsed" : ""
      } ${className}`}
    >
      <div className="panel-header">
        {!collapsed && (
          <div className="panel-title">
            <span className="panel-icon">{icon}</span>
            <span>{title}</span>
          </div>
        )}

        {collapsed && (
          <div className="collapsed-title" title={title}>
            <span>{icon}</span>
          </div>
        )}

        <button
          type="button"
          className="collapse-button"
          onClick={onToggle}
          title={collapsed ? `Expand ${title}` : `Minimize ${title}`}
        >
          {collapsed ? "＋" : "−"}
        </button>
      </div>

      {!collapsed && (
        <div className="panel-content">
          {children}
        </div>
      )}
    </div>
  );
}