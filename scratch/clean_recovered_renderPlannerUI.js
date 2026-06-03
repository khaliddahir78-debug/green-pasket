renderPlannerUI();

3065:     

3066:     setTimeout(() => {

3067:       plannerIsScanning = false;

3068:       compileNewPlan();

3069:       plannerTuningLogs.push({ sender: 'user', text: text });

3070:       plannerTuningLogs.push({ sender: 'ai', text: textResponse });

3071:       renderPlannerUI();

3072:       

3073:       const chatLogs = document.querySelector('#tuning-chat-messages');

3074:       if (chatLogs) {

3075:         chatLogs.scrollTop = chatLogs.scrollHeight;

3076:       }

3077:     }