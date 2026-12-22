/**
 * NiT Cover Sheet — Application Logic
 * Supports all 11 NiT B.Tech R23 departments × 8 semesters (88 semesters).
 * Syllabus data loaded from syllabus-data.js (extracted from Syllabus/R_23/*.pdf).
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'nit_r23_cover_v6';
  var FIXED_BATCH_YEAR = '2024-2028';
  var DEFAULT_ZOOM = 0.51;

  var DATA = window.NIT_SYLLABUS || { departments: [], courses: {} };
  var DEPT_MAP = {};
  DATA.departments.forEach(function (d) {
    DEPT_MAP[d.code] = d;
  });

  var DEFAULT_STATE = {
    deptKey: '',          // 'CSE' | 'ECE' | 'IT' | 'EE' | 'CE' | 'ME' | 'ECS' | 'CST' | 'CSBS' | 'AIML' | 'DS' | ''
    deptCoverLabel: '',   // printed after DEPARTMENT: (editable override)
    semester: '',         // '1'..'8' | ''
    subjectIndex: -1,     // index within current dept+semester array (handles duplicate PDF codes cleanly)
    name: '',
    section: '',
    rollNumber: '',
    customFileName: ''
  };

  var state = loadState();
  var manualFileName = Boolean(state.customFileName);
  var zoomMode = 'manual';
  var currentScale = DEFAULT_ZOOM;
  var toastTimer = null;
  var btnConfirmTimer = null;
  var resizeTimer = null;
  var zoomAnimTimer = null;

  // DOM References
  var elWorkspace = document.querySelector('.workspace');
  var elTopbarMeta = document.getElementById('topbarMeta');
  var elDeptGroup = document.getElementById('deptGroup');
  var elDeptSelect = document.getElementById('departmentSelect');
  var elDeptInput = document.getElementById('department');
  var elSemester = document.getElementById('semester');
  var elSubjectSelect = document.getElementById('subjectSelect');
  var elName = document.getElementById('studentName');
  var elSection = document.getElementById('section');
  var elRoll = document.getElementById('rollNumber');
  var elFileName = document.getElementById('fileNameInput');
  var elBtnAutoName = document.getElementById('btnAutoName');
  var elBtnGenerate = document.getElementById('btnGenerate');
  var elBtnGenerateLabel = document.getElementById('btnGenerateLabel');
  var elBtnGenerateIcon = document.getElementById('btnGenerateIcon');
  var elBtnDownloadAll = document.getElementById('btnDownloadAll');
  var elForm = document.getElementById('coverForm');
  var elSaveIndicator = document.getElementById('saveIndicator');
  var elReadyIndicator = document.getElementById('readyIndicator');
  var elToast = document.getElementById('toast');

  // Preview DOM
  var elCanvasScroll = document.getElementById('canvasScroll');
  var elSheetStage = document.getElementById('sheetStage');
  var elSheet = document.getElementById('a4Sheet');
  var elZoomLabel = document.getElementById('zoomLabel');
  var elPrevSubject = document.getElementById('prevSubject');
  var elPrevCode = document.getElementById('prevCode');
  var elPrevName = document.getElementById('prevName');
  var elPrevNameLine = document.getElementById('prevNameLine');
  var elPrevDept = document.getElementById('prevDept');
  var elPrevDeptLine = document.getElementById('prevDeptLine');
  var elPrevSection = document.getElementById('prevSection');
  var elPrevRoll = document.getElementById('prevRoll');
  var elPrevSemNum = document.getElementById('prevSemNum');
  var elPrevSemSup = document.getElementById('prevSemSup');
  var elPrevYear = document.getElementById('prevYear');

  // Error DOM
  var elDeptErr = document.getElementById('deptError');
  var elSemesterErr = document.getElementById('semesterError');
  var elSubjectErr = document.getElementById('subjectError');
  var elNameErr = document.getElementById('nameError');
  var elSectionErr = document.getElementById('sectionError');
  var elRollErr = document.getElementById('rollError');

  var ICON_DOWNLOAD = '<path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" />';
  var ICON_CHECK = '<path d="M20 6 9 17l-5-5" />';
  var globalSyncSelects = Boolean(window.NITCustomSelect);

  function pulseEl(el) {
    if (!el) return;
    el.classList.remove('ink-pulse');
    void el.offsetWidth;
    el.classList.add('ink-pulse');
  }

  function getSubjects(deptKey, sem) {
    if (!deptKey || !sem) return null;
    var deptCourses = DATA.courses[deptKey];
    if (!deptCourses) return null;
    return deptCourses[String(sem)] || null;
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return Object.assign({}, DEFAULT_STATE);
      var parsed = JSON.parse(raw);
      var merged = Object.assign({}, DEFAULT_STATE, {
        deptKey: (parsed.deptKey && DEPT_MAP[parsed.deptKey]) ? parsed.deptKey : '',
        deptCoverLabel: parsed.deptCoverLabel || '',
        semester: (parsed.semester && /^[1-8]$/.test(String(parsed.semester))) ? String(parsed.semester) : '',
        subjectIndex: typeof parsed.subjectIndex === 'number' ? parsed.subjectIndex : -1,
        name: parsed.name || '',
        section: (String(parsed.section || '').toUpperCase() === 'X' || String(parsed.section || '').toUpperCase() === 'Y')
          ? String(parsed.section).toUpperCase() : '',
        rollNumber: parsed.rollNumber || '',
        customFileName: parsed.customFileName || ''
      });
      var list = getSubjects(merged.deptKey, merged.semester);
      if (!list || merged.subjectIndex < 0 || merged.subjectIndex >= list.length) {
        merged.subjectIndex = list ? 0 : -1;
      }
      return merged;
    } catch (e) {
      return Object.assign({}, DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      elSaveIndicator.textContent = 'Saved';
      elSaveIndicator.classList.add('is-saved');
      clearTimeout(saveState._t);
      saveState._t = setTimeout(function () {
        elSaveIndicator.textContent = 'Saved locally';
        elSaveIndicator.classList.remove('is-saved');
      }, 1400);
    } catch (e) {
      // Storage unavailable
    }
  }

  function getSelectedSubject() {
    var list = getSubjects(state.deptKey, state.semester);
    if (!list || state.subjectIndex < 0 || state.subjectIndex >= list.length) return null;
    return list[state.subjectIndex];
  }

  function toTitleCase(word) {
    if (!word) return '';
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }

  function deriveSlug(subj) {
    if (subj.slug) return subj.slug;
    return String(subj.name || 'Lab')
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .split(/\s+/)
      .filter(Boolean)
      .map(toTitleCase)
      .join('')
      .slice(0, 24);
  }

  function buildDefaultFileName(subj) {
    var cleanName = String(state.name || '').trim();
    var firstWord = cleanName ? cleanName.split(/\s+/)[0] : '';
    var safeFirst = firstWord.replace(/[^a-zA-Z0-9]/g, '');
    var userPart = safeFirst ? toTitleCase(safeFirst) : 'Student';
    var slug = subj ? deriveSlug(subj) : 'LabCover';
    return slug + '_' + userPart;
  }

  function sanitizeFileName(raw) {
    return String(raw || '')
      .trim()
      .replace(/\.pdf$/i, '')
      .replace(/[<>:"/\\|?*\x00-\x1F]/g, '')
      .replace(/\s+/g, '_')
      .slice(0, 80);
  }

  function showToast(msg) {
    elToast.textContent = msg;
    elToast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      elToast.hidden = true;
    }, 2800);
  }

  function flashDownloadButton(label) {
    elBtnGenerate.classList.add('is-success');
    elBtnGenerateIcon.innerHTML = ICON_CHECK;
    elBtnGenerateLabel.textContent = label;
    clearTimeout(btnConfirmTimer);
    btnConfirmTimer = setTimeout(function () {
      elBtnGenerate.classList.remove('is-success');
      elBtnGenerateIcon.innerHTML = ICON_DOWNLOAD;
      elBtnGenerateLabel.textContent = 'Save & Download PDF';
    }, 1800);
  }

  function renderSubjectDropdown() {
    var list = getSubjects(state.deptKey, state.semester);
    elSubjectSelect.innerHTML = '';

    if (!list) {
      var msg = 'Select department & semester';
      if (state.deptKey && !state.semester) msg = 'Select semester first';
      else if (!state.deptKey && state.semester) msg = 'Select department first';
      var optEmpty = document.createElement('option');
      optEmpty.value = '';
      optEmpty.textContent = msg;
      elSubjectSelect.appendChild(optEmpty);
      elSubjectSelect.disabled = true;
      state.subjectIndex = -1;
      if (globalSyncSelects) window.NITCustomSelect.sync(elSubjectSelect);
      updateMetaLabels(0);
      return;
    }

    elSubjectSelect.disabled = false;
    list.forEach(function (subj, idx) {
      var opt = document.createElement('option');
      opt.value = String(idx);
      opt.textContent = subj.code + ' — ' + subj.name;
      elSubjectSelect.appendChild(opt);
    });

    if (state.subjectIndex < 0 || state.subjectIndex >= list.length) {
      state.subjectIndex = 0;
    }
    elSubjectSelect.value = String(state.subjectIndex);
    if (globalSyncSelects) window.NITCustomSelect.sync(elSubjectSelect);
    updateMetaLabels(list.length);
  }

  function isReadyToExport() {
    return Boolean(
      state.deptKey &&
      String(state.deptCoverLabel || '').trim() &&
      state.semester &&
      getSelectedSubject() &&
      String(state.name || '').trim() &&
      (state.section === 'X' || state.section === 'Y') &&
      String(state.rollNumber || '').trim()
    );
  }

  function updateMetaLabels(count) {
    var deptLabel = String(state.deptCoverLabel || state.deptKey || '').trim().toUpperCase();
    var programLabel = deptLabel ? ('B.Tech ' + deptLabel) : 'B.Tech';
    if (!state.semester) {
      elTopbarMeta.textContent = programLabel + ' · R23';
    } else {
      var semInfo = window.NITPdfGenerator.getOrdinal(state.semester);
      elTopbarMeta.textContent = programLabel + ' · R23 · ' + semInfo.num + semInfo.sup.toLowerCase() + ' Sem';
    }

    if (count > 0) {
      elBtnDownloadAll.textContent = 'All ' + count + ' (' + count + '-Page PDF)';
      elBtnDownloadAll.disabled = false;
    } else {
      elBtnDownloadAll.textContent = 'All Labs (PDF)';
      elBtnDownloadAll.disabled = true;
    }

    if (isReadyToExport()) {
      elReadyIndicator.textContent = 'Ready to export';
      elReadyIndicator.classList.add('is-ready');
    } else {
      elReadyIndicator.textContent = 'A4 · 210 × 297 mm';
      elReadyIndicator.classList.remove('is-ready');
    }
  }

  function updateFileNameField() {
    var subj = getSelectedSubject();
    if (!manualFileName) {
      elFileName.value = buildDefaultFileName(subj);
      elBtnAutoName.hidden = true;
    } else {
      elBtnAutoName.hidden = false;
    }
  }

  function syncInputsFromState() {
    elDeptSelect.value = state.deptKey;
    elDeptInput.value = state.deptCoverLabel;
    elSemester.value = state.semester;
    renderSubjectDropdown();
    elName.value = state.name;
    elSection.value = state.section;
    elRoll.value = state.rollNumber;
    if (manualFileName) {
      elFileName.value = state.customFileName;
      elBtnAutoName.hidden = false;
    } else {
      updateFileNameField();
    }
    if (globalSyncSelects) window.NITCustomSelect.syncAll();
  }

  function updatePreview() {
    var subj = getSelectedSubject();

    // Subject & Paper Code (always full official syllabus name)
    if (subj) {
      var fullTitle = subj.name.toUpperCase();
      elPrevSubject.textContent = fullTitle;
      elPrevSubject.classList.remove('is-placeholder');
      if (fullTitle.length > 42) {
        elPrevSubject.style.fontSize = '15.5pt';
      } else if (fullTitle.length > 34) {
        elPrevSubject.style.fontSize = '17.2pt';
      } else if (fullTitle.length > 26) {
        elPrevSubject.style.fontSize = '19.5pt';
      } else if (fullTitle.length > 20) {
        elPrevSubject.style.fontSize = '21pt';
      } else {
        elPrevSubject.style.fontSize = '21.96pt';
      }
      elPrevCode.textContent = 'PAPER CODE: ' + subj.code;
      elPrevCode.classList.remove('is-placeholder');
    } else {
      elPrevSubject.textContent = 'XX LAB';
      elPrevSubject.style.fontSize = '21.96pt';
      elPrevSubject.classList.add('is-placeholder');
      elPrevCode.textContent = 'PAPER CODE: CTXXX';
      elPrevCode.classList.add('is-placeholder');
    }

    // Name
    var nameVal = String(state.name || '').trim().toUpperCase();
    if (nameVal) {
      elPrevName.textContent = nameVal;
      elPrevName.classList.remove('is-placeholder');
    } else {
      elPrevName.textContent = 'XXXX XXXXXXX';
      elPrevName.classList.add('is-placeholder');
    }
    var nameLen = ('NAME: ' + (nameVal || 'XXXX XXXXXXX')).length;
    var nameScale = 0.5976;
    if (nameLen > 32) nameScale = Math.max(0.40, 0.5976 * (32 / nameLen));
    elPrevNameLine.style.transform = 'scaleX(' + nameScale.toFixed(4) + ')';

    // Department (auto-condense gently if longer label like CSE (AI & ML))
    var deptVal = String(state.deptCoverLabel || '').trim().toUpperCase();
    if (deptVal) {
      elPrevDept.textContent = deptVal;
      elPrevDept.classList.remove('is-placeholder');
    } else {
      elPrevDept.textContent = 'XXX';
      elPrevDept.classList.add('is-placeholder');
    }
    var deptLen = ('DEPARTMENT: ' + (deptVal || 'XXX')).length;
    var deptScale = 0.6463;
    if (deptLen > 24) deptScale = Math.max(0.42, 0.6463 * (24 / deptLen));
    elPrevDeptLine.style.transform = 'scaleX(' + deptScale.toFixed(4) + ')';

    // Section
    var secVal = String(state.section || '').trim().toUpperCase();
    if (secVal) {
      elPrevSection.textContent = secVal;
      elPrevSection.classList.remove('is-placeholder');
    } else {
      elPrevSection.textContent = 'X';
      elPrevSection.classList.add('is-placeholder');
    }

    // Roll Number (preserves leading zeros)
    var rollVal = String(state.rollNumber || '').trim().toUpperCase();
    if (rollVal) {
      elPrevRoll.textContent = rollVal;
      elPrevRoll.classList.remove('is-placeholder');
    } else {
      elPrevRoll.textContent = 'XX';
      elPrevRoll.classList.add('is-placeholder');
    }

    // Semester
    if (state.semester) {
      var semInfo = window.NITPdfGenerator.getOrdinal(state.semester);
      elPrevSemNum.textContent = semInfo.num;
      elPrevSemSup.textContent = semInfo.sup;
      elPrevSemNum.classList.remove('is-placeholder');
      elPrevSemSup.classList.remove('is-placeholder');
    } else {
      elPrevSemNum.textContent = 'X';
      elPrevSemSup.textContent = 'TH';
      elPrevSemNum.classList.add('is-placeholder');
      elPrevSemSup.classList.add('is-placeholder');
    }

    // Fixed Batch / Year
    elPrevYear.textContent = FIXED_BATCH_YEAR;

    var list = getSubjects(state.deptKey, state.semester);
    updateMetaLabels(list ? list.length : 0);
  }

  function clearError(errEl, inputEl) {
    if (errEl) {
      errEl.textContent = '';
      errEl.hidden = true;
    }
    if (inputEl) inputEl.classList.remove('is-invalid');
    if (globalSyncSelects && inputEl && inputEl.tagName === 'SELECT') window.NITCustomSelect.sync(inputEl);
  }

  function setError(errEl, inputEl, message) {
    if (errEl) {
      errEl.textContent = message;
      errEl.hidden = false;
    }
    if (inputEl) inputEl.classList.add('is-invalid');
    if (globalSyncSelects && inputEl && inputEl.tagName === 'SELECT') window.NITCustomSelect.sync(inputEl);
  }

  function validateForm() {
    var firstBad = null;
    var ok = true;

    clearError(elDeptErr, elDeptGroup);
    clearError(elSemesterErr, elSemester);
    clearError(elSubjectErr, elSubjectSelect);
    clearError(elNameErr, elName);
    clearError(elSectionErr, elSection);
    clearError(elRollErr, elRoll);

    if (!state.deptKey || !String(state.deptCoverLabel || '').trim()) {
      setError(elDeptErr, elDeptGroup, 'Select your Department.');
      firstBad = firstBad || elDeptSelect;
      ok = false;
    }
    if (!state.semester) {
      setError(elSemesterErr, elSemester, 'Select your Semester.');
      firstBad = firstBad || elSemester;
      ok = false;
    } else if (!getSelectedSubject()) {
      setError(elSubjectErr, elSubjectSelect, 'Select a lab subject.');
      firstBad = firstBad || elSubjectSelect;
      ok = false;
    }
    if (!String(state.name || '').trim()) {
      setError(elNameErr, elName, 'Type your Full Name.');
      firstBad = firstBad || elName;
      ok = false;
    }
    if (state.section !== 'X' && state.section !== 'Y') {
      setError(elSectionErr, elSection, 'Select section X or Y.');
      firstBad = firstBad || elSection;
      ok = false;
    }
    if (!String(state.rollNumber || '').trim()) {
      setError(elRollErr, elRoll, 'Type your Roll Number.');
      firstBad = firstBad || elRoll;
      ok = false;
    }

    if (!ok) {
      if (window.innerWidth <= 960) setMobileView('form');
      if (firstBad) {
        if (globalSyncSelects && firstBad.tagName === 'SELECT') window.NITCustomSelect.focus(firstBad);
        else firstBad.focus();
      }
    }
    return ok;
  }

  function buildCoverPayload(subj) {
    return {
      subjectTitle: subj.name.toUpperCase(),
      paperCode: subj.code,
      name: String(state.name || '').trim().toUpperCase(),
      department: String(state.deptCoverLabel || state.deptKey).trim().toUpperCase(),
      section: String(state.section || '').trim().toUpperCase(),
      rollNumber: String(state.rollNumber || '').trim().toUpperCase(),
      semester: String(state.semester).trim(),
      academicYear: FIXED_BATCH_YEAR
    };
  }

  function handleDownloadSingle() {
    if (!validateForm()) return;
    var subj = getSelectedSubject();
    var baseName = sanitizeFileName(elFileName.value) || buildDefaultFileName(subj);
    var fileName = baseName + '.pdf';
    try {
      window.NITPdfGenerator.downloadPdf([buildCoverPayload(subj)], fileName);
      flashDownloadButton('Downloaded ' + fileName);
      showToast('Saved ' + fileName);
    } catch (err) {
      console.error(err);
      showToast('Could not generate PDF.');
    }
  }

  function handleDownloadAll() {
    if (!validateForm()) return;
    var list = getSubjects(state.deptKey, state.semester);
    var semInfo = window.NITPdfGenerator.getOrdinal(state.semester);
    var cleanName = String(state.name || '').trim();
    var firstWord = cleanName ? cleanName.split(/\s+/)[0].replace(/[^a-zA-Z0-9]/g, '') : '';
    var userPart = firstWord ? toTitleCase(firstWord) : 'Student';
    var semLabel = semInfo.num + semInfo.sup.toLowerCase();
    var fileName = 'All' + semLabel + 'Sem_' + state.deptKey + '_' + userPart + '.pdf';
    try {
      var pages = list.map(function (s) { return buildCoverPayload(s); });
      window.NITPdfGenerator.downloadPdf(pages, fileName);
      showToast('Saved ' + list.length + '-page PDF: ' + fileName);
    } catch (err) {
      console.error(err);
      showToast('Could not generate combined PDF.');
    }
  }

  function handleReset() {
    state.deptKey = '';
    state.deptCoverLabel = '';
    state.semester = '';
    state.subjectIndex = -1;
    state.name = '';
    state.section = '';
    state.rollNumber = '';
    state.customFileName = '';
    manualFileName = false;
    clearError(elDeptErr, elDeptGroup);
    clearError(elSemesterErr, elSemester);
    clearError(elSubjectErr, elSubjectSelect);
    clearError(elNameErr, elName);
    clearError(elSectionErr, elSection);
    clearError(elRollErr, elRoll);
    syncInputsFromState();
    updatePreview();
    saveState();
    elDeptSelect.focus();
    showToast('Cleared all details');
  }

  // Smooth Zoom & Fit Scaling (1pt = 96/72 px)
  var SHEET_PX_W = 595.56 * (96 / 72);
  var SHEET_PX_H = 842.04 * (96 / 72);

  function applyZoom(scale, instant) {
    clearTimeout(zoomAnimTimer);
    if (instant) {
      elSheetStage.classList.remove('is-zooming');
    } else {
      elSheetStage.classList.add('is-zooming');
      zoomAnimTimer = setTimeout(function () {
        elSheetStage.classList.remove('is-zooming');
      }, 260);
    }
    currentScale = Math.max(0.35, Math.min(1.5, scale));
    elSheet.style.transform = 'scale(' + currentScale + ')';
    elSheetStage.style.width = Math.round(SHEET_PX_W * currentScale) + 'px';
    elSheetStage.style.height = Math.round(SHEET_PX_H * currentScale) + 'px';
    elZoomLabel.textContent = Math.round(currentScale * 100) + '%';
  }

  function fitSheet(instant) {
    var rect = elCanvasScroll.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    var availW = rect.width - 72;
    var availH = rect.height - 102;
    var scale = Math.min(availW / SHEET_PX_W, availH / SHEET_PX_H, 1.0);
    applyZoom(scale, instant);
  }

  function setMobileView(view) {
    elWorkspace.dataset.activeView = view;
    document.querySelectorAll('.mobile-tab').forEach(function (tab) {
      var active = tab.dataset.view === view;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    if (view === 'preview') requestAnimationFrame(function () { fitSheet(true); });
  }

  // Event Bindings
  elForm.addEventListener('submit', function (e) {
    e.preventDefault();
    handleDownloadSingle();
  });

  document.getElementById('btnDownloadTop').addEventListener('click', handleDownloadSingle);
  elBtnDownloadAll.addEventListener('click', handleDownloadAll);
  document.getElementById('btnReset').addEventListener('click', handleReset);

  elDeptSelect.addEventListener('change', function () {
    state.deptKey = elDeptSelect.value;
    var meta = DEPT_MAP[state.deptKey];
    state.deptCoverLabel = meta ? (meta.coverCode || meta.code) : '';
    elDeptInput.value = state.deptCoverLabel;
    if (state.deptKey) clearError(elDeptErr, elDeptGroup);

    var list = getSubjects(state.deptKey, state.semester);
    state.subjectIndex = list ? 0 : -1;
    renderSubjectDropdown();
    updateFileNameField();
    updatePreview();
    pulseEl(elPrevDept);
    pulseEl(elPrevSubject);
    pulseEl(elPrevCode);
    saveState();
  });

  elDeptInput.addEventListener('input', function () {
    state.deptCoverLabel = elDeptInput.value.toUpperCase();
    if (state.deptCoverLabel.trim() && state.deptKey) clearError(elDeptErr, elDeptGroup);
    updatePreview();
    saveState();
  });

  elSemester.addEventListener('change', function () {
    state.semester = elSemester.value;
    var list = getSubjects(state.deptKey, state.semester);
    state.subjectIndex = list ? 0 : -1;
    if (state.semester) clearError(elSemesterErr, elSemester);
    renderSubjectDropdown();
    updateFileNameField();
    updatePreview();
    pulseEl(elPrevSemNum);
    pulseEl(elPrevSemSup);
    pulseEl(elPrevSubject);
    pulseEl(elPrevCode);
    saveState();
  });

  elSubjectSelect.addEventListener('change', function () {
    var val = elSubjectSelect.value;
    state.subjectIndex = val === '' ? -1 : parseInt(val, 10);
    if (state.subjectIndex >= 0) clearError(elSubjectErr, elSubjectSelect);
    updateFileNameField();
    updatePreview();
    pulseEl(elPrevSubject);
    pulseEl(elPrevCode);
    saveState();
  });

  elName.addEventListener('input', function () {
    state.name = elName.value;
    if (state.name.trim()) clearError(elNameErr, elName);
    updateFileNameField();
    updatePreview();
    saveState();
  });

  elSection.addEventListener('change', function () {
    state.section = elSection.value;
    if (state.section === 'X' || state.section === 'Y') clearError(elSectionErr, elSection);
    updatePreview();
    saveState();
  });

  elRoll.addEventListener('input', function () {
    state.rollNumber = elRoll.value.toUpperCase();
    if (state.rollNumber.trim()) clearError(elRollErr, elRoll);
    updatePreview();
    saveState();
  });

  elFileName.addEventListener('input', function () {
    manualFileName = true;
    state.customFileName = elFileName.value;
    elBtnAutoName.hidden = false;
    saveState();
  });

  elBtnAutoName.addEventListener('click', function () {
    manualFileName = false;
    state.customFileName = '';
    updateFileNameField();
    saveState();
  });

  document.getElementById('zoomIn').addEventListener('click', function () {
    zoomMode = 'manual';
    applyZoom(currentScale + 0.1, false);
  });

  document.getElementById('zoomOut').addEventListener('click', function () {
    zoomMode = 'manual';
    applyZoom(currentScale - 0.1, false);
  });

  document.getElementById('zoomFit').addEventListener('click', function () {
    zoomMode = 'fit';
    fitSheet(false);
  });

  document.querySelectorAll('.mobile-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      setMobileView(tab.dataset.view);
    });
  });

  window.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      handleDownloadSingle();
    }
  });

  window.addEventListener('resize', function () {
    if (zoomMode !== 'fit') return;
    clearTimeout(resizeTimer);
    fitSheet(true);
  });

  // Enhance native selects with silky custom animated dropdowns
  if (globalSyncSelects) {
    window.NITCustomSelect.enhanceAll();
  }

  // Initialize cleanly at 51% default zoom
  syncInputsFromState();
  updatePreview();
  applyZoom(DEFAULT_ZOOM, true);
})();
