import * as $dara from '@darabonba/typescript';
export declare class DescribeQuickSaleConfigResponseBody extends $dara.Model {
    /**
     * @remarks
     * The commodity code. Valid values:
     *
     * - rds: subscription
     *
     * - bards: pay-as-you-go
     *
     * @example
     * rds
     */
    commodity?: string;
    /**
     * @remarks
     * The commodity configuration details.
     *
     * @example
     * {"cn-hangzhou":{"MySQL":{"8.0":{"Basic":{"cloud_essd0":[{"engineVersion":"8.0","commodity":"rds","specification":[{"classBlock":{"standards":"General-purpose","classCode":"mysql.n2e.medium.1","description":"2 vCPUs, 4GB RAM"},"storageBlock":{"min":"20","max":"30000","step":"5"},"zoneIdList":"cn-hangzhou-j,cn-hangzhou-e,cn-hangzhou-k"}],"nodeType":"Basic","regionId":"cn-hangzhou","engine":"MySQL","storageType":"cloud_essd0"}]}}}}}
     */
    items?: {
        [key: string]: any;
    };
    /**
     * @remarks
     * The request ID.
     *
     * @example
     * 5DFFE9EC-3369-5937-A4E2-507C0C86A4C6
     */
    requestId?: string;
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
