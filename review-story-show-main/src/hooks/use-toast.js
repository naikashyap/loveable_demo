// use-toast.js

import * as React from "react";

// REMOVED: import type { ToastActionElement, ToastProps } from "@/components/ui/toast";

const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 1000000;

// REMOVED: type ToasterToast = ToastProps & { ... }
// This structure is preserved via comments/JS objects where needed.

const actionTypes = {
  ADD_TOAST: "ADD_TOAST",
  UPDATE_TOAST: "UPDATE_TOAST",
  DISMISS_TOAST: "DISMISS_TOAST",
  REMOVE_TOAST: "REMOVE_TOAST",
}; // Removed as const

let count = 0;

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return count.toString();
}

// REMOVED: type ActionType = typeof actionTypes;
// REMOVED: type Action = | { ... }

// REMOVED: interface State { toasts: ToasterToast[]; }

const toastTimeouts = new Map(); // Removed type annotation for Map

const addToRemoveQueue = (toastId) => {
  if (toastTimeouts.has(toastId)) {
    return;
  }

  // Removed explicit ReturnType<typeof setTimeout> type
  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId);
    dispatch({
      type: actionTypes.REMOVE_TOAST, // Used actionTypes object directly
      toastId: toastId,
    });
  }, TOAST_REMOVE_DELAY);

  toastTimeouts.set(toastId, timeout);
};

// Removed type annotations for state and action
export const reducer = (state, action) => {
  switch (action.type) {
    case actionTypes.ADD_TOAST: // Used actionTypes object directly
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      };

    case actionTypes.UPDATE_TOAST: // Used actionTypes object directly
      return {
        ...state,
        toasts: state.toasts.map((t) => (t.id === action.toast.id ? { ...t, ...action.toast } : t)),
      };

    case actionTypes.DISMISS_TOAST: { // Used actionTypes object directly
      const { toastId } = action;

      // ! Side effects ! - This could be extracted into a dismissToast() action,
      // but I'll keep it here for simplicity
      if (toastId) {
        addToRemoveQueue(toastId);
      } else {
        state.toasts.forEach((toast) => {
          addToRemoveQueue(toast.id);
        });
      }

      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === toastId || toastId === undefined
            ? {
                ...t,
                open: false,
              }
            : t,
        ),
      };
    }
    case actionTypes.REMOVE_TOAST: // Used actionTypes object directly
      if (action.toastId === undefined) {
        return {
          ...state,
          toasts: [],
        };
      }
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      };
  }
};

// Removed type annotation for Array
const listeners = [];

// Removed type annotation for State
let memoryState = { toasts: [] };

// Removed type annotation for action
function dispatch(action) {
  memoryState = reducer(memoryState, action);
  // Removed type annotation for listener
  listeners.forEach((listener) => {
    listener(memoryState);
  });
}

// REMOVED: type Toast = Omit<ToasterToast, "id">;

// Removed type annotation for props
function toast({ ...props }) {
  const id = genId();

  // Removed type annotation for props
  const update = (props) =>
    dispatch({
      type: actionTypes.UPDATE_TOAST, // Used actionTypes object directly
      toast: { ...props, id },
    });
  const dismiss = () => dispatch({ type: actionTypes.DISMISS_TOAST, toastId: id }); // Used actionTypes object directly

  dispatch({
    type: actionTypes.ADD_TOAST, // Used actionTypes object directly
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss();
      },
    },
  });

  return {
    id: id,
    dismiss,
    update,
  };
}

function useToast() {
  // Removed type annotation for State
  const [state, setState] = React.useState(memoryState);

  React.useEffect(() => {
    listeners.push(setState);
    return () => {
      const index = listeners.indexOf(setState);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    };
  // Removed dependency on [state] as this usually causes infinite loops
  }, []); 

  return {
    ...state,
    toast,
    dismiss: (toastId) => dispatch({ type: actionTypes.DISMISS_TOAST, toastId }), // Used actionTypes object directly
  };
}

export { useToast, toast };