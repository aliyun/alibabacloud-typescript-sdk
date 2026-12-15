// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StopInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is deprecated and retained only for compatibility. Ignore this parameter when you call this operation.
   * 
   * @example
   * true
   */
  confirmStop?: boolean;
  /**
   * @remarks
   * Specifies whether to perform a dry run. Valid values:
   * 
   * - true: performs a dry run without stopping the instance. The system checks whether required parameters are specified, the request format is valid, service limits are met, and ECS inventory is sufficient. If the check fails, the system returns an error. If the check succeeds, the system returns the `DryRunOperation` error code.
   * - false: sends a normal request and stops the instance directly after the check succeeds.
   * 
   * Default value: false.
   * 
   * @example
   * true
   */
  dryRun?: boolean;
  /**
   * @remarks
   * Specifies whether to forcibly stop the instance. Valid values:
   * 
   * - true: forcibly stops the instance. This is equivalent to a typical power-off operation. All cached data that is not written to storage devices is lost.
   * - false: normally stops the instance.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  forceStop?: boolean;
  /**
   * @remarks
   * > This parameter is in invitational preview and is not supported.
   * 
   * @example
   * false
   */
  hibernate?: boolean;
  /**
   * @remarks
   * The specified instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * i-bp67acfmxazb4ph****
   */
  instanceId?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The stop mode configured for the pay-as-you-go ECS instance. Valid values:
   * 
   *   - StopCharging: economical mode. After you enable the economical mode:
   *     - Billing for compute resources (vCPUs, memory, and GPUs), image licenses, and the pay-by-bandwidth mode of static Internet IP addresses is paused.
   *     - Billing for system disks, data disks, and the pay-by-bandwidth mode of EIPs continues.
   *     - Because compute resources are released, the instance may fail to start due to insufficient inventory. Try again later or change the instance type.
   *     - If an EIP was associated with the instance before it was stopped, the IP address remains unchanged after the instance is restarted. Otherwise, the static Internet IP address may change, but the private IP address remains unchanged. 
   * 
   *     For more information, see [Economical mode](https://help.aliyun.com/document_detail/63353.html).
   *     >Notice: 
   * If the instance does not support the economical mode, the API does not return an error and stops the instance first. Instance types that do not support the economical mode include instances with local disks and subscription instances.
   *     
   * 
   *   - KeepCharging: standard stop mode. Billing continues after the instance is stopped.
   * 
   * Default value: If you enable the default economical mode for instances in a VPC in the ECS console (for more information, see [Enable the default economical mode](~~63353#default~~)) and the instance meets the requirements, the default value is `StopCharging`. Otherwise, the default value is `KeepCharging`.
   * 
   * @example
   * KeepCharging
   */
  stoppedMode?: string;
  static names(): { [key: string]: string } {
    return {
      confirmStop: 'ConfirmStop',
      dryRun: 'DryRun',
      forceStop: 'ForceStop',
      hibernate: 'Hibernate',
      instanceId: 'InstanceId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      stoppedMode: 'StoppedMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      confirmStop: 'boolean',
      dryRun: 'boolean',
      forceStop: 'boolean',
      hibernate: 'boolean',
      instanceId: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      stoppedMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

