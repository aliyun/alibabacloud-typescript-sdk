// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SaveAppProductAtomicResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Indicates whether a record was created.
   * 
   * @example
   * true
   */
  created?: boolean;
  /**
   * @remarks
   * The saved product main record.
   * 
   * @example
   * {"id":"c45ac3e8-e885-4b8f-91c9-b5b9a3103c21","title":"Recycled paper bag","slug":"paper-bag","status":"draft","revision":3}
   */
  product?: { [key: string]: any };
  /**
   * @remarks
   * The product-category association records returned in this save operation.
   */
  productCategoryLinks?: { [key: string]: any }[];
  /**
   * @remarks
   * The SKU records returned in this save operation.
   */
  productSkus?: { [key: string]: any }[];
  /**
   * @remarks
   * The record version number after the operation is completed. You can use this version number for the next version check.
   * 
   * @example
   * 3
   */
  revision?: number;
  static names(): { [key: string]: string } {
    return {
      created: 'Created',
      product: 'Product',
      productCategoryLinks: 'ProductCategoryLinks',
      productSkus: 'ProductSkus',
      revision: 'Revision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      created: 'boolean',
      product: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      productCategoryLinks: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      productSkus: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      revision: 'number',
    };
  }

  validate() {
    if(this.product) {
      $dara.Model.validateMap(this.product);
    }
    if(Array.isArray(this.productCategoryLinks)) {
      $dara.Model.validateArray(this.productCategoryLinks);
    }
    if(Array.isArray(this.productSkus)) {
      $dara.Model.validateArray(this.productSkus);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SaveAppProductAtomicResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code returned when the request fails.
   * 
   * @example
   * SITE_ACCESS_DENIED
   */
  code?: string;
  /**
   * @remarks
   * The result of saving the product, its categories, and its specifications in a single transaction.
   */
  data?: SaveAppProductAtomicResponseBodyData;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * No permissions to access the target site
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request. You can use this ID for troubleshooting.
   * 
   * @example
   * 2BF206B1-8ACB-48D1-9578-3BEF56881FC9
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. For batch operations, also check the processing result of each record.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: SaveAppProductAtomicResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

