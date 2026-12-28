// small hyperscript helper: h('button', { class: 'btn', onClick }, 'fire').
export function h(tag, props, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props || {})) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'class') el.className = value;
    else if (key === 'style') Object.assign(el.style, value);
    else if (key === 'dataset') Object.assign(el.dataset, value);
    else if (key.startsWith('on') && typeof value === 'function')
      el.addEventListener(key.slice(2).toLowerCase(), value);
    else if (value === true) el.setAttribute(key, '');
    else el.setAttribute(key, value);
  }
  append(el, children);
  return el;
}

function append(el, children) {
  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false) continue;
    el.append(child instanceof Node ? child : String(child));
  }
}

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** a labelled group of toggle buttons that behaves like a radio group. */
export function segmented({ label, options, value, onChange, name }) {
  const buttons = options.map((option) =>
    h(
      'button',
      {
        type: 'button',
        class: 'segment',
        role: 'radio',
        'aria-checked': String(option.value === value),
        onClick: () => select(option.value),
      },
      option.label,
    ),
  );
  function select(next) {
    options.forEach((option, i) => buttons[i].setAttribute('aria-checked', String(option.value === next)));
    onChange(next);
  }
  return h(
    'div',
    { class: 'field' },
    label && h('span', { class: 'field-label', id: `${name}-label` }, label),
    h('div', { class: 'segmented', role: 'radiogroup', 'aria-labelledby': label ? `${name}-label` : null }, buttons),
  );
}

/**
 * a yes/no question in the game's own style. window.confirm is avoided on
 * purpose: in-app browsers (and some embedded views) silently swallow it.
 */
export function ask(question, { yes, no }) {
  return new Promise((resolve) => {
    const close = (answer) => {
      dialog.close();
      dialog.remove();
      resolve(answer);
    };
    const dialog = h(
      'dialog',
      { class: 'ask', onCancel: (e) => (e.preventDefault(), close(false)) },
      h('p', { class: 'ask-text pixel' }, question),
      h(
        'div',
        { class: 'row-actions' },
        h('button', { class: 'btn btn-primary', type: 'button', onClick: () => close(true) }, yes),
        h('button', { class: 'btn', type: 'button', onClick: () => close(false) }, no),
      ),
    );
    document.body.append(dialog);
    dialog.showModal();
  });
}
