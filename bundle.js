/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/style.css":
/*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/style.css ***!
  \*************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.garage-item {
  display: flex;
  flex-direction: column;
}
.garage-item .garage-item-buttons-title {
  display: flex;
  flex-direction: row;
}
.garage-item .garage-item-buttons-title button {
  margin: 10px;
}
.garage-item .garage-item-buttons-title p {
  margin: 10px;
}
.garage-item .garage-car-road {
  display: flex;
  flex-flow: row;
  justify-content: start;
  padding-right: 150px;
}
.garage-item .garage-car-road .engine-btns {
  display: flex;
}
.garage-item .garage-car-road .engine-btns .garage {
  padding: 10px;
  margin: 10px;
}
.garage-item .garage-car-road .icon-car {
  position: relative;
  transition: transform 0.1s linear;
  will-change: transform;
}
.garage-item .garage-car-road .icon-flag {
  position: absolute;
  right: 150px;
}
.garage-item .road-stripe {
  overflow: hidden;
}
.garage-item .road-stripe p {
  white-space: nowrap;
}/*# sourceMappingURL=style.css.map */`, "",{"version":3,"sources":["webpack://./src/style.scss","webpack://./src/style.css"],"names":[],"mappings":"AAAA;EACI,aAAA;EACA,sBAAA;ACCJ;ADCI;EACI,aAAA;EACA,mBAAA;ACCR;ADCQ;EACI,YAAA;ACCZ;ADEQ;EACI,YAAA;ACAZ;ADII;EACI,aAAA;EACA,cAAA;EACA,sBAAA;EACA,oBAAA;ACFR;ADIQ;EACI,aAAA;ACFZ;ADIY;EACI,aAAA;EACA,YAAA;ACFhB;ADMQ;EACI,kBAAA;EACA,iCAAA;EACA,sBAAA;ACJZ;ADMQ;EACI,kBAAA;EACA,YAAA;ACJZ;ADSI;EACI,gBAAA;ACPR;ADSQ;EACI,mBAAA;ACPZ,CAAA,oCAAA","sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/api.js":
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/***/ ((module) => {



/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/sourceMaps.js":
/*!************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/sourceMaps.js ***!
  \************************************************************/
/***/ ((module) => {



module.exports = function (item) {
  var content = item[1];
  var cssMapping = item[3];
  if (!cssMapping) {
    return content;
  }
  if (typeof btoa === "function") {
    var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(cssMapping))));
    var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
    var sourceMapping = "/*# ".concat(data, " */");
    return [content].concat([sourceMapping]).join("\n");
  }
  return [content].join("\n");
};

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
/***/ ((module) => {



var stylesInDOM = [];
function getIndexByIdentifier(identifier) {
  var result = -1;
  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }
  return result;
}
function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };
    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }
    identifiers.push(identifier);
  }
  return identifiers;
}
function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);
  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }
      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };
  return updater;
}
module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];
    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }
    var newLastIdentifiers = modulesToDom(newList, options);
    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];
      var _index = getIndexByIdentifier(_identifier);
      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();
        stylesInDOM.splice(_index, 1);
      }
    }
    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
/***/ ((module) => {



var memo = {};

/* istanbul ignore next  */
function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target);

    // Special case to return head of iframe instead of iframe itself
    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }
    memo[target] = styleTarget;
  }
  return memo[target];
}

/* istanbul ignore next  */
function insertBySelector(insert, style) {
  var target = getTarget(insert);
  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }
  target.appendChild(style);
}
module.exports = insertBySelector;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
/***/ ((module) => {



/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}
module.exports = insertStyleElement;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {



/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;
  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}
module.exports = setAttributesWithoutAttributes;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
/***/ ((module) => {



/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";
  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }
  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }
  var needLayer = typeof obj.layer !== "undefined";
  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }
  css += obj.css;
  if (needLayer) {
    css += "}";
  }
  if (obj.media) {
    css += "}";
  }
  if (obj.supports) {
    css += "}";
  }
  var sourceMap = obj.sourceMap;
  if (sourceMap && typeof btoa !== "undefined") {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  }

  // For old IE
  /* istanbul ignore if  */
  options.styleTagTransform(css, styleElement, options.options);
}
function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }
  styleElement.parentNode.removeChild(styleElement);
}

/* istanbul ignore next  */
function domAPI(options) {
  if (typeof document === "undefined") {
    return {
      update: function update() {},
      remove: function remove() {}
    };
  }
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}
module.exports = domAPI;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
/***/ ((module) => {



/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }
    styleElement.appendChild(document.createTextNode(css));
  }
}
module.exports = styleTagTransform;

/***/ }),

/***/ "./src/assets/svg.ts":
/*!***************************!*\
  !*** ./src/assets/svg.ts ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SVG_CAR: () => (/* binding */ SVG_CAR),
/* harmony export */   SVG_FLAG: () => (/* binding */ SVG_FLAG)
/* harmony export */ });
const SVG_CAR = `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M15.9987 37.3331C18.9442 37.3331 21.332 39.721 21.332 42.6665C21.332 45.612 18.9442 47.9999 15.9987 47.9999C13.0532 47.9999 10.6654 45.612 10.6654 42.6665C10.6654 39.721 13.0532 37.3331 15.9987 37.3331ZM46.6654 37.3331C49.6109 37.3331 51.9987 39.721 51.9987 42.6665C51.9987 45.612 49.6109 47.9999 46.6654 47.9999C43.7199 47.9999 41.332 45.612 41.332 42.6665C41.332 39.721 43.7199 37.3331 46.6654 37.3331ZM35.5542 18.6665L36.2654 19.1999L46.4974 26.8745L54.6255 28.9078C56.8602 29.4665 58.4669 31.389 58.6483 33.6535L58.6654 34.0819V43.4153L56.6454 43.9203L54.4622 44.4661C54.5976 43.8758 54.6658 43.2721 54.6654 42.6665C54.6654 38.2483 51.0837 34.6665 46.6654 34.6665C42.2472 34.6665 38.6654 38.2483 38.6654 42.6665C38.6654 43.6015 38.8258 44.4991 39.1207 45.3333H23.5434C23.8457 44.4767 23.9996 43.5748 23.9987 42.6665C23.9987 38.2483 20.417 34.6665 15.9987 34.6665C11.5804 34.6665 7.99866 38.2483 7.99866 42.6665C7.99866 43.072 8.02891 43.4704 8.08703 43.8596L5.33203 41.1044V28.3678L5.95016 27.626L12.6168 19.626L13.4164 18.6665H35.5542ZM33.7774 23.9999H15.9134L11.4697 29.3331H37.332L38.856 27.8091L33.7774 23.9999Z" fill="black"/>
</svg>
`;
const SVG_FLAG = `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.668 13.3332C10.668 12.9786 10.7388 12.6276 10.8762 12.3006C11.0135 11.9737 11.2147 11.6775 11.468 11.4292C14.3742 8.58027 18.2569 6.94585 22.3257 6.85866C26.3945 6.77146 30.3437 8.23805 33.3693 10.9599L34.3053 11.8346C36.2504 13.5388 38.7485 14.4784 41.3346 14.4784C43.9208 14.4784 46.4188 13.5388 48.364 11.8346L49.028 11.2292C50.6546 9.94123 53.1 10.9706 53.3213 13.0319L53.3346 13.3332V37.3332C53.3346 37.6878 53.2638 38.0389 53.1264 38.3658C52.9891 38.6928 52.7879 38.989 52.5346 39.2372C49.6284 42.0862 45.7457 43.7206 41.6769 43.8078C37.6081 43.895 33.6589 42.4284 30.6333 39.7066L29.6973 38.8319C27.8134 37.1812 25.4087 36.2462 22.9046 36.1906C20.4004 36.135 17.9566 36.9625 16.0013 38.5279V55.9999C16.0005 56.6796 15.7403 57.3333 15.2737 57.8275C14.8071 58.3218 14.1694 58.6192 13.4909 58.659C12.8124 58.6989 12.1443 58.4781 11.6231 58.0419C11.1019 57.6056 10.7669 56.9868 10.6866 56.3119L10.668 55.9999V13.3332Z" fill="black"/>
</svg>
`;


/***/ }),

/***/ "./src/engine/drive-mode.ts":
/*!**********************************!*\
  !*** ./src/engine/drive-mode.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   driveCar: () => (/* binding */ driveCar),
/* harmony export */   returnCarToStart: () => (/* binding */ returnCarToStart)
/* harmony export */ });
//switch car to drive mode
function driveCar(carId, velocity, distance, onFinish, shouldStop) {
    const carElement = document.getElementById(`svg${carId}`);
    let startTime = null;
    const duration = (distance / velocity) * 100;
    function animate(timestamp) {
        if (shouldStop()) {
            console.log(`Анимация остановлена для машины ${carId}`);
            return;
        }
        if (!startTime)
            startTime = timestamp;
        const elapsedTime = timestamp - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        const translateX = progress * distance;
        if (carElement) {
            carElement.style.transform = `translateX(${translateX}px)`;
        }
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
        else {
            onFinish();
        }
    }
    requestAnimationFrame(animate);
}
function returnCarToStart(carId) {
    const carElement = document.getElementById(`svg${carId}`);
    if (carElement) {
        carElement.style.transform = `translateX(0px)`;
    }
}


/***/ }),

/***/ "./src/engine/start-stop-engine.ts":
/*!*****************************************!*\
  !*** ./src/engine/start-stop-engine.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   setStartEngineListeners: () => (/* binding */ setStartEngineListeners),
/* harmony export */   setStopEngineListeners: () => (/* binding */ setStopEngineListeners),
/* harmony export */   startStopEngine: () => (/* binding */ startStopEngine)
/* harmony export */ });
/* harmony import */ var _drive_mode__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./drive-mode */ "./src/engine/drive-mode.ts");
//Starts or stops engine of specified car, and returns it's actual velocity and distance.

const carStates = new Map();
function startStopEngine(carId, statusEngine) {
    const url = `http://localhost:3000/engine?id=${carId}&status=${statusEngine}`;
    fetch(url, {
        method: 'PATCH',
    })
        .then(res => {
        if (!res.ok) {
            return res.text().then(text => { throw new Error(text); });
        }
        return res.json();
    })
        .then(data => {
        if (statusEngine === 'started') {
            const carElement = document.getElementById(`svg${carId}`);
            const garageCarRoad = carElement === null || carElement === void 0 ? void 0 : carElement.closest('.garage-car-road');
            const distance = garageCarRoad.offsetWidth - 200;
            const velocity = data.velocity;
            carStates.set(carId, { isDriving: true, isAtStart: false });
            // updateButtonStates();
            let allowDrive = true;
            (0,_drive_mode__WEBPACK_IMPORTED_MODULE_0__.driveCar)(carId, velocity, distance, () => {
                if (allowDrive) {
                    console.log(`Машина ${carId} доехала до финиша`);
                    carStates.set(carId, { isDriving: false, isAtStart: false });
                }
                else {
                    console.log(`Анимация была прервана для машины ${carId}`);
                    carStates.set(carId, { isDriving: false, isAtStart: true }); // Вернуть на старт
                    (0,_drive_mode__WEBPACK_IMPORTED_MODULE_0__.returnCarToStart)(carId);
                }
                // updateButtonStates();
            }, () => !allowDrive // если запретили ехать — останавливаем
            );
            fetch(`http://localhost:3000/engine?id=${carId}&status=drive`, {
                method: 'PATCH',
            })
                .then(res => res.json())
                .then(driveData => {
                if (driveData.success !== true) {
                    throw new Error("Drive unsuccessful");
                }
                console.log(`Drive успешен для машины ${carId}`);
            })
                .catch(err => {
                console.error(`Ошибка в drive для машины ${carId}:`, err.message);
                allowDrive = false;
            });
        }
        if (statusEngine === 'stopped') {
            (0,_drive_mode__WEBPACK_IMPORTED_MODULE_0__.returnCarToStart)(carId);
            carStates.set(carId, { isDriving: false, isAtStart: true });
            // updateButtonStates();
        }
    });
}
function setStartEngineListeners() {
    const garageAButtons = document.querySelectorAll('.garageA');
    garageAButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const carId = button.id;
            if (!carStates.has(Number(carId))) {
                carStates.set(Number(carId), { isDriving: false, isAtStart: true });
            }
            if (carId) {
                console.log('Старт двигателя машины номер:', carId);
                startStopEngine(Number(carId), 'started');
            }
        });
    });
    // updateButtonStates();
}
function setStopEngineListeners() {
    const garageBButtons = document.querySelectorAll('.garageB');
    garageBButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const carId = button.id;
            if (carId) {
                console.log('Возвращение на старт:', carId);
                startStopEngine(Number(carId), 'stopped');
            }
        });
    });
    // updateButtonStates();
}
// function updateButtonStates() {
//     const garageAButtons = document.querySelectorAll('.garageA') as NodeListOf<HTMLButtonElement>;
//     const garageBButtons = document.querySelectorAll('.garageB') as NodeListOf<HTMLButtonElement>;
//     garageAButtons.forEach((button) => {
//         const carId = parseInt(button.id);
//         const carState = carStates.get(carId);
//         button.disabled = !(carState?.isAtStart);
//     });
//     garageBButtons.forEach((button) => {
//         const carId = parseInt(button.id);
//         const carState = carStates.get(carId);
//         button.disabled = carState?.isAtStart ?? true;
//     });
// }


/***/ }),

/***/ "./src/garage/create-car.ts":
/*!**********************************!*\
  !*** ./src/garage/create-car.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createCar: () => (/* binding */ createCar)
/* harmony export */ });
/* harmony import */ var _get_cars__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./get-cars */ "./src/garage/get-cars.ts");

function createCar() {
    const createTextValue = document.getElementById('createText').value;
    const createColorValue = document.getElementById('createColor').value;
    console.log('Название:', createTextValue);
    console.log('Цвет:', createColorValue);
    fetch('http://localhost:3000/garage', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: createTextValue,
            color: createColorValue,
        })
    })
        .then(res => res.json())
        .then(data => {
        (0,_get_cars__WEBPACK_IMPORTED_MODULE_0__.getCars)();
        document.getElementById('createText').value = '';
        document.getElementById('createColor').value = '#000000';
    });
}


/***/ }),

/***/ "./src/garage/get-cars.ts":
/*!********************************!*\
  !*** ./src/garage/get-cars.ts ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getCars: () => (/* binding */ getCars),
/* harmony export */   getCarsCount: () => (/* binding */ getCarsCount),
/* harmony export */   getTotalPages: () => (/* binding */ getTotalPages)
/* harmony export */ });
/* harmony import */ var _assets_svg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../assets/svg */ "./src/assets/svg.ts");
/* harmony import */ var _select_car__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./select-car */ "./src/garage/select-car.ts");
/* harmony import */ var _remove_car__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./remove-car */ "./src/garage/remove-car.ts");
/* harmony import */ var _pagination__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./pagination */ "./src/garage/pagination.ts");
/* harmony import */ var _engine_start_stop_engine__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../engine/start-stop-engine */ "./src/engine/start-stop-engine.ts");
//get cars from garage
let carsCount = null;
let totalPages = 1;






function createElement(tag, className) {
    const el = document.createElement(tag);
    el.classList.add(className);
    return el;
}
function getCars(currentPage = 1, limit = 7) {
    const url = `http://localhost:3000/garage?_page=${currentPage}&_limit=${limit}`;
    fetch(url, {
        method: 'GET',
    })
        .then(res => {
        //get number of cars in garage
        const count = res.headers.get('X-Total-Count');
        carsCount = count ? Number(count) : 0;
        //get total number of pages
        totalPages = Math.ceil(carsCount / limit);
        (0,_pagination__WEBPACK_IMPORTED_MODULE_3__.updatePagination)();
        //set number of cars for garage title
        const garageTitle = document.getElementById('garage-title');
        if (garageTitle) {
            garageTitle.innerHTML = `GARAGE (${carsCount})`;
        }
        //set page number
        const pageNumber = document.getElementById('page-number');
        if (pageNumber) {
            pageNumber.innerHTML = `Page #${currentPage}`;
        }
        return res.json();
    })
        .then(data => {
        var _a;
        //get cars from garage
        const garageList = document.getElementById('garage-list');
        if (garageList) {
            garageList.innerHTML = '';
        }
        for (let i = 0; i < data.length; i += 1) {
            const garageItem = createElement('div', 'garage-item');
            const garageItemButtonsTitle = createElement('div', 'garage-item-buttons-title');
            const selectBtn = createElement('button', 'select-btn');
            selectBtn.innerHTML = 'SELECT';
            selectBtn.id = data[i].id;
            const removeBtn = createElement('button', 'remove-btn');
            removeBtn.innerHTML = 'REMOVE';
            removeBtn.id = data[i].id;
            const titleCar = createElement('p', 'car-title');
            titleCar.innerHTML = data[i].name;
            garageItemButtonsTitle.append(selectBtn, removeBtn, titleCar);
            const garageCarRoad = createElement('div', 'garage-car-road');
            const engineBtns = createElement('div', 'engine-btns');
            const garageAButton = createElement('button', 'garageA');
            garageAButton.innerHTML = 'A';
            garageAButton.id = data[i].id;
            const garageBButton = createElement('button', 'garageB');
            garageBButton.innerHTML = 'B';
            garageBButton.id = data[i].id;
            engineBtns.append(garageAButton, garageBButton);
            const iconCar = createElement('div', 'icon-car');
            iconCar.innerHTML = _assets_svg__WEBPACK_IMPORTED_MODULE_0__.SVG_CAR;
            iconCar.id = 'svg' + data[i].id;
            const iconFlag = createElement('div', 'icon-flag');
            iconFlag.innerHTML = _assets_svg__WEBPACK_IMPORTED_MODULE_0__.SVG_FLAG;
            garageCarRoad.append(engineBtns, iconCar, iconFlag);
            const roadStripe = createElement('div', 'road-stripe');
            const stripe = createElement('p', 'stripe');
            stripe.innerHTML = '--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------';
            roadStripe.appendChild(stripe);
            garageItem.append(garageItemButtonsTitle, garageCarRoad, roadStripe);
            const carSvg = iconCar.querySelector('svg');
            const flagSvg = iconFlag.querySelector('svg');
            (_a = carSvg === null || carSvg === void 0 ? void 0 : carSvg.querySelector('path')) === null || _a === void 0 ? void 0 : _a.setAttribute('fill', data[i].color);
            garageList === null || garageList === void 0 ? void 0 : garageList.appendChild(garageItem);
            // selectCar();
        }
        (0,_select_car__WEBPACK_IMPORTED_MODULE_1__.selectCarListeners)();
        (0,_remove_car__WEBPACK_IMPORTED_MODULE_2__.setRemoveListeners)();
        (0,_pagination__WEBPACK_IMPORTED_MODULE_3__.updatePagination)();
        (0,_engine_start_stop_engine__WEBPACK_IMPORTED_MODULE_4__.setStartEngineListeners)();
        (0,_engine_start_stop_engine__WEBPACK_IMPORTED_MODULE_4__.setStopEngineListeners)();
    });
}
function getCarsCount() {
    return carsCount;
}
function getTotalPages() {
    return totalPages;
}


/***/ }),

/***/ "./src/garage/pagination.ts":
/*!**********************************!*\
  !*** ./src/garage/pagination.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   updatePagination: () => (/* binding */ updatePagination)
/* harmony export */ });
/* harmony import */ var _get_cars__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./get-cars */ "./src/garage/get-cars.ts");
var _a, _b;
let currentPage = 1;

//event Listeners for PREV and NEXT buttnos
function updatePagination() {
    const totalPages = (0,_get_cars__WEBPACK_IMPORTED_MODULE_0__.getTotalPages)();
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    currentPage === 1 ? prevBtn.disabled = true : prevBtn.disabled = false;
    currentPage === totalPages ? nextBtn.disabled = true : nextBtn.disabled = false;
}
(_a = document.getElementById('prev-btn')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage -= 1;
        (0,_get_cars__WEBPACK_IMPORTED_MODULE_0__.getCars)(currentPage);
        updatePagination();
    }
});
(_b = document.getElementById('next-btn')) === null || _b === void 0 ? void 0 : _b.addEventListener('click', () => {
    const totalPages = (0,_get_cars__WEBPACK_IMPORTED_MODULE_0__.getTotalPages)();
    if (currentPage < totalPages) {
        currentPage += 1;
        (0,_get_cars__WEBPACK_IMPORTED_MODULE_0__.getCars)(currentPage);
        updatePagination();
    }
});


/***/ }),

/***/ "./src/garage/remove-car.ts":
/*!**********************************!*\
  !*** ./src/garage/remove-car.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   removeCar: () => (/* binding */ removeCar),
/* harmony export */   setRemoveListeners: () => (/* binding */ setRemoveListeners)
/* harmony export */ });
/* harmony import */ var _get_cars__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./get-cars */ "./src/garage/get-cars.ts");

function removeCar(id) {
    fetch(`http://localhost:3000/garage/${id}`, {
        method: 'DELETE',
    })
        .then(res => res.json())
        .then(data => {
        (0,_get_cars__WEBPACK_IMPORTED_MODULE_0__.getCars)();
        console.log(data);
    });
}
function setRemoveListeners() {
    let removeBtnsArray = Array.from(document.getElementsByClassName('remove-btn'));
    removeBtnsArray.forEach((el) => {
        el.addEventListener('click', () => {
            const id = el.id;
            if (id) {
                removeCar(Number(id));
            }
        });
    });
}


/***/ }),

/***/ "./src/garage/select-car.ts":
/*!**********************************!*\
  !*** ./src/garage/select-car.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getSelectedCarId: () => (/* binding */ getSelectedCarId),
/* harmony export */   selectCarListeners: () => (/* binding */ selectCarListeners)
/* harmony export */ });
//add EventListeners for selecting car
let selectedCarId = null;
function selectCarListeners() {
    const selectButtons = document.querySelectorAll('.select-btn');
    selectButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const carId = button.id;
            if (carId) {
                selectedCarId = Number(carId);
                console.log('Выбрана машина с ID:', selectedCarId);
            }
        });
    });
}
function getSelectedCarId() {
    return selectedCarId;
}


/***/ }),

/***/ "./src/garage/update-car.ts":
/*!**********************************!*\
  !*** ./src/garage/update-car.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   updateCar: () => (/* binding */ updateCar)
/* harmony export */ });
/* harmony import */ var _get_cars__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./get-cars */ "./src/garage/get-cars.ts");
/* harmony import */ var _select_car__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./select-car */ "./src/garage/select-car.ts");


function updateCar() {
    const selectedId = (0,_select_car__WEBPACK_IMPORTED_MODULE_1__.getSelectedCarId)();
    if (!selectedId) {
        console.log('Машина не выбрана!');
        return;
    }
    const updateTextValue = document.getElementById('updateText').value;
    const updateColorValue = document.getElementById('updateColor').value;
    console.log('ID обновленной машины:', selectedId);
    console.log('Название:', updateTextValue);
    console.log('Цвет:', updateColorValue);
    fetch(`http://localhost:3000/garage/${selectedId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: updateTextValue,
            color: updateColorValue,
        })
    })
        .then(res => res.json())
        .then(data => {
        (0,_get_cars__WEBPACK_IMPORTED_MODULE_0__.getCars)();
        document.getElementById('updateText').value = '';
        document.getElementById('updateColor').value = '#000000';
    });
}


/***/ }),

/***/ "./src/style.css":
/*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./style.css */ "./node_modules/css-loader/dist/cjs.js!./src/style.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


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
/******/ 			id: moduleId,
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
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ "./src/style.css");
/* harmony import */ var _garage_get_cars__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./garage/get-cars */ "./src/garage/get-cars.ts");
/* harmony import */ var _garage_create_car__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./garage/create-car */ "./src/garage/create-car.ts");
/* harmony import */ var _garage_select_car__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./garage/select-car */ "./src/garage/select-car.ts");
/* harmony import */ var _garage_update_car__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./garage/update-car */ "./src/garage/update-car.ts");
/* harmony import */ var _engine_start_stop_engine__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./engine/start-stop-engine */ "./src/engine/start-stop-engine.ts");
var _a, _b;






fetch('http://localhost:3000/garage')
    .then(res => res.json())
    .then(data => console.log(data));
//create car button
(_a = document.getElementById('create-btn')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', () => {
    console.log('Клик по кнопке Создать!');
    (0,_garage_create_car__WEBPACK_IMPORTED_MODULE_2__.createCar)();
});
//update car button event listener
(_b = document.getElementById('update-btn')) === null || _b === void 0 ? void 0 : _b.addEventListener('click', () => {
    console.log('Обновление машшины:)');
    (0,_garage_update_car__WEBPACK_IMPORTED_MODULE_4__.updateCar)();
});
document.addEventListener('DOMContentLoaded', () => {
    (0,_garage_get_cars__WEBPACK_IMPORTED_MODULE_1__.getCars)(1, 7);
    (0,_garage_select_car__WEBPACK_IMPORTED_MODULE_3__.selectCarListeners)();
});

})();

/******/ })()
;
//# sourceMappingURL=bundle.js.map