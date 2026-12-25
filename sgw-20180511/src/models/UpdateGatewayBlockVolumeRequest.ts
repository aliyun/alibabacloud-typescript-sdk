// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateGatewayBlockVolumeRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable Challenge-Handshake Authentication Protocol (CHAP) authentication for the iSCSI volume. Inbound CHAP is supported. Valid values:
   * 
   * - false (default): CHAP authentication is disabled.
   * - true: CHAP authentication is enabled.
   * 
   * @example
   * false
   */
  chapEnabled?: boolean;
  /**
   * @remarks
   * The password for inbound CHAP authentication when CHAP authentication is enabled for the iSCSI volume. The password must be 12 to 16 characters in length and can contain letters, digits, and the following special characters: !, @, #, $, %, ^, &, and \*.
   * 
   * > This parameter is invalid when CHAP authentication is disabled.
   * 
   * @example
   * ChapInPassword
   */
  chapInPassword?: string;
  /**
   * @remarks
   * The username for inbound CHAP authentication when CHAP authentication is enabled for the iSCSI volume. The username must be 1 to 32 characters in length and can contain letters and digits.
   * 
   * > This parameter is invalid when CHAP authentication is disabled.
   * 
   * @example
   * user
   */
  chapInUser?: string;
  /**
   * @remarks
   * The ID of the gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-000eg44nmxbsfwbvq***
   */
  gatewayId?: string;
  /**
   * @remarks
   * The index ID. You can call the DescribeGatewayBlockVolumes operation to query the index ID.
   * 
   * This parameter is required.
   * 
   * @example
   * NFSalex***
   */
  indexId?: string;
  securityToken?: string;
  /**
   * @remarks
   * The size of the block volume. Unit: GB. Valid values: 1 to 262144. Default value: 100.
   * 
   * > This parameter is invalid when recovery is enabled.
   * 
   * @example
   * 100
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      chapEnabled: 'ChapEnabled',
      chapInPassword: 'ChapInPassword',
      chapInUser: 'ChapInUser',
      gatewayId: 'GatewayId',
      indexId: 'IndexId',
      securityToken: 'SecurityToken',
      size: 'Size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chapEnabled: 'boolean',
      chapInPassword: 'string',
      chapInUser: 'string',
      gatewayId: 'string',
      indexId: 'string',
      securityToken: 'string',
      size: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

