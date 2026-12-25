// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteGatewayBlockVolumesRequest extends $dara.Model {
  /**
   * @remarks
   * The gateway ID.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-000eg44nmxbsfwb***
   */
  gatewayId?: string;
  /**
   * @remarks
   * The index ID. You can call the DescribeGatewayBlockVolumes operation to obtain the index ID.
   * 
   * This parameter is required.
   * 
   * @example
   * NFSalex-gx***
   */
  indexId?: string;
  /**
   * @remarks
   * Specifies whether to delete the source data. Valid values:
   * 
   * - true: Deletes the data in the OSS bucket on Alibaba Cloud when the block gateway volume is deleted. Proceed with caution.
   * 
   * - false: Does not delete the data in the OSS bucket on Alibaba Cloud when the block gateway volume is deleted.
   * Default value: false.
   * 
   * @example
   * true
   */
  isSourceDeletion?: boolean;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'GatewayId',
      indexId: 'IndexId',
      isSourceDeletion: 'IsSourceDeletion',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      indexId: 'string',
      isSourceDeletion: 'boolean',
      securityToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

