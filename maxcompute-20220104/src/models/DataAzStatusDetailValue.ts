// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataAzStatusDetailValue extends $dara.Model {
  /**
   * @remarks
   * The storage disaster recovery status of the zone. The valid values are the same as those of drStatus.
   * 
   * @example
   * inuse
   */
  storageAzStatus?: string;
  /**
   * @remarks
   * The compute disaster recovery status of the zone. If the status is enabled, inuse is returned. Otherwise, this field is empty.
   * 
   * @example
   * inuse
   */
  computeAzStatus?: string;
  static names(): { [key: string]: string } {
    return {
      storageAzStatus: 'storageAzStatus',
      computeAzStatus: 'computeAzStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      storageAzStatus: 'string',
      computeAzStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

