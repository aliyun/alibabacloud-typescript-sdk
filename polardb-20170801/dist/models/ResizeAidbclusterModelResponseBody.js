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
exports.ResizeAIDBClusterModelResponseBody = exports.ResizeAIDBClusterModelResponseBodyPricingPreview = void 0;
// This file is auto-generated, don't edit it
const $dara = __importStar(require("@darabonba/typescript"));
class ResizeAIDBClusterModelResponseBodyPricingPreview extends $dara.Model {
    static names() {
        return {
            currency: 'Currency',
            currentPrice: 'CurrentPrice',
            plannedPrice: 'PlannedPrice',
            pricingCycle: 'PricingCycle',
        };
    }
    static types() {
        return {
            currency: 'string',
            currentPrice: 'string',
            plannedPrice: 'string',
            pricingCycle: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.ResizeAIDBClusterModelResponseBodyPricingPreview = ResizeAIDBClusterModelResponseBodyPricingPreview;
class ResizeAIDBClusterModelResponseBody extends $dara.Model {
    static names() {
        return {
            currentCapacity: 'CurrentCapacity',
            DBClusterId: 'DBClusterId',
            dryRun: 'DryRun',
            plannedCapacity: 'PlannedCapacity',
            poolHitCapacity: 'PoolHitCapacity',
            poolHitRatio: 'PoolHitRatio',
            pricingPreview: 'PricingPreview',
            requestId: 'RequestId',
            requiredDelta: 'RequiredDelta',
            targetCapacity: 'TargetCapacity',
        };
    }
    static types() {
        return {
            currentCapacity: 'number',
            DBClusterId: 'string',
            dryRun: 'boolean',
            plannedCapacity: 'number',
            poolHitCapacity: 'number',
            poolHitRatio: 'number',
            pricingPreview: ResizeAIDBClusterModelResponseBodyPricingPreview,
            requestId: 'string',
            requiredDelta: 'number',
            targetCapacity: 'number',
        };
    }
    validate() {
        if (this.pricingPreview && typeof this.pricingPreview.validate === 'function') {
            this.pricingPreview.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.ResizeAIDBClusterModelResponseBody = ResizeAIDBClusterModelResponseBody;
//# sourceMappingURL=ResizeAidbclusterModelResponseBody.js.map