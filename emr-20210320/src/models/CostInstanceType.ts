// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DataDisk } from "./DataDisk";
import { SystemDisk } from "./SystemDisk";


export class CostInstanceType extends $dara.Model {
  /**
   * @remarks
   * The number of CPU cores.
   * 
   * @example
   * 16
   */
  cpu?: number;
  /**
   * @remarks
   * The list of data cloud disks.
   */
  dataDisks?: DataDisk[];
  /**
   * @remarks
   * The list of instance types.
   * 
   * @example
   * ["ecs.g6.4xlarge"]
   */
  instanceType?: string;
  /**
   * @remarks
   * The memory size.
   * 
   * @example
   * 64
   */
  memory?: number;
  /**
   * @remarks
   * The system cloud disk information.
   */
  systemDisk?: SystemDisk;
  static names(): { [key: string]: string } {
    return {
      cpu: 'Cpu',
      dataDisks: 'DataDisks',
      instanceType: 'InstanceType',
      memory: 'Memory',
      systemDisk: 'SystemDisk',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cpu: 'number',
      dataDisks: { 'type': 'array', 'itemType': DataDisk },
      instanceType: 'string',
      memory: 'number',
      systemDisk: SystemDisk,
    };
  }

  validate() {
    if(Array.isArray(this.dataDisks)) {
      $dara.Model.validateArray(this.dataDisks);
    }
    if(this.systemDisk && typeof (this.systemDisk as any).validate === 'function') {
      (this.systemDisk as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

