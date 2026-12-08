import Service from "@ember/service";
import RouterService from "@ember/routing/router-service";
//#region src/services/router-scroll.d.ts
interface ScrollPosition {
  x: number;
  y: number;
}
type ScrollMap = Record<string, ScrollPosition>;
interface ScrollController {
  preserveScrollPosition?: unknown;
}
/**
 * The parts of a router transition that this service reads.
 *
 * `router` is the internal router of the transition,
 * which the public `Transition` type does not have.
 */
interface ScrollTransition {
  router: {
    currentRouteInfos?: {
      name?: string;
      /**
       * Not present from Ember 7.5, where routes are attached through route managers.
       */
      route?: {
        controller?: ScrollController;
      };
    }[];
  };
}
declare class RouterScroll extends Service {
  #private;
  router: RouterService;
  get isFastBoot(): boolean;
  key: string | undefined;
  targetElement: string | undefined;
  scrollElement: string;
  isFirstLoad: boolean;
  preserveScrollPosition: boolean;
  scrollWhenAfterRender: boolean;
  get scrollWhenIdle(): boolean;
  set scrollWhenIdle(value: boolean);
  scrollMap: ScrollMap;
  /**
   * Set by tests to stand in for the URL of the current page.
   */
  currentURL?: string;
  /**
   * Defined on the prototype below, so that tests can redefine it.
   */
  readonly position: ScrollPosition;
  init(properties: object | undefined): void;
  willDestroy(): void;
  /**
   * Updates the scroll position
   * it will be a single transition
   */
  updateScrollPosition(transition: ScrollTransition): void;
  _routeWillChange(): void;
  _routeDidChange(transition: ScrollTransition): void;
  unsetFirstLoad(): void;
  update(): void;
  _loadConfig(): void;
}
declare module "@ember/service" {
  interface Registry {
    "router-scroll": RouterScroll;
  }
}
//#endregion
export { ScrollPosition, RouterScroll as default };
//# sourceMappingURL=router-scroll.d.ts.map