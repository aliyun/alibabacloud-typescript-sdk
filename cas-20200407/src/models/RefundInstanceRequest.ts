// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RefundInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to perform a dry run. Valid values:
   * 
   * - true: sends a check request and does not create an instance. The check items include whether required parameters are specified, the request format, business limits, and ECS inventory. If the check fails, the corresponding error is returned. If the check succeeds, the DryRunOperation error code is returned.
   * 
   * - false: sends a normal request and creates the instance directly after the check succeeds. Default value: false.
   * 
   * @example
   * true
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The instance ID. You must first purchase a subscription instance in the console and then call ListInstances to obtain the instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cas-ivauto-hqito6
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      dryRun: 'DryRun',
      instanceId: 'InstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dryRun: 'boolean',
      instanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

