import * as $dara from '@darabonba/typescript';
export declare class BrandKnowledgeDocument extends $dara.Model {
    contentSufficient?: boolean;
    contentType?: string;
    createdAt?: number;
    deletable?: boolean;
    displayTitle?: string;
    docCategory?: string;
    documentId?: string;
    enabled?: boolean;
    errorCode?: string;
    errorMessage?: string;
    fileSize?: number;
    keyTopics?: string[];
    /**
     * @example
     * bkb_example001
     */
    knowledgeBaseId?: string;
    /**
     * @example
     * bkm_example001
     */
    materialId?: string;
    oneLineSummary?: string;
    originalName?: string;
    projectId?: string;
    readyAt?: number;
    status?: string;
    statusMessage?: string;
    summaryErrorCode?: string;
    summaryStatus?: string;
    updatedAt?: number;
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
