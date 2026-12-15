import * as $dara from '@darabonba/typescript';
export declare class SubmitAgentSpecVersionRequestBody extends $dara.Model {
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
export declare class SubmitAgentSpecVersionRequest extends $dara.Model {
    /**
     * @remarks
     * The request body.
     *
     * @example
     * {}
     */
    body?: SubmitAgentSpecVersionRequestBody;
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
