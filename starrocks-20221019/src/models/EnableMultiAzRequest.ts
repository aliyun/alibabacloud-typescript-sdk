// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableMultiAzRequestObservers extends $dara.Model {
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * @example
   * vsw-x1232js012
   */
  vswId?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-h
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      vswId: 'vswId',
      zoneId: 'zoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      vswId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class EnableMultiAzRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * c-238sjh237s12***
   */
  instanceId?: string;
  /**
   * @remarks
   * The multi-zone information.
   */
  observers?: EnableMultiAzRequestObservers[];
  /**
   * @remarks
   * The coupon.
   * 
   * @example
   * youhuiquan_12378dfj6
   */
  promotionOptionNo?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'instanceId',
      observers: 'observers',
      promotionOptionNo: 'promotionOptionNo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      observers: { 'type': 'array', 'itemType': EnableMultiAzRequestObservers },
      promotionOptionNo: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.observers)) {
      $dara.Model.validateArray(this.observers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

