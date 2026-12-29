---
title: {{ (os.Getenv "HUGO_NEW_TITLE" | default (replace .File.ContentBaseName "-" " " | title)) | jsonify (dict "noHTMLEscape" true) }}
date: {{ .Date }}
draft: true          # change to false to publish
description: ""      # one sentence, shown in lists, search results and link previews
categories: []       # broad topic, e.g. [Technology]
tags: []             # specifics, e.g. [hugo, campaigns]
series: []           # groups multi-part posts, e.g. [Building Machiavelli Insights]
pinned: false        # true keeps it at the top of the home page
# Images go in this folder. Use ![Alt text](photo.jpg) or name the cover featured.jpg.
---
