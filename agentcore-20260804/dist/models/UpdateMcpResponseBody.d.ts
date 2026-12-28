import * as $dara from '@darabonba/typescript';
export declare class UpdateMcpResponseBodyData extends $dara.Model {
    /**
     * @remarks
     * The applied revision.
     *
     * @example
     * 1
     */
    appliedRevision?: number;
    /**
     * @remarks
     * The MCP service ID.
     *
     * @example
     * mcp-server-virtual-1
     */
    mcpServerId?: string;
    /**
     * @remarks
     * The publish task ID.
     *
     * @example
     * task-1234567890
     */
    operationTaskId?: string;
    /**
     * @remarks
     * The target revision.
     *
     * @example
     * 2
     */
    revision?: number;
    /**
     * @remarks
     * The resource status.
     *
     * @example
     * UPDATING
     */
    status?: string;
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
export declare class UpdateMcpResponseBody extends $dara.Model {
    /**
     * @remarks
     * The business status code.
     *
     * @example
     * Success
     */
    code?: string;
    /**
     * @remarks
     * The update result.
     */
    data?: UpdateMcpResponseBodyData;
    /**
     * @remarks
     * The HTTP status code.
     *
     * @example
     * 200
     */
    httpStatusCode?: number;
    /**
     * @remarks
     * The response message.
     *
     * @example
     * Request processed successfully
     */
    message?: string;
    /**
     * @remarks
     * The request ID.
     *
     * @example
     * A1B2C3D4-E5F6-47A8-90AB-CDEF12345678
     */
    requestId?: string;
    /**
     * @remarks
     * Indicates whether the request is successful.
     */
    success?: boolean;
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
