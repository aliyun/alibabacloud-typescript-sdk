// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StartInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the batch operation mode. Valid values:
   * 
   * - AllTogether: In this mode, if all instances are started, a success message is returned. If any instance fails the check, all instances fail to start, and a failure message is returned.
   * 
   * - SuccessFirst: In this mode, each instance is started separately, and the response includes the operation result of each instance.
   * 
   * Default value: AllTogether.
   * 
   * @example
   * AllTogether
   */
  batchOptimization?: string;
  /**
   * @remarks
   * Specifies whether to only precheck the request. Valid values:
   * 
   * - true: sends a check request and does not start the instances. Check items include whether required parameters are specified, the request format, and the instance status. If the check fails, an error is returned. If the check succeeds, `DRYRUN.SUCCESS` is returned.
   * > If the `BatchOptimization` parameter is set to `SuccessFirst`, the precheck result for `DryRun=true` only returns `DRYRUN.SUCCESS`.
   * 
   * - false: sends a normal request and starts the instances directly after the check succeeds.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The instance IDs. Array length: 1 to 100.
   * 
   * This parameter is required.
   * 
   * @example
   * ["i-bp67acfmxazb4p****"]
   */
  instanceId?: string[];
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The region ID of the instances. You can call [DescribeRegions](https://help.aliyun.com/document_detail/25609.html) to view the latest Alibaba Cloud region list.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      batchOptimization: 'BatchOptimization',
      dryRun: 'DryRun',
      instanceId: 'InstanceId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      batchOptimization: 'string',
      dryRun: 'boolean',
      instanceId: { 'type': 'array', 'itemType': 'string' },
      ownerAccount: 'string',
      ownerId: 'number',
      regionId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.instanceId)) {
      $dara.Model.validateArray(this.instanceId);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

