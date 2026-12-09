// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RLJobDatasetConfig extends $dara.Model {
  /**
   * @remarks
   * The name of the dataset, which must be unique within the Datasets list.
   * 
   * This parameter is required.
   * 
   * @example
   * gsm8k
   */
  name?: string;
  /**
   * @remarks
   * The absolute path of the dataset in the worker container. The path can point to a directory or a file, and can be located in a DataSources mount directory or preset in the image.
   * 
   * This parameter is required.
   * 
   * @example
   * /mnt/input/gsm8k
   */
  path?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      path: 'Path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      path: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

