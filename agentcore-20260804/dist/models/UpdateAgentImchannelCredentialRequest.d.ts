import * as $dara from '@darabonba/typescript';
export declare class UpdateAgentIMChannelCredentialRequestBody extends $dara.Model {
    /**
     * @remarks
     * The channel credentials. You must provide all fields with non-empty string values. Use clientID and clientSecret for DingTalk, appId and appSecret for Lark, and botId and secret for WeCom.
     *
     * This parameter is required.
     */
    credential?: {
        [key: string]: string;
    };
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
export declare class UpdateAgentIMChannelCredentialRequest extends $dara.Model {
    /**
     * @remarks
     * The request body.
     */
    body?: UpdateAgentIMChannelCredentialRequestBody;
    /**
     * @remarks
     * The reserved idempotence token. The backend does not provide persistent idempotence guarantees in the current phase.
     *
     * @example
     * client-token-1
     */
    clientToken?: string;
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
