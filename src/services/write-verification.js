// Read back only recently changed IDs. A mismatch is never a reason to write again.
export class WriteVerification {
  constructor(source, storage, key, onChange) {
    this.source = source;
    this.storage = storage;
    this.key = key;
    this.onChange = onChange;
    this.items = new Map();
    try {
      const saved = JSON.parse(storage.getItem(key) || "[]");
      for (const item of saved) if (item?.id) this.items.set(item.id, item);
    } catch { /* Storage trouble must never turn a confirmed write into a retry. */ }
  }

  save() {
    try {
      this.storage.setItem(this.key, JSON.stringify([...this.items.values()]));
      this.failed = false;
    } catch { this.failed = true; }
    this.onChange();
  }

  track(op, event) {
    const value = event || op.before;
    if (!value?.id) return;
    const { id, startAt, endAt, trainerId, customerName, type } = value;
    this.items.set(id, { id, startAt, endAt, trainerId, customerName, type, kind:op.kind });
    this.save();
  }

  dismiss(id) {
    this.items.delete(id);
    this.save();
  }

  async check(manual = false) {
    if (this.busy) return;
    this.busy = true;
    try {
      for (const item of [...this.items.values()]) {
        if (!manual && item.issue && !item.offline) continue;
        if (this.items.get(item.id) !== item) continue;
        let remote;
        try {
          remote = await this.source.getEvent(item.id);
        } catch (error) {
          if (error.message !== "予約が見つかりませんでした。") {
            if (this.items.get(item.id) === item) {
              item.issue = "通信エラーで反映を確認できません。";
              item.offline = true;
              this.save();
            }
            break;
          }
          remote = null;
        }
        if (this.items.get(item.id) !== item) continue;
        const same = remote && ["id","startAt","endAt","trainerId","customerName","type"]
          .every(key => (remote[key] || "") === (item[key] || ""));
        if (item.kind === "delete" ? !remote : same) {
          this.items.delete(item.id);
        } else {
          item.issue = item.kind === "delete" ? "Googleに削除対象が残っています。"
            : remote ? "Google側の予約内容が変わっています。" : "Googleに同じIDの予約がありません。";
          item.offline = false;
        }
        this.save();
      }
    } finally {
      this.busy = false;
    }
  }
}
