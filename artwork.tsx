import React, { useState } from "react";
import type { Card } from "./model";
import {
  clearArt,
  writeArt,
  type ArtReference,
  type RemoteArtMap,
} from "./images";
import sources from "./card-images.json";

export const editions = ["1", "0.107.1"] as const;
export type Edition = (typeof editions)[number];

const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;
const VALID_URL = /^https:\/\/[^\s"'<>]+$/;

function validRef(ref: unknown): ArtReference | undefined {
  if (!ref || typeof ref !== "object") return undefined;
  const r = ref as Partial<ArtReference>;
  if (
    typeof r.url === "string" &&
    typeof r.permission === "string" &&
    r.permission.trim().length > 0 &&
    VALID_URL.test(r.url.trim())
  ) {
    return {
      url: r.url.trim(),
      permission: r.permission.trim(),
      ...(typeof r.source === "string" && r.source.trim()
        ? { source: r.source.trim() }
        : {}),
      ...(typeof r.license === "string" && r.license.trim()
        ? { license: r.license.trim() }
        : {}),
    };
  }
  return undefined;
}

export function approvedEntry(
  edition: Edition,
  id: string,
  hero?: string,
  runtimeMap?: RemoteArtMap,
): ArtReference | undefined {
  const staticTable = (sources[edition] || {}) as Record<string, ArtReference>;
  const dynamicTable = (runtimeMap?.[edition] || {}) as Record<
    string,
    ArtReference
  >;
  const keys = hero ? [hero + "/" + id, id] : [id];
  for (const k of keys) {
    if (Object.hasOwn(dynamicTable, k)) {
      const hit = validRef(dynamicTable[k]);
      if (hit) return hit;
    }
  }
  for (const k of keys) {
    if (Object.hasOwn(staticTable, k)) {
      const hit = validRef(staticTable[k]);
      if (hit) return hit;
    }
  }
  return undefined;
}

export function approved(
  edition: Edition,
  id: string,
  hero?: string,
  runtimeMap?: RemoteArtMap,
) {
  return approvedEntry(edition, id, hero, runtimeMap)?.url;
}

export function LicensedImage({
  card,
  url,
  fallback,
}: {
  card: Card;
  url: string;
  fallback: React.ReactNode;
}) {
  const [failed, setFailed] = useState("");
  if (failed === url) return <>{fallback}</>;
  return (
    <img
      className="picture"
      referrerPolicy="no-referrer"
      loading="lazy"
      src={url}
      alt={card.cn}
      onError={() => setFailed(url)}
    />
  );
}

const normalize = (id: string) => id.replace(/[\s_'.-]/g, "").toLowerCase();

export function resolveFiles(files: File[], lib: Record<string, Card>) {
  const byId = new Map<string, string[]>();
  const byEn = new Map<string, string[]>();
  for (const card of Object.values(lib)) {
    const kId = normalize(card.id);
    byId.set(kId, [...(byId.get(kId) || []), card.id]);
    const kEn = normalize(card.en);
    if (kEn !== kId) {
      byEn.set(kEn, [...(byEn.get(kEn) || []), card.id]);
    }
  }
  const matched = new Map<string, File>();
  const invalid: string[] = [];
  const conflicts = new Set<string>();
  for (const file of files) {
    const hasValidExt = IMAGE_EXT.test(file.name);
    const hasValidMime =
      !file.type || /^image\/(png|jpeg|webp)$/.test(file.type);
    if (!hasValidExt || !hasValidMime) {
      invalid.push(file.name);
      continue;
    }
    const stem = file.name.replace(IMAGE_EXT, "");
    const key = normalize(stem);
    let candidates = byId.get(key) || byEn.get(key);
    if (!candidates) {
      // Fallback: strip optional leading "edition_" or "hero_" prefix separated by _ or -
      const parts = stem.split(/[_-]+/);
      if (parts.length >= 2) {
        const tail = normalize(parts.slice(1).join(""));
        candidates = byId.get(tail) || byEn.get(tail);
      }
    }
    if (!candidates || candidates.length !== 1) {
      invalid.push(file.name);
      continue;
    }
    const id = candidates[0];
    if (matched.has(id) || conflicts.has(id)) {
      conflicts.add(id);
      matched.delete(id);
      continue;
    }
    matched.set(id, file);
  }
  return { matched, invalid, conflicts };
}

export function parseMappingImport(
  raw: unknown,
  edition: Edition,
  hero: string,
  lib: Record<string, Card>,
) {
  const entries: [string, ArtReference][] = [];
  let skipped = 0;
  if (!raw || typeof raw !== "object") {
    throw new Error("无效的 JSON 映射表格式");
  }
  const obj = raw as Record<string, unknown>;
  // Format 1: Exported hero template { edition, hero, list: [{ id, url, permission, source?, license? }] }
  if (Array.isArray(obj.list)) {
    for (const item of obj.list) {
      if (!item || typeof item !== "object") {
        skipped++;
        continue;
      }
      const row = item as Record<string, unknown>;
      const id = typeof row.id === "string" ? row.id.trim() : "";
      if (!id || !Object.hasOwn(lib, id)) {
        skipped++;
        continue;
      }
      const ref = validRef(row);
      if (!ref) {
        if (typeof row.url === "string" && row.url.trim()) skipped++;
        continue;
      }
      const key =
        edition === "1" && (id === "Strike" || id === "Defend")
          ? hero + "/" + id
          : id;
      entries.push([key, ref]);
    }
    return { entries, skipped };
  }
  // Format 2: Full card-images.json { "1": { ... }, "0.107.1": { ... } }
  const editionTable =
    obj[edition] && typeof obj[edition] === "object"
      ? (obj[edition] as Record<string, unknown>)
      : obj;
  for (const [k, val] of Object.entries(editionTable)) {
    if (k.startsWith("_")) continue;
    const cardId = k.includes("/") ? k.split("/").slice(-1)[0] : k;
    if (!Object.hasOwn(lib, cardId)) {
      skipped++;
      continue;
    }
    const ref = validRef(val);
    if (!ref) {
      skipped++;
      continue;
    }
    entries.push([k, ref]);
  }
  return { entries, skipped };
}

export function ArtImporter({
  lib,
  edition,
  hero,
  localCount,
  remoteMap,
  store,
  onClearLocal,
  onMergeRemote,
  onClearRemote,
}: {
  lib: Record<string, Card>;
  edition: Edition;
  hero: string;
  localCount: number;
  remoteMap: RemoteArtMap;
  store: (id: string, url: string) => void;
  onClearLocal: () => void;
  onMergeRemote: (edition: Edition, entries: [string, ArtReference][]) => void;
  onClearRemote: (edition: Edition, hero: string, ids: string[]) => void;
}) {
  const [report, setReport] = useState("");
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);

  const totalCards = Object.keys(lib).length;
  const remoteCount = Object.keys(lib).filter((id) =>
    Boolean(approved(edition, id, hero, remoteMap)),
  ).length;

  async function ingest(files: File[]) {
    const { matched, invalid, conflicts } = resolveFiles(files, lib);
    if (
      matched.size &&
      !confirm(
        "将为" +
          hero +
          "（" +
          edition +
          "）写入 " +
          matched.size +
          " 张本地卡图，已存在的同 ID 图片将被覆盖。确认拥有使用权并继续？",
      )
    )
      return;
    setBusy(true);
    let done = 0;
    try {
      for (const [id, file] of matched) {
        try {
          const image = await createImageBitmap(file);
          image.close();
          await writeArt([edition, hero, id].join("/"), file);
          store(id, URL.createObjectURL(file));
          done++;
        } catch {
          invalid.push(file.name);
        }
        setReport("正在写入 " + done + " / " + matched.size);
      }
    } finally {
      setReport(
        "已导入 " +
          done +
          " 张。未匹配或读取失败 " +
          invalid.length +
          " 个，冲突 " +
          conflicts.size +
          " 组。" +
          [...conflicts, ...invalid].slice(0, 8).join("、"),
      );
      setBusy(false);
    }
  }

  function downloadTemplate() {
    const list = Object.values(lib).map((c) => {
      const ref = approvedEntry(edition, c.id, hero, remoteMap);
      return {
        id: c.id,
        cn: c.cn,
        en: c.en,
        file: c.id + ".png",
        url: ref?.url || "",
        permission: ref?.permission || "",
        source: ref?.source || "",
        license: ref?.license || "",
      };
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([JSON.stringify({ edition, hero, list }, null, 2)], {
        type: "application/json",
      }),
    );
    link.download = hero + "-" + edition + "-card-art.json";
    link.click();
    URL.revokeObjectURL(link.href);
  }

  function exportStandaloneMap() {
    const merged: Record<string, unknown> = {
      _meta: sources._meta,
      "1": {
        ...(sources["1"] as Record<string, ArtReference>),
        ...(remoteMap["1"] || {}),
      },
      "0.107.1": {
        ...(sources["0.107.1"] as Record<string, ArtReference>),
        ...(remoteMap["0.107.1"] || {}),
      },
    };
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([JSON.stringify(merged, null, 2)], {
        type: "application/json",
      }),
    );
    link.download = "card-images.json";
    link.click();
    URL.revokeObjectURL(link.href);
  }

  async function importMappingFile(file: File) {
    try {
      const parsed = JSON.parse(await file.text());
      const { entries, skipped } = parseMappingImport(
        parsed,
        edition,
        hero,
        lib,
      );
      if (!entries.length) {
        setReport(
          "未导入有效外链（需同时填写 https:// 链接与非空 permission 许可说明）。跳过 " +
            skipped +
            " 条。",
        );
        return;
      }
      onMergeRemote(edition, entries);
      setReport(
        "已导入外链映射 " +
          entries.length +
          " 条（跳过未填写或无效 " +
          skipped +
          " 条）。生效后若外链失效会自动回退占位图。",
      );
    } catch {
      setReport("读取映射表 JSON 失败，请检查文件格式。");
    }
  }

  async function clearHeroLocal() {
    if (
      !localCount ||
      !confirm("清空 " + hero + "（" + edition + "）已导入的 " + localCount + " 张本地卡图？")
    )
      return;
    await clearArt([edition, hero, ""].join("/"));
    onClearLocal();
    setReport("已清空本职业全部本地卡图，恢复外链或占位图。");
  }

  return (
    <section className="importer">
      <h2>
        {hero} · {edition} 卡图管理
      </h2>
      <p className="artStats">
        当前卡池 <b>{totalCards}</b> 张 · 本地卡图 <b>{localCount}</b> 张 ·
        已配置外链 <b>{remoteCount}</b> 张
      </p>
      <p>
        按卡牌 ID 自动匹配（例如 <code>{Object.keys(lib)[0]}.png</code>
        ），忽略大小写、空格、下划线与连字符，也支持英文名匹配。重名冲突整组跳过。
      </p>
      <div
        className={"dropzone" + (dragging ? " over" : "")}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const files = Array.from(e.dataTransfer.files || []);
          if (files.length) void ingest(files);
        }}
      >
        <p>拖拽多张 PNG / JPEG / WebP 卡图到此处，或使用下方按钮批量选择</p>
        <div className="artActions">
          <label>
            批量选择图片
            <input
              disabled={busy}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              multiple
              onChange={(e) => {
                const files = Array.from(e.currentTarget.files || []);
                e.currentTarget.value = "";
                if (files.length) void ingest(files);
              }}
            />
          </label>
          <label>
            导入整个文件夹
            <input
              disabled={busy}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              {...({ webkitdirectory: "", directory: "" } as Record<
                string,
                string
              >)}
              onChange={(e) => {
                const files = Array.from(e.currentTarget.files || []);
                e.currentTarget.value = "";
                if (files.length) void ingest(files);
              }}
            />
          </label>
        </div>
      </div>

      <h3>独立卡图映射表（外链批量补充）</h3>
      <p>
        填写具备明确外链许可的 <code>https://</code> 地址与{" "}
        <code>permission</code> 许可说明后导入，即可立即生效，也可导出为项目根目录{" "}
        <code>card-images.json</code> 长期保存。
      </p>
      <div className="artActions">
        <button onClick={downloadTemplate}>下载本职业 ID 映射模板</button>
        <label>
          导入外链映射 JSON
          <input
            disabled={busy}
            type="file"
            accept=".json,application/json"
            onChange={(e) => {
              const file = e.currentTarget.files?.[0];
              e.currentTarget.value = "";
              if (file) void importMappingFile(file);
            }}
          />
        </label>
        <button onClick={exportStandaloneMap}>导出 card-images.json</button>
      </div>

      {(localCount > 0 || remoteCount > 0) && (
        <div className="artActions">
          {localCount > 0 && (
            <button onClick={() => void clearHeroLocal()}>
              清空本职业本地卡图（{localCount}）
            </button>
          )}
          {remoteCount > 0 && (
            <button
              onClick={() => {
                if (confirm("清空本职业运行时导入的外链映射？")) {
                  onClearRemote(edition, hero, Object.keys(lib));
                  setReport("已清空本职业运行时外链映射。");
                }
              }}
            >
              清空本职业外链映射
            </button>
          )}
        </div>
      )}

      <p role="status">{report}</p>
      <small>
        优先级：本地导入卡图 &gt; 运行时外链映射 &gt; card-images.json 静态外链 &gt;
        内置占位图。原版卡图版权归 Mega Crit 所有，请仅导入或链接具备明确使用权限的素材。
      </small>
    </section>
  );
}
