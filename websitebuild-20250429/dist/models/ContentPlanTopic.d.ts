import * as $dara from '@darabonba/typescript';
export declare class ContentPlanTopic extends $dara.Model {
    articleConversationId?: string;
    articleId?: string;
    articleStatus?: string;
    /**
     * @example
     * BOTH
     */
    deliveryMode?: string;
    diagnosisReferences?: string[];
    direction?: string;
    failReason?: string;
    needsAttention?: boolean;
    /**
     * @example
     * PLAN
     */
    originType?: string;
    planId?: string;
    /**
     * @example
     * WS20261126000000000002
     */
    plannedWebsiteId?: string;
    projectId?: string;
    rationale?: string;
    recommendedChannels?: string[];
    scheduledAt?: string;
    skipReason?: string;
    /**
     * @example
     * PENDING
     */
    socialStatus?: string;
    status?: string;
    title?: string;
    topicId?: string;
    /**
     * @example
     * draft_example001
     */
    websiteDraftId?: string;
    /**
     * @example
     * 1
     */
    websiteDraftVersion?: number;
    /**
     * @example
     * WS20261126000000000001
     */
    websiteId?: string;
    /**
     * @example
     * SUCCESS
     */
    websiteStatus?: string;
    writingDirection?: string;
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
