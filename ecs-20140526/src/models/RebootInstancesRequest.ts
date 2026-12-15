// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RebootInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the batch operation mode. Valid values:
   * 
   * - AllTogether: In this mode, if all instances are restarted successfully, a success message is returned. If any instance fails the verification, all instances fail to restart, and a failure message is returned.
   * 
   * - SuccessFirst: In this mode, each instance is restarted separately, and the returned result includes the operation result of each instance.
   * 
   * Default value: AllTogether.
   * 
   * @example
   * AllTogether
   */
  batchOptimization?: string;
  /**
   * @remarks
   * Specifies whether to only precheck this request. Valid values:
   * 
   * - true: sends a check request and does not restart the instance. Check items include whether required parameters are specified, the request format, and the instance status. If the check fails, the corresponding error is returned. If the check succeeds, DRYRUN.SUCCESS is returned.
   * > If the BatchOptimization parameter is set to SuccessFirst, the precheck result for DryRun=true only returns DRYRUN.SUCCESS.
   * 
   * - false: sends a normal request and directly restarts the instance after the check succeeds.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * Specifies whether to force a restart. Valid values:
   * 
   * - true: forces a restart. This is equivalent to a typical power-off operation. All cached data that is not written to the storage device is lost.
   * 
   * - false: performs a normal restart.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  forceReboot?: boolean;
  /**
   * @remarks
   * The array of instance IDs. Array length: 1 to 100.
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
   * The region ID of the instance. You can call [DescribeRegions](https://help.aliyun.com/document_detail/25609.html) to view the latest list of Alibaba Cloud regions.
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
      forceReboot: 'ForceReboot',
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
      forceReboot: 'boolean',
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

