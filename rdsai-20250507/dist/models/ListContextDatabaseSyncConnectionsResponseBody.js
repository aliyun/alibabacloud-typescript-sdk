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
exports.ListContextDatabaseSyncConnectionsResponseBody = exports.ListContextDatabaseSyncConnectionsResponseBodyData = exports.ListContextDatabaseSyncConnectionsResponseBodyDataConnections = void 0;
// This file is auto-generated, don't edit it
const $dara = __importStar(require("@darabonba/typescript"));
class ListContextDatabaseSyncConnectionsResponseBodyDataConnections extends $dara.Model {
    static names() {
        return {
            authKind: 'AuthKind',
            authState: 'AuthState',
            createdAt: 'CreatedAt',
            displayName: 'DisplayName',
            egressAllowlist: 'EgressAllowlist',
            id: 'Id',
            pluginId: 'PluginId',
            remediation: 'Remediation',
            scopeReport: 'ScopeReport',
            secretFingerprint: 'SecretFingerprint',
            secretUpdatedAt: 'SecretUpdatedAt',
            sourceDomain: 'SourceDomain',
            updatedAt: 'UpdatedAt',
            verifiedAt: 'VerifiedAt',
        };
    }
    static types() {
        return {
            authKind: 'string',
            authState: 'string',
            createdAt: 'string',
            displayName: 'string',
            egressAllowlist: { 'type': 'array', 'itemType': 'string' },
            id: 'string',
            pluginId: 'string',
            remediation: 'string',
            scopeReport: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
            secretFingerprint: 'string',
            secretUpdatedAt: 'string',
            sourceDomain: 'string',
            updatedAt: 'string',
            verifiedAt: 'string',
        };
    }
    validate() {
        if (Array.isArray(this.egressAllowlist)) {
            $dara.Model.validateArray(this.egressAllowlist);
        }
        if (this.scopeReport) {
            $dara.Model.validateMap(this.scopeReport);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.ListContextDatabaseSyncConnectionsResponseBodyDataConnections = ListContextDatabaseSyncConnectionsResponseBodyDataConnections;
class ListContextDatabaseSyncConnectionsResponseBodyData extends $dara.Model {
    static names() {
        return {
            connections: 'Connections',
            page: 'Page',
            pageSize: 'PageSize',
            total: 'Total',
        };
    }
    static types() {
        return {
            connections: { 'type': 'array', 'itemType': ListContextDatabaseSyncConnectionsResponseBodyDataConnections },
            page: 'number',
            pageSize: 'number',
            total: 'number',
        };
    }
    validate() {
        if (Array.isArray(this.connections)) {
            $dara.Model.validateArray(this.connections);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.ListContextDatabaseSyncConnectionsResponseBodyData = ListContextDatabaseSyncConnectionsResponseBodyData;
class ListContextDatabaseSyncConnectionsResponseBody extends $dara.Model {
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
            data: ListContextDatabaseSyncConnectionsResponseBodyData,
            httpStatusCode: 'number',
            message: 'string',
            requestId: 'string',
            success: 'boolean',
        };
    }
    validate() {
        if (this.data && typeof this.data.validate === 'function') {
            this.data.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.ListContextDatabaseSyncConnectionsResponseBody = ListContextDatabaseSyncConnectionsResponseBody;
//# sourceMappingURL=ListContextDatabaseSyncConnectionsResponseBody.js.map