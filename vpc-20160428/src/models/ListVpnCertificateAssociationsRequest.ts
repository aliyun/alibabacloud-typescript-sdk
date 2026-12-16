// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListVpnCertificateAssociationsRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the certificates.
   * 
   * You can query the associations between up to 20 SSL certificates and VPN gateway instances at a time.
   * 
   * @example
   * 6bfe4218-ea1d****
   */
  certificateId?: string[];
  /**
   * @remarks
   * The certificate type. Valid values:
   * 
   * - **Encryption**: encryption certificate.
   * 
   * - **Signature**: signing certificate.
   * 
   * @example
   * Signature
   */
  certificateType?: string;
  /**
   * @remarks
   * The number of entries to return on each page. Valid values: **1** to **20**. Default value: **10**.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next query. Valid values:
   * 
   * - If this is your first query or no subsequent query is required, you do not need to specify this parameter.
   * 
   * - If a subsequent query is required, set this parameter to the **NextToken** value returned by the previous API call.
   * 
   * @example
   * caeba0bbb2be0****
   */
  nextToken?: string;
  /**
   * @remarks
   * The region ID of the VPN gateway.
   * 
   * You can call the [DescribeRegions](https://help.aliyun.com/document_detail/36063.html) operation to query region IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The VPN gateway instance IDs.
   * 
   * You can query the attachments between up to 20 VPN gateway instances and SSL certificates at a time.
   * 
   * @example
   * vpn-bp1q8bgx4xnkm****
   */
  vpnGatewayId?: string[];
  static names(): { [key: string]: string } {
    return {
      certificateId: 'CertificateId',
      certificateType: 'CertificateType',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      regionId: 'RegionId',
      vpnGatewayId: 'VpnGatewayId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certificateId: { 'type': 'array', 'itemType': 'string' },
      certificateType: 'string',
      maxResults: 'number',
      nextToken: 'string',
      regionId: 'string',
      vpnGatewayId: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.certificateId)) {
      $dara.Model.validateArray(this.certificateId);
    }
    if(Array.isArray(this.vpnGatewayId)) {
      $dara.Model.validateArray(this.vpnGatewayId);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

