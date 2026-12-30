browser.action.onClicked.addListener(t => browser.tabs.sendMessage(t.id, {}));
