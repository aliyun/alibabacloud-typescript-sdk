import * as $dara from '@darabonba/typescript';
export declare class AttachWhitelistTemplateToInstanceResponseBodyData extends $dara.Model {
    /**
     * @remarks
     * The return status. Valid values:
     * - **ok**: normal response
     * - **error**: error response
     *
     * @example
     * ok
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
export declare class AttachWhitelistTemplateToInstanceResponseBody extends $dara.Model {
    /**
     * @remarks
     * The response code. Valid values:
     * - **200**: Normal
     * - **400**: client error
     * - **401**: authentication failed
     * - **404**: requested page not found
     * - **500**: server error
     *
     * @example
     * 200
     */
    code?: string;
    /**
     * @remarks
     * The list of returned data.
     */
    data?: AttachWhitelistTemplateToInstanceResponseBodyData;
    /**
     * @remarks
     * The HTTP status code. Valid values:
     * - **200**: normal
     * - **400**: client error
     * - **500**: server error
     *
     * @example
     * 200
     */
    httpStatusCode?: number;
    /**
     * @remarks
     * The returned message.
     *
     * @example
     * success
     */
    message?: string;
    /**
     * @remarks
     * The ID of the request.
     *
     * @example
     * 08A3B71B-FE08-4B03-974F-CC7EA6DB1828
     */
    requestId?: string;
    /**
     * @remarks
     * Indicates whether the request was successful. Valid values:
     *
     * - **true**: successful
     * - **false**: failed
     *
     * @example
     * true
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
