/**
 * Bespoke Animated Custom Select Component
 * Enhances native <select> elements with silky open/close transitions,
 * rotating chevrons, optgroup headers, code badges, keyboard navigation,
 * and automatic viewport flip — while keeping the native <select> synced.
 */
(function (global) {
  'use strict';

  var instances = new Map();
  var openInstance = null;

  function closeAll(except) {
    if (openInstance && openInstance !== except) {
      openInstance.close();
    }
  }

  document.addEventListener('pointerdown', function (e) {
    if (openInstance && !openInstance.root.contains(e.target)) {
      openInstance.close();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openInstance) {
      var inst = openInstance;
      inst.close();
      inst.trigger.focus();
    }
  });

  function isSubjectSelect(select) {
    return select.id === 'subjectSelect';
  }

  function enhance(select) {
    if (!select || instances.has(select)) return instances.get(select);

    var isInsideDeptGroup = select.classList.contains('dept-select');
    var root = document.createElement('div');
    root.className = 'cselect' + (isInsideDeptGroup ? ' cselect-in-group' : '');

    var trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'cselect-trigger';
    trigger.setAttribute('role', 'combobox');
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    if (select.getAttribute('aria-label')) {
      trigger.setAttribute('aria-label', select.getAttribute('aria-label'));
    }

    var labelSpan = document.createElement('span');
    labelSpan.className = 'cselect-value';

    var arrow = document.createElement('span');
    arrow.className = 'cselect-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.innerHTML =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';

    trigger.appendChild(labelSpan);
    trigger.appendChild(arrow);

    var menu = document.createElement('div');
    menu.className = 'cselect-menu';
    menu.setAttribute('role', 'listbox');
    menu.tabIndex = -1;

    // Wrap native select inside root cleanly (visually hidden, still accessible for forms/focus)
    var parent = select.parentNode;
    parent.insertBefore(root, select);
    root.appendChild(select);
    select.classList.add('cselect-native');
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');

    root.appendChild(trigger);
    root.appendChild(menu);

    var activeIndex = -1;
    var optionButtons = [];

    function renderMenu() {
      menu.innerHTML = '';
      optionButtons = [];
      var useCodeChip = isSubjectSelect(select);

      function addOptionEl(opt) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cselect-option';
        btn.setAttribute('role', 'option');
        btn.dataset.value = opt.value;

        var isSelected = (opt.value === select.value);
        btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        if (isSelected) btn.classList.add('is-selected');
        if (opt.value === '') btn.classList.add('is-placeholder-opt');

        var textWrap = document.createElement('span');
        textWrap.className = 'cselect-opt-main';

        if (useCodeChip && opt.textContent.indexOf(' — ') > 0) {
          var parts = opt.textContent.split(' — ');
          var codeSpan = document.createElement('span');
          codeSpan.className = 'cselect-code';
          codeSpan.textContent = parts[0];
          var nameSpan = document.createElement('span');
          nameSpan.className = 'cselect-opt-text';
          nameSpan.textContent = parts.slice(1).join(' — ');
          textWrap.appendChild(codeSpan);
          textWrap.appendChild(nameSpan);
        } else {
          var plain = document.createElement('span');
          plain.className = 'cselect-opt-text';
          plain.textContent = opt.textContent;
          textWrap.appendChild(plain);
        }

        var check = document.createElement('span');
        check.className = 'cselect-check';
        check.setAttribute('aria-hidden', 'true');
        check.innerHTML =
          '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
          'stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';

        btn.appendChild(textWrap);
        btn.appendChild(check);

        var idx = optionButtons.length;
        btn.addEventListener('click', function () {
          chooseValue(opt.value);
        });
        btn.addEventListener('pointerenter', function () {
          setActiveIndex(idx, false);
        });

        optionButtons.push(btn);
        menu.appendChild(btn);
      }

      Array.prototype.forEach.call(select.children, function (child) {
        if (child.tagName === 'OPTGROUP') {
          var groupLabel = document.createElement('div');
          groupLabel.className = 'cselect-group-label';
          groupLabel.textContent = child.label;
          menu.appendChild(groupLabel);
          Array.prototype.forEach.call(child.children, function (opt) {
            if (opt.tagName === 'OPTION') addOptionEl(opt);
          });
        } else if (child.tagName === 'OPTION') {
          addOptionEl(child);
        }
      });
    }

    function setActiveIndex(idx, scrollIntoView) {
      optionButtons.forEach(function (b, i) {
        b.classList.toggle('is-active', i === idx);
      });
      activeIndex = idx;
      if (scrollIntoView && idx >= 0 && optionButtons[idx]) {
        optionButtons[idx].scrollIntoView({ block: 'nearest' });
      }
    }

    function syncTrigger() {
      var selectedOpt = select.options[select.selectedIndex];
      var text = selectedOpt ? selectedOpt.textContent : '';
      labelSpan.textContent = text;
      var isEmpty = !select.value;
      labelSpan.classList.toggle('is-placeholder', isEmpty);
      trigger.disabled = select.disabled;
      root.classList.toggle('is-disabled', select.disabled);
      root.classList.toggle('is-invalid', select.classList.contains('is-invalid'));
    }

    function chooseValue(val) {
      var changed = (select.value !== val);
      select.value = val;
      syncTrigger();
      close();
      trigger.focus();
      if (changed) {
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }

    function positionMenu() {
      root.classList.remove('drop-up');
      var rect = trigger.getBoundingClientRect();
      var spaceBelow = window.innerHeight - rect.bottom - 14;
      var spaceAbove = rect.top - 14;
      var estHeight = Math.min(menu.scrollHeight || 240, 290);
      if (spaceBelow < estHeight && spaceAbove > spaceBelow) {
        root.classList.add('drop-up');
      }
    }

    function open() {
      if (select.disabled) return;
      closeAll(api);
      renderMenu();
      positionMenu();
      root.classList.add('is-open');
      var parentSection = root.closest('.section');
      if (parentSection) parentSection.classList.add('has-open-select');
      trigger.setAttribute('aria-expanded', 'true');
      openInstance = api;

      var selIdx = optionButtons.findIndex(function (b) {
        return b.dataset.value === select.value;
      });
      setActiveIndex(selIdx >= 0 ? selIdx : 0, true);
    }

    function close() {
      if (!root.classList.contains('is-open')) return;
      root.classList.remove('is-open');
      var parentSection = root.closest('.section');
      if (parentSection) parentSection.classList.remove('has-open-select');
      trigger.setAttribute('aria-expanded', 'false');
      if (openInstance === api) openInstance = null;
    }

    trigger.addEventListener('click', function () {
      if (root.classList.contains('is-open')) close();
      else open();
    });

    trigger.addEventListener('keydown', function (e) {
      if (select.disabled) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!root.classList.contains('is-open')) {
          open();
        } else if (optionButtons.length) {
          setActiveIndex((activeIndex + 1) % optionButtons.length, true);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!root.classList.contains('is-open')) {
          open();
        } else if (optionButtons.length) {
          setActiveIndex((activeIndex - 1 + optionButtons.length) % optionButtons.length, true);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!root.classList.contains('is-open')) {
          open();
        } else if (activeIndex >= 0 && optionButtons[activeIndex]) {
          chooseValue(optionButtons[activeIndex].dataset.value);
        }
      } else if (e.key === 'Tab') {
        close();
      }
    });

    // If code calls nativeSelect.focus() (e.g., validation), focus visible trigger
    select.addEventListener('focus', function () {
      trigger.focus();
    });

    // Keep visible label synced even when native select changes programmatically
    select.addEventListener('change', function () {
      syncTrigger();
    });

    // Keep synced whenever native select updates programmatically
    var api = {
      root: root,
      trigger: trigger,
      sync: function () {
        syncTrigger();
        if (root.classList.contains('is-open')) {
          renderMenu();
        }
      },
      focus: function () {
        trigger.focus();
      },
      close: close
    };

    syncTrigger();
    instances.set(select, api);
    return api;
  }

  function enhanceAll() {
    document.querySelectorAll('select.select').forEach(enhance);
  }

  function sync(select) {
    var api = instances.get(select);
    if (api) api.sync();
  }

  function syncAll() {
    instances.forEach(function (api) {
      api.sync();
    });
  }

  function focus(select) {
    var api = instances.get(select);
    if (api) api.focus();
    else if (select) select.focus();
  }

  global.NITCustomSelect = {
    enhance: enhance,
    enhanceAll: enhanceAll,
    sync: sync,
    syncAll: syncAll,
    focus: focus
  };
})(window);
