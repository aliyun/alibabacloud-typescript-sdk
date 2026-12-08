"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListContextDatabaseSyncSourceTreeNodesResponseBody = exports.ListContextDatabaseSyncSourceTreeNodesResponseBodyData = void 0;
// This file is auto-generated, don't edit it
const $dara = __importStar(require("@darabonba/typescript"));
class ListContextDatabaseSyncSourceTreeNodesResponseBodyData extends $dara.Model {
    static names() {
        return {
            childrenDiscoveredAt: 'ChildrenDiscoveredAt',
            discoveredAt: 'DiscoveredAt',
            expanded: 'Expanded',
            extension: 'Extension',
            hasChildren: 'HasChildren',
            kind: 'Kind',
            nodeKey: 'NodeKey',
            parentKey: 'ParentKey',
            staleAt: 'StaleAt',
            title: 'Title',
            unsupportedReason: 'UnsupportedReason',
        };
    }
    static types() {
        return {
            childrenDiscoveredAt: 'string',
            discoveredAt: 'string',
            expanded: 'boolean',
            extension: 'string',
            hasChildren: 'boolean',
            kind: 'string',
            nodeKey: 'string',
            parentKey: 'string',
            staleAt: 'string',
            title: 'string',
            unsupportedReason: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.ListContextDatabaseSyncSourceTreeNodesResponseBodyData = ListContextDatabaseSyncSourceTreeNodesResponseBodyData;
class ListContextDatabaseSyncSourceTreeNodesResponseBody extends $dara.Model {
    static names() {
        return {
            code: 'Code',
            data: 'Data',
            httpStatusCode: 'HttpStatusCode',
            message: 'Message',
            requestId: 'RequestId',
            success: 'Success',
        };
    }
    static types() {
        return {
            code: 'string',
            data: { 'type': 'array', 'itemType': ListContextDatabaseSyncSourceTreeNodesResponseBodyData },
            httpStatusCode: 'number',
            message: 'string',
            requestId: 'string',
            success: 'boolean',
        };
    }
    validate() {
        if (Array.isArray(this.data)) {
            $dara.Model.validateArray(this.data);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.ListContextDatabaseSyncSourceTreeNodesResponseBody = ListContextDatabaseSyncSourceTreeNodesResponseBody;
//# sourceMappingURL=ListContextDatabaseSyncSourceTreeNodesResponseBody.js.map