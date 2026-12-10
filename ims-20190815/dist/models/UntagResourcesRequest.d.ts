import * as $dara from '@darabonba/typescript';
export declare class UntagResourcesRequest extends $dara.Model {
    /**
     * @remarks
     * Specifies whether to remove all tags from the resources. Valid values:
     * - true: removes all tags.
     * - false: does not remove all tags. This is the default value.
     *
     * > This parameter takes effect only when TagKey is not specified in the request.
     *
     * @example
     * false
     */
    all?: boolean;
    /**
     * @remarks
     * The resource ID.
     *
     * Valid values of N: 1 to 50. If the resource type is user, the resource ID is the Resource Access Management (RAM) user ID.
     *
     * > You must specify one of the ResourceId and ResourcePrincipalName parameters, but you cannot specify both.
     */
    resourceId?: string[];
    /**
     * @remarks
     * The resource name.
     *
     * Valid values of N: 1 to 50. If the resource type is user, the resource name is the Resource Access Management (RAM) username.
     * > You must specify one of the ResourceId and ResourcePrincipalName parameters, but you cannot specify both.
     */
    resourcePrincipalName?: string[];
    /**
     * @remarks
     * The resource type. Valid values:
     *
     * - user: Resource Access Management (RAM) user.
     *
     * @example
     * user
     */
    resourceType?: string;
    /**
     * @remarks
     * The tag key of the resources.
     *
     * Valid values of N: 1 to 20. The value of N must be consecutive.
     */
    tagKey?: string[];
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
