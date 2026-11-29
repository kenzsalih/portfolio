/**
 * The home page and the Side Quests page share one layout and slide between each other.
 * When a nav link asks to go back home to a section (e.g. "#work"), it leaves the target
 * here so the slider can land on that section instead of the top of the page.
 */
export const SIDE_QUESTS_PATH = "/side-quests";

export const isSlidePath = (pathname: string | null) => pathname === "/" || pathname === SIDE_QUESTS_PATH;

let pendingTarget: string | null = null;

export function setPendingTarget(target: string | null) {
  pendingTarget = target;
}

export function takePendingTarget() {
  const target = pendingTarget;
  pendingTarget = null;
  return target;
}
