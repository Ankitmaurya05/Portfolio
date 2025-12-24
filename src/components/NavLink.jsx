import { NavLink as RouterNavLink } from "react-router-dom";

const NavLink = ({ className = "", activeClassName = "", pendingClassName = "", to, ...props }) => {
  return (
    <RouterNavLink
      to={to}      {...props}
      className={({ isActive, isPending }) => {
        let classes = className;

        if (isActive && activeClassName) {
          classes += ` ${activeClassName}`;
        }

        if (isPending && pendingClassName) {
          classes += ` ${pendingClassName}`;
        }

        return classes.trim();
      }}
    />
  );
};

export { NavLink };
