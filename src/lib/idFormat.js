/**
 * Central Helper Utility for Permanent ID Card Formatting
 * 
 * Rules:
 * Marketing:
 * - Marketing Director: BS-DIR-0001, BS-DIR-0002...
 * - Marketing Manager: BS-MM-0001, BS-MM-0002...
 * - Marketing Executive: BS-EXE-0001, BS-EXE-0002...
 * 
 * Support:
 * - General Support: BS-GEN-0001, BS-GEN-0002...
 * - Technical Support: BS-TEC-0001, BS-TEC-0002...
 * - Software Support: BS-SFT-0001, BS-SFT-0002...
 * - Finance Support: BS-FIN-0001, BS-FIN-0002...
 * 
 * PERMANENT RULE:
 * Once assigned, deleting any member (e.g. 0003) will NEVER change another member's ID (0004 stays 0004).
 */

let sequenceStore = null;

function getStore() {
  if (!sequenceStore) {
    if (typeof window === 'undefined') {
      try {
        const fs = require('fs');
        const path = require('path');
        const storePath = path.join(process.cwd(), 'src/lib/idSequenceStore.json');
        if (fs.existsSync(storePath)) {
          sequenceStore = JSON.parse(fs.readFileSync(storePath, 'utf8'));
        }
      } catch (err) {
        // Fallback if file read fails
      }
    }
    if (!sequenceStore) {
      sequenceStore = {
        mCounters: { mdirector: 7, m_manager: 6, m_executive: 8 },
        sCounters: { general: 1, technical: 1, software: 1, finance: 1 },
        marketerMap: {},
        supportMap: {},
      };
    }
  }
  return sequenceStore;
}

function saveStoreToServer() {
  if (typeof window === 'undefined' && sequenceStore) {
    try {
      const fs = require('fs');
      const path = require('path');
      const storePath = path.join(process.cwd(), 'src/lib/idSequenceStore.json');
      fs.writeFileSync(storePath, JSON.stringify(sequenceStore, null, 2));
    } catch (err) {
      // Ignore write errors in restricted environments
    }
  }
}

export function getMarketerPrefix(role) {
  const r = (role || "").toLowerCase().trim();
  if (r === "mdirector" || r === "marketing" || r === "director") {
    return "BS-DIR-";
  }
  if (r === "m_manager" || r === "manager") {
    return "BS-MM-";
  }
  return "BS-EXE-";
}

export function getSupportPrefix(designation) {
  const des = (designation || "").toLowerCase().trim();
  if (des.includes("technical")) return "BS-TEC-";
  if (des.includes("software")) return "BS-SFT-";
  if (des.includes("finance")) return "BS-FIN-";
  return "BS-GEN-";
}

/**
 * Format permanent marketer ID: BS-DIR-0001, BS-MM-0001, BS-EXE-0001
 * Permanent rule: 0004 STAYS 0004 even if 0003 is deleted.
 */
export function formatMarketerId(member, allMarketers = []) {
  if (!member) return "BS-EXE-0001";

  if (typeof member === "string") {
    if (/^BS-(DIR|MM|EXE)-\d{4}$/i.test(member)) {
      return member.toUpperCase();
    }
  }

  if (member.formattedId && /^BS-(DIR|MM|EXE)-\d{4}$/i.test(member.formattedId)) {
    return member.formattedId.toUpperCase();
  }

  const store = getStore();
  const role = typeof member === "object" ? member.role || "m_executive" : "m_executive";

  const targetGroup = (r) => {
    const lr = (r || "").toLowerCase();
    if (lr === "marketing" || lr === "mdirector" || lr === "director") return "mdirector";
    if (lr === "m_manager" || lr === "manager") return "m_manager";
    return "m_executive";
  };
  const roleGroup = targetGroup(role);
  const prefix = getMarketerPrefix(roleGroup);

  const memberKey = typeof member === "object" ? (member.id || member.memberId || member.email) : member;

  // 1. Check permanent sequence store first
  if (memberKey && store.marketerMap && store.marketerMap[memberKey]) {
    const entry = store.marketerMap[memberKey];
    const itemPrefix = getMarketerPrefix(entry.role || roleGroup);
    return `${itemPrefix}${String(entry.seq).padStart(4, "0")}`;
  }

  // 2. Check explicit seq if passed
  const seqNum = typeof member === "object" ? (member.seq || member.sequenceNumber) : null;
  if (typeof seqNum === "number" && seqNum > 0) {
    return `${prefix}${String(seqNum).padStart(4, "0")}`;
  }

  // 3. Fallback: Calculate permanent sequence based on allMarketers list if provided
  if (Array.isArray(allMarketers) && allMarketers.length > 0) {
    const groupMembers = allMarketers
      .filter((m) => targetGroup(m.role) === roleGroup)
      .sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0));

    const idx = groupMembers.findIndex(
      (m) => (member.id && m.id === member.id) || (member.email && m.email === member.email)
    );

    if (idx >= 0) {
      const seq = idx + 1;
      if (memberKey && typeof memberKey === "string") {
        store.marketerMap[memberKey] = { role: roleGroup, seq };
        if (!store.mCounters[roleGroup] || store.mCounters[roleGroup] < seq) {
          store.mCounters[roleGroup] = seq;
        }
        saveStoreToServer();
      }
      return `${prefix}${String(seq).padStart(4, "0")}`;
    }
  }

  // 4. Assign next permanent sequence number
  const nextSeq = (store.mCounters[roleGroup] || 0) + 1;
  store.mCounters[roleGroup] = nextSeq;
  if (memberKey && typeof memberKey === "string") {
    store.marketerMap[memberKey] = { role: roleGroup, seq: nextSeq };
    saveStoreToServer();
  }

  return `${prefix}${String(nextSeq).padStart(4, "0")}`;
}

/**
 * Format permanent support ID: BS-GEN-0001, BS-TEC-0001, BS-SFT-0001, BS-FIN-0001
 * Permanent rule: 0004 STAYS 0004 even if 0003 is deleted.
 */
export function formatSupportId(person, allSupport = []) {
  if (!person) return "BS-GEN-0001";

  if (typeof person === "string") {
    if (/^BS-(GEN|TEC|SFT|FIN)-\d{4}$/i.test(person)) {
      return person.toUpperCase();
    }
  }

  if (person.formattedId && /^BS-(GEN|TEC|SFT|FIN)-\d{4}$/i.test(person.formattedId)) {
    return person.formattedId.toUpperCase();
  }

  const store = getStore();
  const designation = typeof person === "object" ? (person.designation || "General") : "General";

  const targetGroup = (des) => {
    const d = (des || "").toLowerCase();
    if (d.includes("technical")) return "technical";
    if (d.includes("software")) return "software";
    if (d.includes("finance")) return "finance";
    return "general";
  };
  const suppGroup = targetGroup(designation);
  const prefix = getSupportPrefix(designation);

  const personKey = typeof person === "object" ? (person.id || person.email) : person;

  // 1. Check permanent sequence store first
  if (personKey && store.supportMap && store.supportMap[personKey]) {
    const entry = store.supportMap[personKey];
    const itemPrefix = getSupportPrefix(entry.type || suppGroup);
    return `${itemPrefix}${String(entry.seq).padStart(4, "0")}`;
  }

  // 2. Check explicit seq if passed
  const seqNum = typeof person === "object" ? (person.seq || person.sequenceNumber) : null;
  if (typeof seqNum === "number" && seqNum > 0) {
    return `${prefix}${String(seqNum).padStart(4, "0")}`;
  }

  // 3. Fallback: Calculate from allSupport list if provided
  if (Array.isArray(allSupport) && allSupport.length > 0) {
    const groupMembers = allSupport
      .filter((s) => targetGroup(s.designation) === suppGroup)
      .sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0));

    const idx = groupMembers.findIndex(
      (s) => (person.id && s.id === person.id) || (person.email && s.email === person.email)
    );

    if (idx >= 0) {
      const seq = idx + 1;
      if (personKey && typeof personKey === "string") {
        store.supportMap[personKey] = { type: suppGroup, seq };
        if (!store.sCounters[suppGroup] || store.sCounters[suppGroup] < seq) {
          store.sCounters[suppGroup] = seq;
        }
        saveStoreToServer();
      }
      return `${prefix}${String(seq).padStart(4, "0")}`;
    }
  }

  // 4. Assign next permanent sequence number
  const nextSeq = (store.sCounters[suppGroup] || 0) + 1;
  store.sCounters[suppGroup] = nextSeq;
  if (personKey && typeof personKey === "string") {
    store.supportMap[personKey] = { type: suppGroup, seq: nextSeq };
    saveStoreToServer();
  }

  return `${prefix}${String(nextSeq).padStart(4, "0")}`;
}
