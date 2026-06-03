renderPlannerUI();\r
3065:     \r
3066:     setTimeout(() => {\r
3067:       plannerIsScanning = false;\r
3068:       compileNewPlan();\r
3069:       plannerTuningLogs.push({ sender: 'user', text: text });\r
3070:       plannerTuningLogs.push({ sender: 'ai', text: textResponse });\r
3071:       renderPlannerUI();\r
3072:       \r
3073:       const chatLogs = document.querySelector('#tuning-chat-messages');\r
3074:       if (chatLogs) {\r
3075:         chatLogs.scrollTop = chatLogs.scrollHeight;\r
3076:       }\r
3077:     }