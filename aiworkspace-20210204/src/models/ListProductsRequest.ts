// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListProductsRequest extends $dara.Model {
  /**
   * @remarks
   * The comma-separated commodity codes.
   * 
   * @example
   * PAI_isolate
   */
  productCodes?: string;
  /**
   * @remarks
   * The comma-separated service codes.
   * 
   * @example
   * oss
   */
  serviceCodes?: string;
  /**
   * @remarks
   * Specifies whether to return detailed information. Default value: false.
   * 
   * @example
   * false
   */
  verbose?: boolean;
  static names(): { [key: string]: string } {
    return {
      productCodes: 'ProductCodes',
      serviceCodes: 'ServiceCodes',
      verbose: 'Verbose',
    };
  }

  static types(): { [key: string]: any } {
    return {
      productCodes: 'string',
      serviceCodes: 'string',
      verbose: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

