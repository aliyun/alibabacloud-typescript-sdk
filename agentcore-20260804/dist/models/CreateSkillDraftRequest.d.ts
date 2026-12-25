import * as $dara from '@darabonba/typescript';
export declare class CreateSkillDraftRequestBody extends $dara.Model {
    /**
     * @remarks
     * The version from which the draft is derived. If you leave this parameter empty, a new skill is created.
     *
     * @example
     * 0.0.1
     */
    basedOnVersion?: string;
    /**
     * @remarks
     * The commit message.
     *
     * @example
     * Initial version
     */
    commitMsg?: string;
    /**
     * @remarks
     * The display name of the skill. This parameter is optional. The name can be up to 128 Unicode characters in length and cannot contain line breaks or control characters.
     *
     * @example
     * Code Review Assistant
     */
    displayName?: string;
    /**
     * @remarks
     * The JSON string of the skill card, which contains the complete skill information.
     *
     * @example
     * {"name":"customer-service-skill","description":"..."}
     */
    skillCard?: string;
    /**
     * @remarks
     * The skill name.
     *
     * This parameter is required.
     *
     * @example
     * customer-service-skill
     */
    skillName?: string;
    /**
     * @remarks
     * The target version number of the draft. If you do not specify this parameter, the version number automatically increments.
     *
     * @example
     * 0.0.2
     */
    targetVersion?: string;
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
export declare class CreateSkillDraftRequest extends $dara.Model {
    /**
     * @remarks
     * The request body.
     */
    body?: CreateSkillDraftRequestBody;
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
