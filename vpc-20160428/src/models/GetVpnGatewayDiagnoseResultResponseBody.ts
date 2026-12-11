// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVpnGatewayDiagnoseResultResponseBodyDiagnoseResult extends $dara.Model {
  /**
   * @remarks
   * The diagnosis item.
   * 
   * - **RouteEntryConflict**: route conflict.
   * - **VpnRouteQuota**: destination route quota of the VPN gateway.
   * - **VpnIPsecQuota**: IPsec-VPN connection quota of the VPN gateway.
   * - **VpnPbrRouteQuota**: policy-based route quota of the VPN gateway.
   * - **VcoConfigConsistency**: IPsec-VPN connection configuration consistency.
   * - **VcoUserInternetIpConnectivity**: public network connectivity of the customer gateway.
   * - **VcoPrivateConnectivity**: private network connectivity.
   * 
   * For more information about each diagnosis item, see [Background information about one-click diagnosis](https://help.aliyun.com/document_detail/190330.html).
   * 
   * @example
   * RouteEntryConflict
   */
  diagnoseName?: string;
  /**
   * @remarks
   * The diagnosis result of the diagnosis item.
   * 
   * The operation returns different information for each diagnosis item. Details:
   * 
   * - **RouteEntryConflict**: The system returns information about the corresponding route conflict.
   * - **VpnRouteQuota**:
   *     - **quotaName**: The ID of the destination route quota.
   *     - **quantity**: The number of destination route entries that the current VPN gateway instance supports.
   *     - **used**: The number of destination route entries that are created for the current VPN gateway instance.
   * - **VpnIPsecQuota**:
   *     - **quotaName**: The ID of the IPsec-VPN connection quota.
   *     - **quantity**: The number of IPsec-VPN connections that the current VPN gateway instance supports.
   *     - **used**: The number of IPsec-VPN connections that are created for the current VPN gateway instance.
   * - **VpnPbrRouteQuota**:
   *     - **quotaName**: The ID of the policy-based route quota.
   *     - **quantity**: The number of policy-based route entries that the current VPN gateway instance supports.
   *     - **used**: The number of policy-based route entries that are created for the current VPN gateway instance.
   * - **VcoConfigConsistency**:
   *     - **vcoLackConf**: The system cannot obtain the configuration of the peer of the IPsec-VPN connection.
   *     - **vcoRunningConf**: The configuration added to the peer of the IPsec-VPN connection.
   *     - **vcoDiffConf**: The list of inconsistent configurations between the local end and the peer end of the IPsec-VPN connection.
   *     - **vcoConf**: The configuration added to the local end of the IPsec-VPN connection.
   * - **VcoUserInternetIpConnectivity**:
   *     - **targetIp**: The public IP address of the customer gateway.
   *     - **rtt**: The latency when the system accesses the public IP address of the customer gateway. Unit: ms.
   *     - **lossRate**: The packet loss rate when the system accesses the public IP address of the customer gateway.
   * - **VcoPrivateConnectivity**:
   *     - **targetIp**: The source IP address.
   *     - **srcIp**: The destination IP address.
   *     - **rtt**: The latency when the source IP address accesses the destination IP address. Unit: ms.
   *     - **lossRate**: The packet loss rate when the source IP address accesses the destination IP address.
   * 
   * @example
   * {\"targetIp\":\"192.168.0.1\",\"srcIp\":\"192.168.1.1\",\"rtt\":-1.0,\"lossRate\":100.0}
   */
  diagnoseResultDescription?: string;
  /**
   * @remarks
   * The diagnosis result level of the diagnosis item.
   * 
   * - **normal**: Normal.
   * - **warning**: Warning.
   * - **error**: Error.
   * 
   * For more information about the diagnosis result level of each diagnosis item, see [Background information about one-click diagnosis](https://help.aliyun.com/document_detail/190330.html).
   * 
   * @example
   * normal
   */
  diagnoseResultLevel?: string;
  static names(): { [key: string]: string } {
    return {
      diagnoseName: 'DiagnoseName',
      diagnoseResultDescription: 'DiagnoseResultDescription',
      diagnoseResultLevel: 'DiagnoseResultLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diagnoseName: 'string',
      diagnoseResultDescription: 'string',
      diagnoseResultLevel: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetVpnGatewayDiagnoseResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The time when the diagnosis started.
   * 
   * The time follows the ISO 8601 standard in the `YYYY-MM-DDThh:mm:ssZ` format. The time is displayed in UTC.
   * 
   * @example
   * 2022-12-15T05:28:57Z
   */
  beginTime?: string;
  /**
   * @remarks
   * The diagnosis ID.
   * 
   * @example
   * vpndgn-uf6sgneym02lxyuv4****
   */
  diagnoseId?: string;
  /**
   * @remarks
   * The list of diagnosis items.
   */
  diagnoseResult?: GetVpnGatewayDiagnoseResultResponseBodyDiagnoseResult[];
  /**
   * @remarks
   * The time when the diagnosis ended.
   * 
   * The time follows the ISO 8601 standard in the `YYYY-MM-DDThh:mm:ssZ` format. The time is displayed in UTC.
   * 
   * @example
   * 2022-12-15T05:29:08Z
   */
  finishTime?: string;
  /**
   * @remarks
   * The number of diagnosis items that have been diagnosed.
   * 
   * @example
   * 7
   */
  finishedCount?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 312C4D5A-6563-5FC6-8C6E-A43A5A316FEB
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the diagnosed resource.
   * 
   * @example
   * vco-uf6huqsu63azl7mdp****
   */
  resourceInstanceId?: string;
  /**
   * @remarks
   * The type of the diagnosed resource.
   * 
   * Valid values: **IPsec**, which indicates an IPsec-VPN connection.
   * 
   * @example
   * IPsec
   */
  resourceType?: string;
  /**
   * @remarks
   * The total number of diagnosis items.
   * 
   * @example
   * 7
   */
  totalCount?: number;
  /**
   * @remarks
   * The VPN gateway instance ID.
   * 
   * @example
   * vpn-uf6fzwp0ck3frwtbk****
   */
  vpnGatewayId?: string;
  static names(): { [key: string]: string } {
    return {
      beginTime: 'BeginTime',
      diagnoseId: 'DiagnoseId',
      diagnoseResult: 'DiagnoseResult',
      finishTime: 'FinishTime',
      finishedCount: 'FinishedCount',
      requestId: 'RequestId',
      resourceInstanceId: 'ResourceInstanceId',
      resourceType: 'ResourceType',
      totalCount: 'TotalCount',
      vpnGatewayId: 'VpnGatewayId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beginTime: 'string',
      diagnoseId: 'string',
      diagnoseResult: { 'type': 'array', 'itemType': GetVpnGatewayDiagnoseResultResponseBodyDiagnoseResult },
      finishTime: 'string',
      finishedCount: 'number',
      requestId: 'string',
      resourceInstanceId: 'string',
      resourceType: 'string',
      totalCount: 'number',
      vpnGatewayId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.diagnoseResult)) {
      $dara.Model.validateArray(this.diagnoseResult);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

