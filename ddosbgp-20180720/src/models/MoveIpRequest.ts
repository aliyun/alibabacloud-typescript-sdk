// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MoveIpRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the destination Anti-DDoS Origin instance.
   * 
   * > You can call [DescribeInstanceList](https://help.aliyun.com/document_detail/118698.html) to query the IDs of all Anti-DDoS Origin instances.
   * 
   * This parameter is required. If you do not specify this parameter, the operation returns the HTTP 400 error code `DDosBgp.CheckError.InvalidInstanceId` and the error message `instanceId must not be null`.
   * 
   * @example
   * ddos_originpre_public_cn-***
   */
  instanceId?: string;
  /**
   * @remarks
   * The list of IP addresses to migrate to the Anti-DDoS Origin instance for protection. The value is a string in JSON array format. Each element in the JSON array is a struct that contains the following fields:
   * 
   * - **ip**: String. Required. The IP address to add.
   * 
   * - **member_uid**: String. Optional. The member account to which the asset belongs. This field is required only when you add an asset under a member account. Example: [{"ip":"121.41.XX.XX","member_uid":"120100811162****"}]
   * 
   * You must specify this parameter when you call the operation. If you do not specify this parameter, the operation returns the HTTP 400 error code `DDosBgp.CheckError.EmptyIp`.
   * 
   * @example
   * [{"ip":"121.41.XX.XX"},{"ip":"121.42.XX.XX"}]
   */
  ipList?: string;
  /**
   * @remarks
   * The region ID of the Anti-DDoS Origin instance.
   * 
   * > You can call DescribeRegions to query all regions supported by Anti-DDoS Origin.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the source Anti-DDoS Origin instance.
   * 
   * > You can call [DescribeInstanceList](https://help.aliyun.com/document_detail/118698.html) to query the IDs of all Anti-DDoS Origin instances.
   * 
   * @example
   * ddos_originpre_public_cn-***
   */
  sourceInstanceId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      ipList: 'IpList',
      regionId: 'RegionId',
      sourceInstanceId: 'SourceInstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      ipList: 'string',
      regionId: 'string',
      sourceInstanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

