import * as $dara from '@darabonba/typescript';
export declare class DescribeRCInstanceTypesResponseBodyInstanceTypesInstanceTypeSupportedBootModes extends $dara.Model {
    supportedBootMode?: string[];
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
export declare class DescribeRCInstanceTypesResponseBodyInstanceTypesInstanceType extends $dara.Model {
    baselineCredit?: number;
    cpuCoreCount?: number;
    /**
     * @example
     * 16
     */
    diskQuantity?: number;
    eniIpv6AddressQuantity?: number;
    eniPrivateIpAddressQuantity?: number;
    eniQuantity?: number;
    eniTotalQuantity?: number;
    eniTrunkSupported?: boolean;
    eriQuantity?: number;
    initialCredit?: number;
    instanceBandwidthRx?: number;
    instanceBandwidthTx?: number;
    instanceCategory?: string;
    instanceFamilyLevel?: string;
    instancePpsRx?: number;
    instancePpsTx?: number;
    instanceTypeFamily?: string;
    instanceTypeId?: string;
    jumboFrameSupport?: boolean;
    localStorageAmount?: number;
    localStorageCapacity?: number;
    localStorageCategory?: string;
    maximumQueueNumberPerEni?: number;
    memorySize?: number;
    networkCardQuantity?: number;
    networkEncryptionSupport?: boolean;
    nvmeSupport?: string;
    primaryEniQueueNumber?: number;
    queuePairNumber?: number;
    secondaryEniQueueNumber?: number;
    supportedBootModes?: DescribeRCInstanceTypesResponseBodyInstanceTypesInstanceTypeSupportedBootModes;
    totalEniQueueQuantity?: number;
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
export declare class DescribeRCInstanceTypesResponseBodyInstanceTypes extends $dara.Model {
    instanceType?: DescribeRCInstanceTypesResponseBodyInstanceTypesInstanceType[];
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
export declare class DescribeRCInstanceTypesResponseBody extends $dara.Model {
    instanceTypes?: DescribeRCInstanceTypesResponseBodyInstanceTypes;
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
