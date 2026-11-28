+++
title = 'Tìm kiếm'
description = 'Tìm trong ghi chú về IoT, embedded, systems, security và AI.'
date = 2026-11-28T00:00:00+07:00
draft = false
+++

## Tìm trong ghi chú

Tìm theo thiết bị, giao thức, công cụ hoặc vấn đề bạn đang gặp.

<link href="/pagefind/pagefind-ui.css" rel="stylesheet">
<script src="/pagefind/pagefind-ui.js" defer></script>

<div id="search" class="search-interface"></div>

<script>
  window.addEventListener("DOMContentLoaded", function () {
    if (!window.PagefindUI) return;
    new PagefindUI({
      element: "#search",
      showSubResults: true,
      showFilters: { topic: "Chủ đề" },
      pageSize: 8,
      translations: {
        placeholder: "Tìm kiếm ghi chú...",
        clear_search: "Xóa",
        load_more: "Xem thêm kết quả",
        search_label: "Tìm kiếm",
        filters_label: "Lọc theo chủ đề",
        zero_results: "Không tìm thấy nội dung cho: [SEARCH_TERM]",
        many_results: "[COUNT] kết quả cho: [SEARCH_TERM]",
        one_result: "1 kết quả cho: [SEARCH_TERM]",
        searching: "Đang tìm..."
      }
    });
  });
</script>

<style>
  #search {
    --pagefind-ui-primary: var(--accent);
    --pagefind-ui-text: var(--text);
    --pagefind-ui-background: var(--surface);
    --pagefind-ui-border: var(--border);
    --pagefind-ui-tag: var(--accent-soft);
    --pagefind-ui-border-radius: 0.7rem;
  }

  #search .pagefind-ui__result-link {
    color: var(--accent);
    text-decoration: none;
  }

  #search .pagefind-ui__result-link:hover {
    text-decoration: underline;
  }
</style>
