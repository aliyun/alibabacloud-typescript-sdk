// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddRCInstancesToDeploymentSetRequest extends $dara.Model {
  /**
   * @remarks
   * The group number of the ECS instance in the deployment set. This parameter is used to specify the group number of the instance in the deployment set when the deployment set policy that the ECS instance is to join or be adjusted to is the high availability (active) policy of the deployment set group (AvailabilityGroup). Valid values: 1 to 7.
   * 
   * @example
   * 1
   */
  deploymentSetGroupNo?: string;
  /**
   * @remarks
   * The deployment set ID.
   * 
   * This parameter is required.
   * 
   * @example
   * ds-uf6c8qerk019bj1l****
   */
  deploymentSetId?: string;
  /**
   * @remarks
   * Specifies whether to forcibly release the running instance. Valid values:
   * * **true**: Forcibly releases the instance.
   * * **false** (default): Does not forcibly release the instance.
   * 
   * @example
   * false
   */
  force?: boolean;
  /**
   * @remarks
   * The instance IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * rc-aaaa,rc-bbb
   */
  RCInstanceIds?: string;
  /**
   * @remarks
   * The region ID. You can call the DescribeRegions operation to query the region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      deploymentSetGroupNo: 'DeploymentSetGroupNo',
      deploymentSetId: 'DeploymentSetId',
      force: 'Force',
      RCInstanceIds: 'RCInstanceIds',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deploymentSetGroupNo: 'string',
      deploymentSetId: 'string',
      force: 'boolean',
      RCInstanceIds: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

