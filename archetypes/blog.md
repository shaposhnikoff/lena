---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ .Date }}
lead: ""
categories: []
draft: true
---

Текст статті. Виноски:

{{</* callout type="important" */>}}Важлива думка.{{</* /callout */>}}

{{</* callout type="deadline" date="до 20.02" */>}}Що і коли подати.{{</* /callout */>}}

{{</* callout type="example" title="Приклад розрахунку" */>}}Розрахунок або таблиця.{{</* /callout */>}}
