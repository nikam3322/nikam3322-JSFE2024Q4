/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/main-page/main-index.ts":
/*!*************************************!*\
  !*** ./src/main-page/main-index.ts ***!
  \*************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

eval("\nObject.defineProperty(exports, \"__esModule\", ({ value: true }));\nconst websocket_1 = __webpack_require__(/*! ../websocket */ \"./src/websocket.ts\");\nconst username = localStorage.getItem('username');\nif (!username) {\n    window.location.href = 'index.html';\n}\nelse {\n    const userDisplay = document.querySelector('.username');\n    if (userDisplay) {\n        userDisplay.textContent = `User: ${username}`;\n    }\n    const wsClient = new websocket_1.WebSocketClient(username);\n    function sendChatMessage(text) {\n        const message = {\n            type: 'CHAT_MESSAGE',\n            payload: {\n                username,\n                text,\n                timestamp: new Date().toISOString(),\n            },\n        };\n        wsClient.sendMessage(message);\n    }\n    // const input = document.createElement('input');\n    // input.placeholder = 'Type a message...';\n    // document.body.appendChild(input);\n    // input.addEventListener('keypress', (e) => {\n    //     if (e.key === 'Enter' && input.value.trim() !== '') {\n    //         sendChatMessage(input.value);\n    //         input.value = '';\n    //     }\n    // });\n    const logoutBtn = document.querySelector('.log-out-btn');\n    logoutBtn.addEventListener('click', () => {\n        wsClient.closeConnection();\n        localStorage.removeItem('username');\n        window.location.href = 'index.html';\n    });\n}\nconst infoBtn = document.getElementById('info-btn');\nconst infoMessage = document.getElementById('infoMessage');\ninfoBtn === null || infoBtn === void 0 ? void 0 : infoBtn.addEventListener('click', () => {\n    if (infoMessage) {\n        const isVisible = infoMessage.style.display === 'flex';\n        infoMessage.style.display = isVisible ? 'none' : 'flex';\n    }\n});\n\n\n//# sourceURL=webpack://fun-chat/./src/main-page/main-index.ts?");

/***/ }),

/***/ "./src/websocket.ts":
/*!**************************!*\
  !*** ./src/websocket.ts ***!
  \**************************/
/***/ ((__unused_webpack_module, exports) => {

eval("\nObject.defineProperty(exports, \"__esModule\", ({ value: true }));\nexports.WebSocketClient = void 0;\nclass WebSocketClient {\n    constructor(username) {\n        this.username = username;\n        this.socket = new WebSocket('ws://localhost:4000');\n        this.socket.addEventListener('open', () => {\n            console.log('WebSocket connection opened');\n            this.sendMessage({\n                type: 'USER_LOGIN',\n                payload: {\n                    username: this.username,\n                },\n            });\n        });\n        this.socket.addEventListener('message', (event) => {\n            const message = JSON.parse(event.data);\n            console.log('Received message:', message);\n        });\n        this.socket.addEventListener('close', () => {\n            console.log('WebSocket connection closed');\n        });\n        this.socket.addEventListener('error', (error) => {\n            console.error('WebSocket error:', error);\n        });\n    }\n    sendMessage(message) {\n        if (this.socket.readyState === WebSocket.OPEN) {\n            this.socket.send(JSON.stringify(message));\n        }\n        else {\n            console.warn('WebSocket not open. Message not sent.');\n        }\n    }\n    closeConnection() {\n        this.socket.close();\n    }\n}\nexports.WebSocketClient = WebSocketClient;\n\n\n//# sourceURL=webpack://fun-chat/./src/websocket.ts?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main-page/main-index.ts");
/******/ 	
/******/ })()
;