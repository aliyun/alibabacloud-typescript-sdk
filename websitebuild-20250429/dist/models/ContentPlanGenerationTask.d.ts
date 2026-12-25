import * as $dara from '@darabonba/typescript';
export declare class ContentPlanGenerationTaskAnalysisModules extends $dara.Model {
    content?: string;
    keyQuestions?: string[];
    title?: string;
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
export declare class ContentPlanGenerationTaskAnalysis extends $dara.Model {
    modules?: ContentPlanGenerationTaskAnalysisModules[];
    referenceWritingNotes?: string[];
    summary?: string;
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
export declare class ContentPlanGenerationTask extends $dara.Model {
    analysis?: ContentPlanGenerationTaskAnalysis;
    analysisTaskId?: string;
    configRevision?: number;
    diagnosisTaskId?: string;
    errorCode?: string;
    errorMessage?: string;
    planId?: string;
    progress?: number;
    projectId?: string;
    reportConfigRevision?: number;
    staleConfig?: boolean;
    status?: string;
    submittedAt?: number;
    taskId?: string;
    taskType?: string;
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
