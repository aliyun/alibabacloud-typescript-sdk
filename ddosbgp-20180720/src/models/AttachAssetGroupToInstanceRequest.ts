// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AttachAssetGroupToInstanceRequestAssetGroupList extends $dara.Model {
  /**
   * @remarks
   * The UID of the member accounts to which the asset group belongs.
   * 
   * @example
   * 1743970208320***
   */
  memberUid?: string;
  /**
   * @remarks
   * The ID of the asset instance to add. For WAF, this parameter specifies the WAF instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * waf-test-001
   */
  name?: string;
  /**
   * @remarks
   * The region ID of the asset instance.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The type of the asset group.
   * 
   * This parameter is required.
   * 
   * @example
   * waf
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      memberUid: 'MemberUid',
      name: 'Name',
      region: 'Region',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      memberUid: 'string',
      name: 'string',
      region: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AttachAssetGroupToInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The information about the asset groups to associate.
   * 
   * This parameter is required.
   */
  assetGroupList?: AttachAssetGroupToInstanceRequestAssetGroupList[];
  /**
   * @remarks
   * The ID of the purchased Anti-DDoS Origin instance with which you want to associate the asset group. The ID is prefixed with ddosbgp-cn-.
   * 
   * > You can call the [DescribeInstanceList](https://help.aliyun.com/document_detail/118698.html) operation to query the IDs of existing instances. If no available instance is found, purchase an instance on the Anti-DDoS Origin 2.0 buy page first.
   * 
   * This parameter is required.
   * 
   * @example
   * ddosbgp-cn-n6w1r7nz****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region ID of the Anti-DDoS Origin instance.
   * 
   * > You can call the [DescribeRegions](https://help.aliyun.com/document_detail/118703.html) operation to query all region IDs supported by Anti-DDoS Origin.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      assetGroupList: 'AssetGroupList',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetGroupList: { 'type': 'array', 'itemType': AttachAssetGroupToInstanceRequestAssetGroupList },
      instanceId: 'string',
      regionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.assetGroupList)) {
      $dara.Model.validateArray(this.assetGroupList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

