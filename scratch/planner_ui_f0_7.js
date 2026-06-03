t: text });

3070:       plannerTuningLogs.push({ sender: 'ai', text: textResponse });

3071:       renderPlannerUI();

3072:       

3073:       const chatLogs = document.querySelector('#tuning-chat-messages');

3074:       if (chatLogs) {

3075:         chatLogs.scrollTop = chatLogs.scrollHeight;

3076:       }

3077:     }, 700);

3078:   };

3079: 

3080:   // FAQ Chatbot Actions

The above content does NOT show the entire file contents. If you need to view any lines of the file which were not shown to complete your task, call this tool again to view those lines.
