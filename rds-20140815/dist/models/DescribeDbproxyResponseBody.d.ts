import * as $dara from '@darabonba/typescript';
export declare class DescribeDBProxyResponseBodyDBProxyAVZones extends $dara.Model {
    DBProxyAVZones?: string[];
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
export declare class DescribeDBProxyResponseBodyDBProxyConnectStringItemsDBProxyConnectStringItems extends $dara.Model {
    DBProxyConnectString?: string;
    DBProxyConnectStringNetType?: string;
    DBProxyConnectStringNetWorkType?: string;
    DBProxyConnectStringPort?: string;
    DBProxyEndpointId?: string;
    DBProxyEndpointName?: string;
    DBProxyVpcId?: string;
    DBProxyVpcInstanceId?: string;
    DBProxyVswitchId?: string;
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
export declare class DescribeDBProxyResponseBodyDBProxyConnectStringItems extends $dara.Model {
    DBProxyConnectStringItems?: DescribeDBProxyResponseBodyDBProxyConnectStringItemsDBProxyConnectStringItems[];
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
export declare class DescribeDBProxyResponseBodyDBProxyInstanceMinorVersions extends $dara.Model {
    DBProxyInstanceMinorVersions?: string[];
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
export declare class DescribeDBProxyResponseBodyDBProxyNodesDBProxyNodes extends $dara.Model {
    cpuCores?: string;
    /**
     * @example
     * pn-xxxxxxx01
     */
    nodeId?: string;
    zoneId?: string;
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
export declare class DescribeDBProxyResponseBodyDBProxyNodes extends $dara.Model {
    DBProxyNodes?: DescribeDBProxyResponseBodyDBProxyNodesDBProxyNodes[];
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
export declare class DescribeDBProxyResponseBodyDbProxyEndpointItemsDbProxyEndpointItems extends $dara.Model {
    dbProxyEndpointAliases?: string;
    dbProxyEndpointName?: string;
    dbProxyEndpointType?: string;
    dbProxyReadWriteMode?: string;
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
export declare class DescribeDBProxyResponseBodyDbProxyEndpointItems extends $dara.Model {
    dbProxyEndpointItems?: DescribeDBProxyResponseBodyDbProxyEndpointItemsDbProxyEndpointItems[];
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
export declare class DescribeDBProxyResponseBody extends $dara.Model {
    DBProxyAVZones?: DescribeDBProxyResponseBodyDBProxyAVZones;
    DBProxyConnectStringItems?: DescribeDBProxyResponseBodyDBProxyConnectStringItems;
    /**
     * @remarks
     * An internal parameter. You can ignore this parameter.
     *
     * @example
     * normal
     */
    DBProxyEngineType?: string;
    /**
     * @remarks
     * The current minor version of the proxy instance.
     *
     * @example
     * 1.13.11
     */
    DBProxyInstanceCurrentMinorVersion?: string;
    /**
     * @remarks
     * The latest minor version of the proxy instance.
     *
     * @example
     * 1.13.12
     */
    DBProxyInstanceLatestMinorVersion?: string;
    /**
     * @example
     * ["2.25.9_20251028"]
     */
    DBProxyInstanceMinorVersions?: DescribeDBProxyResponseBodyDBProxyInstanceMinorVersions;
    /**
     * @remarks
     * The name of the proxy instance.
     *
     * @example
     * gos787jog2wk0ye1****
     */
    DBProxyInstanceName?: string;
    /**
     * @remarks
     * The number of proxy instances that are enabled.
     *
     * @example
     * 1
     */
    DBProxyInstanceNum?: number;
    /**
     * @remarks
     * This parameter is supported only by ApsaraDB RDS for PostgreSQL. The actual specifications of the proxy instance.
     *
     * Format: `CPU cores/Memory`.
     *
     * Example: 4/8 indicates 4 CPU cores and 8 GB of memory.
     *
     * @example
     * 4/8
     */
    DBProxyInstanceSize?: string;
    /**
     * @remarks
     * The running status of the proxy instance. Valid values:
     * - DBInstanceClassChanging: The specifications are being changed.
     * - Creating: The instance is being created.
     * - Running: The instance is running.
     * - Deleting: The instance is being deleted.
     *
     * @example
     * Running
     */
    DBProxyInstanceStatus?: string;
    /**
     * @remarks
     * The type of the proxy service. Valid values:
     * - 1: Shared proxy.
     * - 2: Dedicated proxy.
     * - 3: General-purpose database proxy.
     *
     * > ApsaraDB RDS for PostgreSQL does not support shared proxies.
     *
     * @example
     * 2
     */
    DBProxyInstanceType?: string;
    /**
     * @remarks
     * An internal parameter. You can ignore this parameter.
     *
     * @example
     * 18
     */
    DBProxyKindCode?: string;
    DBProxyNodes?: DescribeDBProxyResponseBodyDBProxyNodes;
    /**
     * @remarks
     * The connection keep-alive status. Valid values:
     * - **Enabled**: Enabled.
     * - **Disabled**: Disabled.
     * - **Unsupported**: The instance does not support connection keep-alive.
     *
     * @example
     * Disabled
     */
    DBProxyPersistentConnectionStatus?: string;
    /**
     * @remarks
     * The status of the database proxy feature. Valid values:
     * - Shutdown: Disabled.
     * - Startup: Enabled.
     *
     * @example
     * Startup
     */
    DBProxyServiceStatus?: string;
    dbProxyEndpointItems?: DescribeDBProxyResponseBodyDbProxyEndpointItems;
    /**
     * @remarks
     * The request ID.
     *
     * @example
     * 909A69EE-71C8-4417-A0B9-FF085407E1E3
     */
    requestId?: string;
    /**
     * @remarks
     * The ID of the resource group.
     *
     * @example
     * rg-acfmy****
     */
    resourceGroupId?: string;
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
