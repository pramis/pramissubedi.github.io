---
title: {{ (os.Getenv "HUGO_NEW_TITLE" | default (replace .File.ContentBaseName "-" " " | title)) | jsonify (dict "noHTMLEscape" true) }}
linkTitle: ""        # optional shorter name for the docs menu
date: {{ .Date }}
draft: true          # change to false to publish
description: ""
navWeight: 0         # higher numbers come first in the docs menu
---
