/**
 * Exact zero-dependency PDF 1.4 generator for Narula Institute of Technology
 * lab cover pages. Reproduces exact MediaBox, vector triangle, blue frame,
 * horizontal rule, embedded NIT logo JPEG, embedded Algerian title font,
 * embedded Calibri-Light address font, and condensed bold serif details
 * from the official sample PDFs (DBMSSUBHAM.pdf / SUBHAMAI.pdf / etc.).
 */
(function (global) {
  'use strict';

  var PAGE_W = 595.56;
  var PAGE_H = 842.04;

  // Standard Adobe AFM widths (in 1/1000 em) for Times-Bold (WinAnsi 32..126)
  var TIMES_BOLD_WIDTHS = {
    ' ': 250, '!': 333, '"': 555, '#': 500, '$': 500, '%': 1000, '&': 833, "'": 278,
    '(': 333, ')': 333, '*': 500, '+': 570, ',': 250, '-': 333, '.': 250, '/': 278,
    '0': 500, '1': 500, '2': 500, '3': 500, '4': 500, '5': 500, '6': 500, '7': 500,
    '8': 500, '9': 500, ':': 333, ';': 333, '<': 570, '=': 570, '>': 570, '?': 500,
    '@': 930, 'A': 722, 'B': 667, 'C': 722, 'D': 722, 'E': 667, 'F': 611, 'G': 778,
    'H': 778, 'I': 389, 'J': 500, 'K': 778, 'L': 667, 'M': 944, 'N': 722, 'O': 778,
    'P': 611, 'Q': 778, 'R': 722, 'S': 556, 'T': 667, 'U': 722, 'V': 722, 'W': 1000,
    'X': 722, 'Y': 722, 'Z': 667, '[': 333, '\\': 278, ']': 333, '^': 581, '_': 500,
    '`': 333, 'a': 500, 'b': 556, 'c': 444, 'd': 556, 'e': 444, 'f': 333, 'g': 500,
    'h': 556, 'i': 278, 'j': 333, 'k': 556, 'l': 278, 'm': 833, 'n': 556, 'o': 500,
    'p': 556, 'q': 556, 'r': 444, 's': 389, 't': 333, 'u': 556, 'v': 500, 'w': 722,
    'x': 500, 'y': 500, 'z': 444, '{': 394, '|': 220, '}': 394, '~': 520
  };

  var ADDRESS_LINE = '81, Nilgaunj Road, Jagarata Pally, Deshpriya Nagar, Agarpara, Kolkata, West Bengal 700109';

  function base64ToUint8(b64) {
    var bin = atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) {
      out[i] = bin.charCodeAt(i) & 0xff;
    }
    return out;
  }

  function strToUint8(str) {
    var out = new Uint8Array(str.length);
    for (var i = 0; i < str.length; i++) {
      var code = str.charCodeAt(i);
      out[i] = code <= 255 ? code : 63; // WinAnsi safe fallback '?'
    }
    return out;
  }

  function pdfEscape(str) {
    return String(str)
      .replace(/[^\x20-\x7E]/g, function (ch) {
        return ch === '\u2013' || ch === '\u2014' ? '-' : '';
      })
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');
  }

  function measureTimesBold(text, fontSize, scaleX) {
    var sum = 0;
    for (var i = 0; i < text.length; i++) {
      var w = TIMES_BOLD_WIDTHS[text.charAt(i)];
      sum += (w !== undefined ? w : 550);
    }
    return (sum / 1000) * fontSize * (scaleX === undefined ? 1 : scaleX);
  }

  function measureFontArray(text, fontSize, fontMeta) {
    var sum = 0;
    for (var i = 0; i < text.length; i++) {
      var code = text.charCodeAt(i);
      var idx = code - fontMeta.firstChar;
      var w = (idx >= 0 && idx < fontMeta.widths.length) ? fontMeta.widths[idx] : 500;
      sum += (w || 500);
    }
    return (sum / 1000) * fontSize;
  }

  function n(val) {
    return Number(val).toFixed(3).replace(/\.?0+$/, '') || '0';
  }

  function getOrdinal(semStr) {
    var num = parseInt(String(semStr).replace(/\D/g, ''), 10);
    if (!num) return { num: String(semStr).toUpperCase(), sup: '' };
    var mod100 = num % 100;
    var sup = 'TH';
    if (mod100 < 11 || mod100 > 13) {
      if (num % 10 === 1) sup = 'ST';
      else if (num % 10 === 2) sup = 'ND';
      else if (num % 10 === 3) sup = 'RD';
    }
    return { num: String(num), sup: sup };
  }

  /**
   * Splits a long lab title into at most 2 balanced lines if it exceeds maxWidth.
   */
  function layoutSubjectTitle(rawTitle, maxWidth, fontSize) {
    var title = String(rawTitle || '').trim().toUpperCase().replace(/\s+/g, ' ');
    if (!title) return { lines: ['LAB'], fontSize: fontSize };

    // If it fits on 1 line at default 21.96pt, keep 1 line
    if (measureTimesBold(title, fontSize, 1) <= maxWidth) {
      return { lines: [title], fontSize: fontSize };
    }

    // Try slight gentle size reduction down to 19.5pt to stay on 1 crisp line if close
    var shrunk = fontSize * (maxWidth / measureTimesBold(title, fontSize, 1));
    if (shrunk >= 19.2) {
      return { lines: [title], fontSize: shrunk };
    }

    // Otherwise wrap cleanly onto 2 visually balanced lines at 21.96pt
    var words = title.split(' ');
    if (words.length < 2) {
      return { lines: [title], fontSize: Math.max(15, shrunk) };
    }
    var bestSplit = 1;
    var bestDiff = Infinity;
    for (var i = 1; i < words.length; i++) {
      var l1 = words.slice(0, i).join(' ');
      var l2 = words.slice(i).join(' ');
      var w1 = measureTimesBold(l1, fontSize, 1);
      var w2 = measureTimesBold(l2, fontSize, 1);
      var diff = Math.abs(w1 - w2);
      if (w1 <= maxWidth && w2 <= maxWidth && diff < bestDiff) {
        bestDiff = diff;
        bestSplit = i;
      }
    }
    var line1 = words.slice(0, bestSplit).join(' ');
    var line2 = words.slice(bestSplit).join(' ');
    var widest = Math.max(measureTimesBold(line1, fontSize, 1), measureTimesBold(line2, fontSize, 1));
    var finalSize = widest > maxWidth ? Math.max(16, fontSize * (maxWidth / widest)) : fontSize;
    return { lines: [line1, line2], fontSize: finalSize };
  }

  function buildPageStream(data) {
    var ops = [];
    var subjectText = String(data.subjectTitle || '').trim().toUpperCase();
    var paperCode = String(data.paperCode || '').trim().toUpperCase();
    var studentName = String(data.name || '').trim().toUpperCase();
    var department = String(data.department || 'CST').trim().toUpperCase();
    var section = String(data.section || '').trim().toUpperCase();
    var rollNumber = String(data.rollNumber || '').trim().toUpperCase();
    var semInfo = getOrdinal(data.semester || '6');
    var academicYear = String(data.academicYear || '2024-2028').trim().toUpperCase();

    // 1. White page background safety
    ops.push('1 g');
    ops.push('0 0 ' + n(PAGE_W) + ' ' + n(PAGE_H) + ' re f');

    // 2. NIT Logo (exact coordinates & dimensions from DBMSSUBHAM.pdf)
    ops.push('q');
    ops.push('206.8 645.99 151.1 151.05 re W* n');
    ops.push('151.1 0 0 151.1 206.8 645.99 cm');
    ops.push('/Image15 Do');
    ops.push('Q');

    // 3. NARULA INSTITUTE OF TECHNOLOGY (exact Algerian font, exact sample coords & faux bold stroke)
    var alg = global.TEMPLATE_FONTS && global.TEMPLATE_FONTS.algerian;
    if (alg) {
      ops.push('q');
      ops.push('0 g 0 G');
      ops.push('BT');
      ops.push('/F2 27.96 Tf');
      ops.push('2 Tr 0.79886 w');
      // Exact word positions matching DBMSSUBHAM.pdf stream
      ops.push('0.84252 0 0 1 103.58 605.02 Tm (NARULA) Tj');
      ops.push('0.84252 0 0 1 205.73 605.02 Tm (INSTITUTE) Tj');
      ops.push('0.84252 0 0 1 327.55 605.02 Tm (OF) Tj');
      ops.push('0.84252 0 0 1 364.75 605.02 Tm (TECHNOLOGY) Tj');
      ops.push('ET');
      ops.push('Q');
    } else {
      var titleStr = 'NARULA INSTITUTE OF TECHNOLOGY';
      var tw = measureTimesBold(titleStr, 27.96, 0.84252);
      ops.push('q 0 g BT /F4 27.96 Tf 0.84252 0 0 1 ' + n((PAGE_W - tw) / 2) + ' 605.02 Tm (' + pdfEscape(titleStr) + ') Tj ET Q');
    }

    // 4. Address Line (exact Calibri-Light font, centered horizontally on page)
    var cal = global.TEMPLATE_FONTS && global.TEMPLATE_FONTS.calibriLight;
    if (cal) {
      var addrW = measureFontArray(ADDRESS_LINE, 12, cal);
      var addrX = Math.max(40, (PAGE_W + 17.7 - addrW) / 2); // matches sample x=92.304..521.04
      ops.push('q');
      ops.push('0 g 0 G');
      ops.push('BT');
      ops.push('/F3 12 Tf');
      ops.push('1 0 0 1 ' + n(addrX) + ' 576.55 Tm');
      ops.push('(' + pdfEscape(ADDRESS_LINE) + ') Tj');
      ops.push('ET');
      ops.push('Q');
    }

    // 5. Horizontal Black Divider Rule (exact DBMSSUBHAM.pdf: 88.45 545.97 436.39 1.44 re f*)
    ops.push('0 g');
    ops.push('88.45 545.97 436.39 1.44 re f*');

    // 6. Subject Title & Paper Code (centered around sample visual axis x=306.6pt)
    var centerX = 306.6;
    var subjectLayout = layoutSubjectTitle(subjectText, 476, 21.96);
    var isTwoLine = subjectLayout.lines.length > 1;
    var codeY = 443.71;
    var subjBaseY = isTwoLine ? 470.5 : 470.11;

    ops.push('q 0 g 0 G');
    if (isTwoLine) {
      var lineGap = subjectLayout.fontSize * 1.18;
      var y1 = subjBaseY + lineGap - 1.5;
      var y2 = subjBaseY - 1.5;
      var w1 = measureTimesBold(subjectLayout.lines[0], subjectLayout.fontSize, 1);
      var w2 = measureTimesBold(subjectLayout.lines[1], subjectLayout.fontSize, 1);
      ops.push('BT /F4 ' + n(subjectLayout.fontSize) + ' Tf 1 0 0 1 ' + n(centerX - w1 / 2) + ' ' + n(y1) + ' Tm (' + pdfEscape(subjectLayout.lines[0]) + ') Tj ET');
      ops.push('BT /F4 ' + n(subjectLayout.fontSize) + ' Tf 1 0 0 1 ' + n(centerX - w2 / 2) + ' ' + n(y2) + ' Tm (' + pdfEscape(subjectLayout.lines[1]) + ') Tj ET');
    } else {
      var ws = measureTimesBold(subjectLayout.lines[0], subjectLayout.fontSize, 1);
      ops.push('BT /F4 ' + n(subjectLayout.fontSize) + ' Tf 1 0 0 1 ' + n(centerX - ws / 2) + ' ' + n(subjBaseY) + ' Tm (' + pdfEscape(subjectLayout.lines[0]) + ') Tj ET');
    }

    var codeStr = 'PAPER CODE: ' + paperCode;
    var wc = measureTimesBold(codeStr, 21.96, 1);
    ops.push('BT /F4 21.96 Tf 1 0 0 1 ' + n(centerX - wc / 2) + ' ' + n(codeY) + ' Tm (' + pdfEscape(codeStr) + ') Tj ET');
    ops.push('Q');

    // 7. Student Details Block (exact DBMSSUBHAM.pdf coordinates, sizes & horizontal scales)
    var rightLimitX = 552;
    ops.push('q 0 g 0 G');

    // NAME (auto-scale horizontally gently only if very long so it stays cleanly inside border)
    var nameLine = 'NAME: ' + studentName;
    var nameScale = 0.59756;
    var nameAvail = rightLimitX - 201.41;
    var rawNameW = measureTimesBold(nameLine, 24, 1);
    if (rawNameW * nameScale > nameAvail) {
      nameScale = Math.max(0.40, nameAvail / rawNameW);
    }
    ops.push('BT /F4 24 Tf ' + n(nameScale) + ' 0 0 1 201.41 388.61 Tm (' + pdfEscape(nameLine) + ') Tj ET');

    // DEPARTMENT
    var deptLine = 'DEPARTMENT: ' + department;
    var deptScale = 0.64634;
    var rawDeptW = measureTimesBold(deptLine, 24, 1);
    if (rawDeptW * deptScale > (rightLimitX - 199.61)) {
      deptScale = Math.max(0.42, (rightLimitX - 199.61) / rawDeptW);
    }
    ops.push('BT /F4 24 Tf ' + n(deptScale) + ' 0 0 1 199.61 361.13 Tm (' + pdfEscape(deptLine) + ') Tj ET');

    // SECTION: (X)
    var secLine = 'SECTION: (' + section + ')';
    ops.push('BT /F4 24 Tf 0.64634 0 0 1 199.73 322.37 Tm (' + pdfEscape(secLine) + ') Tj ET');

    // ROLL NUMBER: 05  (label condensed 0.59756, roll digits normal 1.0 — matches sample!)
    var rollLabel = 'ROLL NUMBER: ';
    var rollLabelW = measureTimesBold(rollLabel, 24, 0.59756);
    var rollX = 197.93 + rollLabelW;
    var rollScale = 1.0;
    var rollW = measureTimesBold(rollNumber, 24, 1);
    if (rollX + rollW > rightLimitX) {
      rollScale = Math.max(0.55, (rightLimitX - rollX) / rollW);
    }
    ops.push('BT /F4 24 Tf 0.59756 0 0 1 197.93 283.49 Tm (' + pdfEscape(rollLabel) + ') Tj ET');
    ops.push('BT /F4 24 Tf ' + n(rollScale) + ' 0 0 1 ' + n(rollX) + ' 283.49 Tm (' + pdfEscape(rollNumber) + ') Tj ET');

    // SEMESTER: 6TH (superscript TH at 14.52pt, y=253.1)
    var semBaseText = 'SEMESTER: ' + semInfo.num;
    var semBaseW = measureTimesBold(semBaseText, 24, 0.64634);
    ops.push('BT /F4 24 Tf 0.64634 0 0 1 195.89 244.58 Tm (' + pdfEscape(semBaseText) + ') Tj ET');
    if (semInfo.sup) {
      ops.push('BT /F4 14.52 Tf 0.63265 0 0 1 ' + n(195.89 + semBaseW + 0.6) + ' 253.1 Tm (' + pdfEscape(semInfo.sup) + ') Tj ET');
    }

    // YEAR: 2024-2028
    var yearLine = 'YEAR: ' + academicYear;
    ops.push('BT /F4 24 Tf 0.69512 0 0 1 196.01 205.7 Tm (' + pdfEscape(yearLine) + ') Tj ET');
    ops.push('Q');

    // 8. Top-Left Diagonal Corner Triangle (exact sample PDF fill #2E5496 & stroke #172C51)
    ops.push('q');
    ops.push('0.18 0.329 0.588 rg');
    ops.push('188 841.84 m -0.15 841.84 l -0.15 656.59 l 188 841.84 l h f*');
    ops.push('1 w 1 j');
    ops.push('0.0902 0.173 0.318 RG');
    ops.push('-0.15 841.84 m 188 841.84 l -0.15 656.59 l -0.15 841.84 l h S');
    ops.push('Q');

    // 9. Outer Blue Border (exact sample PDF: #4471C4, 4.44pt thick, 24pt inset)
    ops.push('q');
    ops.push('0.267 0.443 0.769 rg');
    ops.push('24 813.6 547.68 4.44 re f*');     // top
    ops.push('24 23.88 547.68 4.44 re f*');     // bottom
    ops.push('24 23.88 4.44 794.16 re f*');     // left
    ops.push('567.24 23.88 4.44 794.16 re f*'); // right
    ops.push('Q');

    return ops.join('\n') + '\n';
  }

  /**
   * Generates a valid PDF 1.4 Uint8Array containing one or more A4 cover pages.
   * @param {Array<Object>} pagesData
   * @returns {Uint8Array}
   */
  function generatePdfBytes(pagesData) {
    var chunks = [];
    var offset = 0;
    var offsets = [0]; // 1-indexed object offsets

    function pushBytes(arr) {
      chunks.push(arr);
      offset += arr.length;
    }

    function pushStr(s) {
      pushBytes(strToUint8(s));
    }

    var nextId = 1;
    function reserveId() {
      return nextId++;
    }

    function writeObj(id, bodyStr, binaryStreamBytes) {
      offsets[id] = offset;
      pushStr(id + ' 0 obj\n');
      pushStr(bodyStr);
      if (binaryStreamBytes) {
        pushStr('\nstream\n');
        pushBytes(binaryStreamBytes);
        pushStr('\nendstream');
      }
      pushStr('\nendobj\n');
    }

    // Header
    pushBytes(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2D, 0x31, 0x2E, 0x34, 0x0A, 0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

    var catalogId = reserveId();
    var pagesId = reserveId();
    var fontTimesId = reserveId();
    var imgId = reserveId();

    var hasAlg = !!(global.TEMPLATE_FONTS && global.TEMPLATE_FONTS.algerian);
    var hasCal = !!(global.TEMPLATE_FONTS && global.TEMPLATE_FONTS.calibriLight);
    var algFontId, algDescId, algWidthsId, algFileId;
    var calFontId, calDescId, calWidthsId, calFileId;

    if (hasAlg) {
      algFontId = reserveId();
      algDescId = reserveId();
      algWidthsId = reserveId();
      algFileId = reserveId();
    }
    if (hasCal) {
      calFontId = reserveId();
      calDescId = reserveId();
      calWidthsId = reserveId();
      calFileId = reserveId();
    }

    var pageIds = [];
    var contentIds = [];
    for (var i = 0; i < pagesData.length; i++) {
      pageIds.push(reserveId());
      contentIds.push(reserveId());
    }

    // Catalog
    writeObj(catalogId, '<< /Type /Catalog /Pages ' + pagesId + ' 0 R >>');

    // Pages
    var kidsStr = pageIds.map(function (id) { return id + ' 0 R'; }).join(' ');
    writeObj(pagesId, '<< /Type /Pages /Count ' + pageIds.length + ' /Kids [ ' + kidsStr + ' ] >>');

    // /F4 Times-Bold (Type1 standard PDF font with full ASCII character set)
    writeObj(fontTimesId, '<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>');

    // /Image15 NIT Logo JPEG (lossless raw DCTDecode bytes)
    var jpgBytes = base64ToUint8(global.NIT_LOGO_BASE64);
    var imgW = global.NIT_LOGO_WIDTH || 325;
    var imgH = global.NIT_LOGO_HEIGHT || 325;
    writeObj(
      imgId,
      '<< /Type /XObject /Subtype /Image /Width ' + imgW + ' /Height ' + imgH +
      ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Interpolate true /Length ' + jpgBytes.length + ' >>',
      jpgBytes
    );

    // /F2 Exact Algerian font subset (NARULA INSTITUTE OF TECHNOLOGY)
    if (hasAlg) {
      var alg = global.TEMPLATE_FONTS.algerian;
      var algBytes = base64ToUint8(alg.base64);
      writeObj(
        algFontId,
        '<< /Type /Font /Subtype /TrueType /Name /F2 /BaseFont /BCDFEE+Algerian /Encoding /WinAnsiEncoding' +
        ' /FontDescriptor ' + algDescId + ' 0 R /FirstChar ' + alg.firstChar + ' /LastChar ' + alg.lastChar +
        ' /Widths ' + algWidthsId + ' 0 R >>'
      );
      writeObj(
        algDescId,
        '<< /Type /FontDescriptor /FontName /BCDFEE+Algerian /Flags 32 /ItalicAngle 0 /Ascent 888 /Descent -224' +
        ' /CapHeight 888 /AvgWidth 542 /MaxWidth 1206 /FontWeight 400 /XHeight 250 /StemV 54' +
        ' /FontBBox [ -188 -224 1017 888 ] /FontFile2 ' + algFileId + ' 0 R >>'
      );
      writeObj(algWidthsId, '[ ' + alg.widths.join(' ') + ' ]');
      writeObj(
        algFileId,
        '<< /Length ' + algBytes.length + ' /Length1 ' + algBytes.length + ' >>',
        algBytes
      );
    }

    // /F3 Exact Calibri-Light font subset (Address line)
    if (hasCal) {
      var cal = global.TEMPLATE_FONTS.calibriLight;
      var calBytes = base64ToUint8(cal.base64);
      writeObj(
        calFontId,
        '<< /Type /Font /Subtype /TrueType /Name /F3 /BaseFont /BCDGEE+Calibri-Light /Encoding /WinAnsiEncoding' +
        ' /FontDescriptor ' + calDescId + ' 0 R /FirstChar ' + cal.firstChar + ' /LastChar ' + cal.lastChar +
        ' /Widths ' + calWidthsId + ' 0 R >>'
      );
      writeObj(
        calDescId,
        '<< /Type /FontDescriptor /FontName /BCDGEE+Calibri-Light /Flags 32 /ItalicAngle 0 /Ascent 750 /Descent -250' +
        ' /CapHeight 750 /AvgWidth 520 /MaxWidth 1820 /FontWeight 300 /XHeight 250 /StemV 52' +
        ' /FontBBox [ -511 -250 1309 750 ] /FontFile2 ' + calFileId + ' 0 R >>'
      );
      writeObj(calWidthsId, '[ ' + cal.widths.join(' ') + ' ]');
      writeObj(
        calFileId,
        '<< /Length ' + calBytes.length + ' /Length1 ' + calBytes.length + ' >>',
        calBytes
      );
    }

    // Resources dict shared by every page
    var fontDict = '/F4 ' + fontTimesId + ' 0 R';
    if (hasAlg) fontDict += ' /F2 ' + algFontId + ' 0 R';
    if (hasCal) fontDict += ' /F3 ' + calFontId + ' 0 R';
    var resources = '<< /Font << ' + fontDict + ' >> /XObject << /Image15 ' + imgId + ' 0 R >> >>';

    // Write each Page + its Content stream
    for (var p = 0; p < pagesData.length; p++) {
      var streamStr = buildPageStream(pagesData[p]);
      var streamBytes = strToUint8(streamStr);
      writeObj(
        pageIds[p],
        '<< /Type /Page /Parent ' + pagesId + ' 0 R /MediaBox [ 0 0 ' + n(PAGE_W) + ' ' + n(PAGE_H) + ' ]' +
        ' /Resources ' + resources + ' /Contents ' + contentIds[p] + ' 0 R >>'
      );
      writeObj(contentIds[p], '<< /Length ' + streamBytes.length + ' >>', streamBytes);
    }

    // Cross-reference table
    var xrefStart = offset;
    pushStr('xref\n0 ' + nextId + '\n');
    pushStr('0000000000 65535 f \n');
    for (var k = 1; k < nextId; k++) {
      var pos = String(offsets[k] || 0);
      while (pos.length < 10) pos = '0' + pos;
      pushStr(pos + ' 00000 n \n');
    }

    // Trailer
    pushStr(
      'trailer\n<< /Size ' + nextId + ' /Root ' + catalogId + ' 0 R >>\n' +
      'startxref\n' + xrefStart + '\n%%EOF\n'
    );

    // Combine chunks into one Uint8Array
    var total = new Uint8Array(offset);
    var writePos = 0;
    for (var c = 0; c < chunks.length; c++) {
      total.set(chunks[c], writePos);
      writePos += chunks[c].length;
    }
    return total;
  }

  function downloadPdf(pagesData, filename) {
    var bytes = generatePdfBytes(pagesData);
    var blob = new Blob([bytes], { type: 'application/pdf' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename.toLowerCase().endsWith('.pdf') ? filename : (filename + '.pdf');
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1000);
    return bytes.length;
  }

  global.NITPdfGenerator = {
    generatePdfBytes: generatePdfBytes,
    downloadPdf: downloadPdf,
    getOrdinal: getOrdinal
  };
})(window);
