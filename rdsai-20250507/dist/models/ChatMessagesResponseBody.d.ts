import * as $dara from '@darabonba/typescript';
export declare class ChatMessagesResponseBody extends $dara.Model {
    /**
     * @remarks
     * The answer content.
     *
     * @example
     * The disk usage of instance rm-bp14as9914vd3**** that you asked about is 23%, so capacity expansion is not required at this time. If you need to view the detailed configuration or performance monitoring of a specific instance, or perform other operations, let me know your specific requirements
     */
    answer?: string;
    /**
     * @remarks
     * The tool invocation approval status.
     *
     * @example
     * pending
     */
    approvalStatus?: string;
    /**
     * @remarks
     * The tool invocation ID.
     *
     * @example
     * call-example
     */
    callId?: string;
    /**
     * @remarks
     * The conversation ID.
     *
     * @example
     * 9cbbe885-b240-4803-9d15-6781a3fd****
     */
    conversationId?: string;
    /**
     * @remarks
     * The creation time.
     *
     * @example
     * 1763986004
     */
    createdAt?: number;
    /**
     * @remarks
     * The tool invocation description.
     *
     * @example
     * Search ContextDB records
     */
    description?: string;
    /**
     * @remarks
     * The event.
     *
     * @example
     * MysqlIOException
     */
    event?: string;
    /**
     * @remarks
     * The message ID.
     *
     * @example
     * 60b335ca-124d-4ee1-864b-de554987****
     */
    id?: string;
    /**
     * @remarks
     * The message ID.
     *
     * @example
     * oas8pwy2-slxw-sf98-bx83-cb2hkktl****
     */
    messageId?: string;
    /**
     * @remarks
     * The query mode.
     *
     * @example
     * This will be deprecated in the future. You can ignore it
     */
    mode?: string;
    /**
     * @remarks
     * The request ID.
     *
     * @example
     * FE9C65D7-930F-57A5-A207-8C396329****
     */
    requestId?: string;
    /**
     * @remarks
     * The tool approval round ID.
     *
     * @example
     * round-example
     */
    roundId?: string;
    /**
     * @remarks
     * The asynchronous task ID.
     *
     * @example
     * 01c3d43d-9466-4bd5-8196-4cbbce08****
     */
    taskId?: string;
    /**
     * @remarks
     * The tool invocation parameters.
     *
     * @example
     * {"query": "实例磁盘使用率"}
     */
    toolArguments?: {
        [key: string]: any;
    };
    /**
     * @remarks
     * The tool name.
     *
     * @example
     * contextdb.search
     */
    toolName?: string;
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
