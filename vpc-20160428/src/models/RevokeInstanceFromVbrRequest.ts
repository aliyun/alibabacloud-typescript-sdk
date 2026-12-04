// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RevokeInstanceFromVbrRequest extends $dara.Model {
  /**
   * @remarks
   * The scope of VBR instances that received the authorization from the VPC-connected instance. Valid values:
   * 
   * - **ALL**: revokes the authorization relationships between the VPC-connected instance and all VBR instances in the specified region. In this case, the **VbrInstanceIds** parameter can be left empty.
   * 
   * - **Specify**: revokes the authorization relationships between the VPC-connected instance and the specified VBR instances. In this case, the **VbrInstanceIds** parameter is required.
   * 
   * This parameter is required.
   * 
   * @example
   * ALL
   */
  grantType?: string;
  /**
   * @remarks
   * The VPC-connected instance ID for which you want to revoke the authorization.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc-bp1brjuegjc88v3u9****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region ID of the VPC-connected instance for which you want to revoke the authorization. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/36063.html) operation to obtain the region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The list of VBR instance IDs that received authorization from the VPC-connected instance.
   */
  vbrInstanceIds?: string[];
  /**
   * @remarks
   * The ID of the Alibaba Cloud account to which the VBR instance that received the authorization belongs. This account ID must be different from the Alibaba Cloud account ID of the caller because this operation is used to revoke cross-account authorization. Otherwise, the Parameter.Illegal error is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * 1210123456123456
   */
  vbrOwnerUid?: string;
  /**
   * @remarks
   * The region ID of the VBR instance that received the authorization from the VPC-connected instance.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  vbrRegionNo?: string;
  static names(): { [key: string]: string } {
    return {
      grantType: 'GrantType',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      vbrInstanceIds: 'VbrInstanceIds',
      vbrOwnerUid: 'VbrOwnerUid',
      vbrRegionNo: 'VbrRegionNo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      grantType: 'string',
      instanceId: 'string',
      regionId: 'string',
      vbrInstanceIds: { 'type': 'array', 'itemType': 'string' },
      vbrOwnerUid: 'string',
      vbrRegionNo: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.vbrInstanceIds)) {
      $dara.Model.validateArray(this.vbrInstanceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

