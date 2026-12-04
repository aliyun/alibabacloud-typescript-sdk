import * as $dara from '@darabonba/typescript';
export declare class DetachWhitelistTemplateToInstanceResponseBodyData extends $dara.Model {
    /**
     * @remarks
     * The returned status. Valid values:
     * - **ok**: normal return
     * - **error**: error return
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
export declare class DetachWhitelistTemplateToInstanceResponseBody extends $dara.Model {
    /**
     * @remarks
     * The response code. Valid values:
     * - **200**: normal
     * - **400**: client fault
     * - **401**: authentication failed
     * - **404**: requested page not found
     * - **500**: server fault
     *
     * @example
     * 200
     */
    code?: string;
    /**
     * @remarks
     * The list of returned data.
     */
    data?: DetachWhitelistTemplateToInstanceResponseBodyData;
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
     * 224DB9F7-3100-4899-AB9C-C938BCCB43E7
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
