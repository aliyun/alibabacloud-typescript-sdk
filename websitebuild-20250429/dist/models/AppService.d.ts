import * as $dara from '@darabonba/typescript';
import { TreeNode } from "./TreeNode";
import { AppServiceProfile } from "./AppServiceProfile";
export declare class AppService extends $dara.Model {
    bizId?: string;
    createTime?: string;
    deleted?: number;
    endTime?: string;
    espBizId?: string;
    gmtModified?: string;
    instanceBizId?: string;
    name?: string;
    nodeList?: TreeNode[];
    profile?: AppServiceProfile;
    serviceType?: string;
    serviceTypeText?: string;
    slug?: string;
    startTime?: string;
    status?: string;
    userId?: string;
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
