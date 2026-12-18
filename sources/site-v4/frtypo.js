  function frTypo(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('script,style,svg,textarea') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      let t = n.nodeValue;
      t = t.replace(/([A-Za-zÀ-ÿ])'([A-Za-zÀ-ÿ])/g, '$1’$2');
      t = t.replace(/ ([:;!?»])/g, ' $1').replace(/« /g, '« ').replace(/(\d) (%|€|h\b|min\b)/g, '$1 $2');
      t = t.replace(/(^|[\s(])([A-Za-zÀ-ÿ’']{1,2}) (?=\S)/g, '$1$2 ');
      n.nodeValue = t;
    });
    root.querySelectorAll('h1,h2,h3,h4,h5,p,li,dd,figcaption .hand,blockquote,.facts div,.cinfo span').forEach(el => {
      const last = [...el.childNodes].reverse().find(c => c.nodeType === 3 && /\S \S+\s*$/.test(c.nodeValue));
      if (last) { const v = last.nodeValue, m = v.match(/ (\S{1,12}\s*)$/); if (m && (v.slice(0, m.index).split(' ').pop() + m[1]).trim().length <= 12) last.nodeValue = v.slice(0, m.index) + ' ' + m[1]; }
    });
  }
