// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DlfInstance extends $dara.Model {
  /**
   * @remarks
   * The DLF instance ID.
   * 
   * @example
   * dlf-cn-xxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The DLF instance name.
   * 
   * @example
   * my-dlf-instance
   */
  instanceName?: string;
  /**
   * @remarks
   * The instance type.
   * 
   * @example
   * DLF_2_0
   */
  instanceType?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The instance status.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'instanceId',
      instanceName: 'instanceName',
      instanceType: 'instanceType',
      regionId: 'regionId',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      instanceName: 'string',
      instanceType: 'string',
      regionId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

