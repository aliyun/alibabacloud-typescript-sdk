// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataDisasterRecoveriesAzStatusDetailValue extends $dara.Model {
  /**
   * @remarks
   * The storage disaster recovery status. The valid values are the same as those of drStatus.
   * 
   * @example
   * inuse
   */
  storageAzStatus?: string;
  /**
   * @remarks
   * The compute disaster recovery status. The value is inuse for the source zone and reserved for the secondary zone. This parameter is empty if no matching compute disaster recovery configuration exists.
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

