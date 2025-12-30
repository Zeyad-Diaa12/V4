/// <reference types="vite/client" />
/// <reference types="react" />
/// <reference types="react-dom" />

// This file ensures JSX types are properly recognized
import "react";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

export {};
