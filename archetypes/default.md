---
title: {{ (os.Getenv "HUGO_NEW_TITLE" | default (replace .File.ContentBaseName "-" " " | title)) | jsonify (dict "noHTMLEscape" true) }}
date: {{ .Date }}
draft: true          # change to false to publish
description: ""
---
