import * as $dara from '@darabonba/typescript';
export declare class AuthorizeRCSecurityGroupPermissionRequestSecurityGroupPermissions extends $dara.Model {
    /**
     * @remarks
     * The destination IP address range for outbound authorization. CIDR format and IPv4 format IP addresses are supported.
     *
     * @example
     * 192.168.0.1/12
     */
    destCidrIp?: string;
    /**
     * @remarks
     * The protocol type. The value is not case-sensitive. Valid values:
     *
     * - **ICMP**
     * - **GRE**
     * - **TCP**
     * - **UDP**
     * - **ALL**: All protocols are supported.
     *
     * @example
     * TCP
     */
    ipProtocol?: string;
    /**
     * @remarks
     * The authorization policy.
     *
     * @example
     * Accept
     */
    policy?: string;
    /**
     * @remarks
     * The range of destination ports for the transport layer protocol. Valid values:
     * - TCP or UDP: **1** to **65535**. Use a forward slash (/) to separate the start port and the end port. Correct example: **1/200**. Incorrect example: **200/1**.
     * - ICMP: **-1/-1**.
     * - GRE: **-1/-1**.
     * - ALL: **-1/-1**.
     *
     * @example
     * 80/80
     */
    portRange?: string;
    /**
     * @remarks
     * The priority of the rule. Valid values: 1 to 100. A smaller value indicates a higher priority. If multiple rules have the same priority, the drop rule takes precedence.
     *
     * @example
     * 1
     */
    priority?: number;
    /**
     * @remarks
     * The source IP address range for inbound authorization. CIDR format and IPv4 format IP addresses are supported.
     *
     * @example
     * 192.168.0.1/12
     */
    sourceCidrIp?: string;
    /**
     * @remarks
     * The range of source ports for the transport layer protocol. Valid values:
     *
     * - TCP or UDP: **1** to **65535**. Use a forward slash (/) to separate the start port and the end port. Correct example: **1/200**. Incorrect example: **200/1**.
     * - ICMP: **-1/-1**.
     * - GRE: **-1/-1**.
     * - ALL: **-1/-1**.
     *
     * @example
     * 80/80
     */
    sourcePortRange?: string;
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
export declare class AuthorizeRCSecurityGroupPermissionRequest extends $dara.Model {
    /**
     * @remarks
     * The direction of the rule. Valid values:
     *
     * - **ingress**: inbound
     * - **egress**: outbound
     *
     * @example
     * ingress
     */
    direction?: string;
    /**
     * @remarks
     * The region ID.
     *
     * @example
     * cn-hangzhou
     */
    regionId?: string;
    /**
     * @remarks
     * The security group ID.
     *
     * @example
     * sg-2ze27hs990o2hn9****
     */
    securityGroupId?: string;
    /**
     * @remarks
     * The security group rules.
     */
    securityGroupPermissions?: AuthorizeRCSecurityGroupPermissionRequestSecurityGroupPermissions[];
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
