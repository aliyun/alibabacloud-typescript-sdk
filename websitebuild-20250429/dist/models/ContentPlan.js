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
exports.ContentPlan = void 0;
// This file is auto-generated, don't edit it
const $dara = __importStar(require("@darabonba/typescript"));
class ContentPlan extends $dara.Model {
    static names() {
        return {
            additionalRequirements: 'AdditionalRequirements',
            analysisTaskId: 'AnalysisTaskId',
            configRevision: 'ConfigRevision',
            deliveryMode: 'DeliveryMode',
            diagnosisCompletedAt: 'DiagnosisCompletedAt',
            diagnosisTaskId: 'DiagnosisTaskId',
            diagnosisType: 'DiagnosisType',
            endDate: 'EndDate',
            generationTaskId: 'GenerationTaskId',
            planId: 'PlanId',
            projectId: 'ProjectId',
            publishFrequency: 'PublishFrequency',
            reportConfigRevision: 'ReportConfigRevision',
            startDate: 'StartDate',
            status: 'Status',
            summary: 'Summary',
            supersededBy: 'SupersededBy',
            timezone: 'Timezone',
            websiteId: 'WebsiteId',
            weekdays: 'Weekdays',
        };
    }
    static types() {
        return {
            additionalRequirements: 'string',
            analysisTaskId: 'string',
            configRevision: 'number',
            deliveryMode: 'string',
            diagnosisCompletedAt: 'number',
            diagnosisTaskId: 'string',
            diagnosisType: 'string',
            endDate: 'string',
            generationTaskId: 'string',
            planId: 'string',
            projectId: 'string',
            publishFrequency: 'number',
            reportConfigRevision: 'number',
            startDate: 'string',
            status: 'string',
            summary: 'string',
            supersededBy: 'string',
            timezone: 'string',
            websiteId: 'string',
            weekdays: { 'type': 'array', 'itemType': 'number' },
        };
    }
    validate() {
        if (Array.isArray(this.weekdays)) {
            $dara.Model.validateArray(this.weekdays);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.ContentPlan = ContentPlan;
//# sourceMappingURL=ContentPlan.js.map