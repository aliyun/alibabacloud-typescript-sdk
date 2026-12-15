import * as $dara from '@darabonba/typescript';
export declare class RetryImageCacheRequestBody extends $dara.Model {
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
export declare class RetryImageCacheRequest extends $dara.Model {
    /**
     * @remarks
     * The retry image cache request body.
     *
     * @example
     * {}
     */
    body?: RetryImageCacheRequestBody;
    /**
     * @remarks
     * The non-empty request identifier passed as a query parameter. The current implementation does not provide deduplication based on this identifier or guarantee the restoration of the original acceptance result.
     *
     * This parameter is required.
     *
     * @example
     * 550e8400-e29b-41d4-a716-446655440000
     */
    clientToken?: string;
    /**
     * @remarks
     * The product entry region. Pass this parameter as a query parameter. It must be consistent with the selected region endpoint and the workspace region.
     *
     * This parameter is required.
     *
     * @example
     * cn-hangzhou
     */
    regionId?: string;
    /**
     * @remarks
     * The workspace ID.
     *
     * This parameter is required.
     *
     * @example
     * ws-example
     */
    workspaceId?: string;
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
