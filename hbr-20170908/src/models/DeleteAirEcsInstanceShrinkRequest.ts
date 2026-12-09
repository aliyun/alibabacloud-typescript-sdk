// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAirEcsInstanceShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the ECS instance.
   * 
   * @example
   * i-uf6ir9y******hvisj
   */
  ecsInstanceId?: string;
  /**
   * @remarks
   * The list of data sources from which to uninstall the client.
   */
  uninstallClientSourceTypesShrink?: string;
  static names(): { [key: string]: string } {
    return {
      ecsInstanceId: 'EcsInstanceId',
      uninstallClientSourceTypesShrink: 'UninstallClientSourceTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ecsInstanceId: 'string',
      uninstallClientSourceTypesShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

