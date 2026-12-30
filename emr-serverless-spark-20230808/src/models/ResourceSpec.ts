// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ResourceSpec extends $dara.Model {
  /**
   * @remarks
   * cu 数，目前 1cu = 1c4g。
   * 
   * @example
   * 4
   */
  cu?: number;
  /**
   * @example
   * 1
   */
  gpu?: number;
  /**
   * @example
   * 1
   */
  gpuMachineNum?: number;
  /**
   * @example
   * ecs.gn7i-c32g1.8xlarge
   */
  instanceTypeId?: string;
  /**
   * @remarks
   * 队列配额的绝对值上限；不传时后端回落到 cu。
   * 
   * @example
   * 4
   */
  maxCu?: number;
  static names(): { [key: string]: string } {
    return {
      cu: 'cu',
      gpu: 'gpu',
      gpuMachineNum: 'gpuMachineNum',
      instanceTypeId: 'instanceTypeId',
      maxCu: 'maxCu',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cu: 'number',
      gpu: 'number',
      gpuMachineNum: 'number',
      instanceTypeId: 'string',
      maxCu: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

