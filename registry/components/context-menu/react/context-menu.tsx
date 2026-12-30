/* eslint-disable react-refresh/only-export-components */
import * as React from "react";
import { useAnchoredPopup, AnchoredPortal } from "../anchored-popup";
import { DropdownMenu, MenuCtx, useMenuKeys } from "../dropdown-menu";
import { isEditable, listenForMenuRequests, placePoint } from "./menuRequests";
import "./context-menu.css";

export interface ContextMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The area that opens the menu. `children` are the menu items. */
  trigger: React.ReactNode;
  /** Name of the menu for screen readers, such as "Actions for report.pdf". */
  label?: string;
}

function ContextMenuRoot({ trigger, label, className = "", onContextMenu, children, ...rest }: ContextMenuProps) {
  const [open, setOpen] = React.useState(false);
  const regionRef = React.useRef<HTMLDivElement>(null);
  const returnTo = React.useRef<HTMLElement | null>(null);

  const close = React.useCallback(() => {
    // Not when an item already moved focus somewhere, such as to a rename field.
    if (popupRef.current?.contains(document.activeElement)) returnTo.current?.focus({ preventScroll: true });
    setOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- popupRef is a ref
  }, []);
  const { anchorRef, popupRef, update } = useAnchoredPopup<HTMLSpanElement, HTMLDivElement>({
    open,
    gap: 0,
    onDismiss: close,
  });
  const onMenuKey = useMenuKeys(popupRef);
  const ctx = React.useMemo(() => ({ close }), [close]);

  React.useEffect(() => listenForMenuRequests(regionRef.current!), []);

  React.useEffect(() => {
    if (!open) return;
    popupRef.current
      ?.querySelector<HTMLElement>('[role^="menuitem"]:not([aria-disabled="true"])')
      ?.focus({ preventScroll: true });
  }, [open, popupRef]);

  return (
    <>
      <div
        ref={regionRef}
        className={["jl-context-menu", className].filter(Boolean).join(" ")}
        onContextMenu={(e) => {
          onContextMenu?.(e);
          if (e.defaultPrevented || isEditable(e.target)) return;
          e.preventDefault();
          if (!open) returnTo.current = document.activeElement as HTMLElement | null;
          placePoint(anchorRef.current!, e.currentTarget, e.clientX, e.clientY);
          setOpen(true);
          update();
        }}
        {...rest}
      >
        {trigger}
        <span className="jl-context-menu__point" ref={anchorRef} aria-hidden="true" />
      </div>
      {open && (
        <MenuCtx.Provider value={ctx}>
          <AnchoredPortal>
            <div
              className="jl-menu__pop"
              role="menu"
              aria-label={label}
              ref={popupRef}
              onContextMenu={(e) => e.preventDefault()}
              onKeyDown={(e) => {
                if (e.key === "Tab") {
                  e.preventDefault();
                  close();
                } else onMenuKey(e);
              }}
            >
              {children}
            </div>
          </AnchoredPortal>
        </MenuCtx.Provider>
      )}
    </>
  );
}

/** The items are the Dropdown Menu ones. */
export const ContextMenu = Object.assign(ContextMenuRoot, {
  Item: DropdownMenu.Item,
  Label: DropdownMenu.Label,
  Separator: DropdownMenu.Separator,
  CheckboxItem: DropdownMenu.CheckboxItem,
  RadioGroup: DropdownMenu.RadioGroup,
  RadioItem: DropdownMenu.RadioItem,
});
