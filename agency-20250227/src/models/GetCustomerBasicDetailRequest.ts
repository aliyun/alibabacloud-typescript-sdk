// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCustomerBasicDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The account association type. Valid values: 1: Cloud association. 2: MaaS association.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  businessRelationType?: number;
  /**
   * @remarks
   * The account ID (customer UID). It must be a positive number.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  customerPk?: number;
  static names(): { [key: string]: string } {
    return {
      businessRelationType: 'BusinessRelationType',
      customerPk: 'CustomerPk',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessRelationType: 'number',
      customerPk: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

