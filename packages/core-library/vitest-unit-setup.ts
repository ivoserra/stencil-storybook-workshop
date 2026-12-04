/// <reference lib="dom" />
const popoverOpen = new WeakSet<HTMLElement>();

const ul = document.createElement('ul');

const ulPrototype = Object.getPrototypeOf(ul) as {
  matches: (selector: string) => boolean;
  showPopover: () => void;
  hidePopover: () => void;
};

const originalMatches = ulPrototype.matches;

ulPrototype.matches = function (
  this: HTMLElement,
  selector: string,
): boolean {
  if (selector === ':popover-open') {
    return popoverOpen.has(this);
  }

  return originalMatches.call(this, selector);
};

ulPrototype.showPopover = function (this: HTMLElement): void {
  popoverOpen.add(this);
};

ulPrototype.hidePopover = function (this: HTMLElement): void {
  popoverOpen.delete(this);
};
