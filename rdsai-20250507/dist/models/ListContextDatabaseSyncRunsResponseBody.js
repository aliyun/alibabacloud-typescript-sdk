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
exports.ListContextDatabaseSyncRunsResponseBody = exports.ListContextDatabaseSyncRunsResponseBodyData = exports.ListContextDatabaseSyncRunsResponseBodyDataRuns = exports.ListContextDatabaseSyncRunsResponseBodyDataRunsSummary = exports.ListContextDatabaseSyncRunsResponseBodyDataRunsSummaryNodes = void 0;
// This file is auto-generated, don't edit it
const $dara = __importStar(require("@darabonba/typescript"));
class ListContextDatabaseSyncRunsResponseBodyDataRunsSummaryNodes extends $dara.Model {
    static names() {
        return {
            applied: 'Applied',
            blocked: 'Blocked',
            conflicts: 'Conflicts',
            deletePending: 'DeletePending',
            deleted: 'Deleted',
            observed: 'Observed',
            retained: 'Retained',
            scanComplete: 'ScanComplete',
            targetAbsent: 'TargetAbsent',
        };
    }
    static types() {
        return {
            applied: 'number',
            blocked: 'number',
            conflicts: 'number',
            deletePending: 'number',
            deleted: 'number',
            observed: 'number',
            retained: 'number',
            scanComplete: 'boolean',
            targetAbsent: 'number',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.ListContextDatabaseSyncRunsResponseBodyDataRunsSummaryNodes = ListContextDatabaseSyncRunsResponseBodyDataRunsSummaryNodes;
class ListContextDatabaseSyncRunsResponseBodyDataRunsSummary extends $dara.Model {
    static names() {
        return {
            cancelled: 'Cancelled',
            deferred: 'Deferred',
            failed: 'Failed',
            metadataUpdated: 'MetadataUpdated',
            nodes: 'Nodes',
            processing: 'Processing',
            skipped: 'Skipped',
            unchanged: 'Unchanged',
            uploadAccepted: 'UploadAccepted',
            uploaded: 'Uploaded',
        };
    }
    static types() {
        return {
            cancelled: 'number',
            deferred: 'number',
            failed: 'number',
            metadataUpdated: 'number',
            nodes: ListContextDatabaseSyncRunsResponseBodyDataRunsSummaryNodes,
            processing: 'number',
            skipped: 'number',
            unchanged: 'number',
            uploadAccepted: 'number',
            uploaded: 'number',
        };
    }
    validate() {
        if (this.nodes && typeof this.nodes.validate === 'function') {
            this.nodes.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.ListContextDatabaseSyncRunsResponseBodyDataRunsSummary = ListContextDatabaseSyncRunsResponseBodyDataRunsSummary;
class ListContextDatabaseSyncRunsResponseBodyDataRuns extends $dara.Model {
    static names() {
        return {
            attempt: 'Attempt',
            cancelRequestedAt: 'CancelRequestedAt',
            dryRun: 'DryRun',
            finishedAt: 'FinishedAt',
            force: 'Force',
            jobConfigVersion: 'JobConfigVersion',
            jobId: 'JobId',
            jobName: 'JobName',
            knowledgeBaseId: 'KnowledgeBaseId',
            lastError: 'LastError',
            pluginRef: 'PluginRef',
            requestId: 'RequestId',
            runId: 'RunId',
            scheduledAt: 'ScheduledAt',
            startedAt: 'StartedAt',
            status: 'Status',
            summary: 'Summary',
            trigger: 'Trigger',
        };
    }
    static types() {
        return {
            attempt: 'number',
            cancelRequestedAt: 'string',
            dryRun: 'boolean',
            finishedAt: 'string',
            force: 'boolean',
            jobConfigVersion: 'number',
            jobId: 'string',
            jobName: 'string',
            knowledgeBaseId: 'string',
            lastError: 'string',
            pluginRef: 'string',
            requestId: 'string',
            runId: 'string',
            scheduledAt: 'string',
            startedAt: 'string',
            status: 'string',
            summary: ListContextDatabaseSyncRunsResponseBodyDataRunsSummary,
            trigger: 'string',
        };
    }
    validate() {
        if (this.summary && typeof this.summary.validate === 'function') {
            this.summary.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.ListContextDatabaseSyncRunsResponseBodyDataRuns = ListContextDatabaseSyncRunsResponseBodyDataRuns;
class ListContextDatabaseSyncRunsResponseBodyData extends $dara.Model {
    static names() {
        return {
            page: 'Page',
            pageSize: 'PageSize',
            runs: 'Runs',
            total: 'Total',
        };
    }
    static types() {
        return {
            page: 'number',
            pageSize: 'number',
            runs: { 'type': 'array', 'itemType': ListContextDatabaseSyncRunsResponseBodyDataRuns },
            total: 'number',
        };
    }
    validate() {
        if (Array.isArray(this.runs)) {
            $dara.Model.validateArray(this.runs);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.ListContextDatabaseSyncRunsResponseBodyData = ListContextDatabaseSyncRunsResponseBodyData;
class ListContextDatabaseSyncRunsResponseBody extends $dara.Model {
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
            data: ListContextDatabaseSyncRunsResponseBodyData,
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
exports.ListContextDatabaseSyncRunsResponseBody = ListContextDatabaseSyncRunsResponseBody;
//# sourceMappingURL=ListContextDatabaseSyncRunsResponseBody.js.map