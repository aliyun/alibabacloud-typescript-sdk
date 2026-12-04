// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteRCInstancesShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to perform a dry run on the instance release operation. Valid values:
   * * **true**: Performs a dry run and does not release the instances.
   * * **false** (default): Sends a normal request and releases the instances after the check passes.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * Specifies whether to forcibly release running instances. Valid values:
   * - **true**: Forcibly releases the instances.
   * - **false** (default): Does not forcibly release the instances.
   * 
   * @example
   * true
   */
  force?: boolean;
  /**
   * @remarks
   * The instance details.
   * 
   * This parameter is required.
   */
  instanceIdShrink?: string;
  /**
   * @remarks
   * The region ID of the instance.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The reserved parameter.
   * 
   * @example
   * None
   */
  terminateSubscription?: boolean;
  static names(): { [key: string]: string } {
    return {
      dryRun: 'DryRun',
      force: 'Force',
      instanceIdShrink: 'InstanceId',
      regionId: 'RegionId',
      terminateSubscription: 'TerminateSubscription',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dryRun: 'boolean',
      force: 'boolean',
      instanceIdShrink: 'string',
      regionId: 'string',
      terminateSubscription: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

