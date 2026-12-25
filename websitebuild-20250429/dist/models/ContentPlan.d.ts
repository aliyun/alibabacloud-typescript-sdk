import * as $dara from '@darabonba/typescript';
export declare class ContentPlan extends $dara.Model {
    additionalRequirements?: string;
    analysisTaskId?: string;
    configRevision?: number;
    /**
     * @example
     * BOTH
     */
    deliveryMode?: string;
    diagnosisCompletedAt?: number;
    diagnosisTaskId?: string;
    diagnosisType?: string;
    endDate?: string;
    generationTaskId?: string;
    planId?: string;
    projectId?: string;
    publishFrequency?: number;
    reportConfigRevision?: number;
    startDate?: string;
    status?: string;
    summary?: string;
    supersededBy?: string;
    timezone?: string;
    /**
     * @example
     * WS20261126000000000001
     */
    websiteId?: string;
    weekdays?: number[];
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
