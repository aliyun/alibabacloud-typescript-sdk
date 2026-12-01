import * as $dara from '@darabonba/typescript';
export declare class DescribeCommonSandboxTemplatesResponseBodyTemplates extends $dara.Model {
    /**
     * @remarks
     * The default number of CPUs for sandboxes created by using this template.
     *
     * @example
     * 1
     */
    defaultCpu?: string;
    /**
     * @remarks
     * The default disk space for sandboxes created by using this template.
     *
     * @example
     * 30Gi
     */
    defaultDisk?: string;
    /**
     * @remarks
     * The default memory size for sandboxes created by using this template, in Gi.
     *
     * @example
     * 1Gi
     */
    defaultMemory?: string;
    /**
     * @remarks
     * The default number of pre-warmed sandboxes.
     *
     * @example
     * 1
     */
    defaultReplicas?: number;
    /**
     * @remarks
     * The description of the sandbox template.
     *
     * @example
     * Execute user-provided Python code in the sandbox environment. Runs any Python script the user provides and returns the output.
     */
    description?: string;
    /**
     * @remarks
     * The name of the sandbox template.
     *
     * @example
     * desktop
     */
    name?: string;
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
export declare class DescribeCommonSandboxTemplatesResponseBody extends $dara.Model {
    /**
     * @remarks
     * A reserved parameter. You can ignore this parameter.
     *
     * @example
     * None
     */
    maxResults?: number;
    /**
     * @remarks
     * The token that specifies the starting position for the query. If you leave this parameter empty, the query starts from the beginning.
     *
     * @example
     * AAAAAc3HCuYhJi/wvpk4xOr0VLYz/NvD85HpgBeRBCusEIeVQ0dHZH9jr+NP3X9Jx0iSoql55b9nd4PIDm252/a0f+U=
     */
    nextToken?: string;
    /**
     * @remarks
     * Id of the request
     *
     * @example
     * FE9C65D7-930F-57A5-A207-8C396329241C
     */
    requestId?: string;
    /**
     * @remarks
     * The sandbox templates.
     */
    templates?: DescribeCommonSandboxTemplatesResponseBodyTemplates[];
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
