import * as $dara from '@darabonba/typescript';
export declare class PromotionActivity extends $dara.Model {
    activityCode?: string;
    activityName?: string;
    activityType?: string;
    consumedQuota?: number;
    createTime?: string;
    createdBy?: string;
    eligibilityConfig?: string;
    endDate?: string;
    offerConfig?: string;
    offerConfigSummary?: string;
    remainingQuota?: number;
    startDate?: string;
    status?: string;
    totalQuota?: number;
    touchpointConfig?: string;
    updateTime?: string;
    updatedBy?: string;
    warningThreshold?: number;
    static names(): {
        [key: string]: string;
    };
    static types(): {
        [key: string]: any;
    };
    validate(): void;
    constructor(map?: {
        [key: string]: any;
    });
}
