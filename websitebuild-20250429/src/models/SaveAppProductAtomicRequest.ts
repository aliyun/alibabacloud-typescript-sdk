// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SaveAppProductAtomicRequest extends $dara.Model {
  /**
   * @remarks
   * The business ID of the target site. Use a site that the current account has permissions to manage and where the standard CMS is initialized.
   * 
   * @example
   * WS20261215090000000001
   */
  bizId?: string;
  /**
   * @remarks
   * The list of category UUIDs to associate with the product.
   */
  categoryIds?: string[];
  /**
   * @remarks
   * The idempotency token used to identify the same creation request. Keep the token and request content unchanged during retries.
   * 
   * @example
   * catalog-001-create-01
   */
  clientToken?: string;
  /**
   * @remarks
   * Required when modifying a versioned record. Use the revision returned when reading the record. If a version conflict occurs, re-read the record first.
   * 
   * @example
   * 2
   */
  expectedRevision?: number;
  /**
   * @remarks
   * The synchronization identifier of the product in the external system, used for subsequent lookups by business key.
   * 
   * @example
   * catalog-001
   */
  externalSyncKey?: string;
  /**
   * @remarks
   * The writable fields of the product primary record. When creating a product, provide at least the title and slug.
   * 
   * @example
   * {"title":"Recycled paper bag","slug":"paper-bag","status":"draft"}
   */
  product?: { [key: string]: any };
  /**
   * @remarks
   * The UUID of the product to update. Provide this parameter along with ExpectedRevision when updating a product. Omit both parameters when creating a product.
   * 
   * @example
   * c45ac3e8-e885-4b8f-91c9-b5b9a3103c21
   */
  productId?: string;
  /**
   * @remarks
   * The product specification details. Each object describes a SKU and uses fields such as sku_code, spec_key, and price.
   */
  skus?: { [key: string]: any }[];
  /**
   * @remarks
   * The synchronization mode for child items. Use patch_children for partial updates and replace_children for full replacements. Provide all child items when performing a full replacement.
   * 
   * @example
   * patch_children
   */
  syncMode?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      categoryIds: 'CategoryIds',
      clientToken: 'ClientToken',
      expectedRevision: 'ExpectedRevision',
      externalSyncKey: 'ExternalSyncKey',
      product: 'Product',
      productId: 'ProductId',
      skus: 'Skus',
      syncMode: 'SyncMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      categoryIds: { 'type': 'array', 'itemType': 'string' },
      clientToken: 'string',
      expectedRevision: 'number',
      externalSyncKey: 'string',
      product: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      productId: 'string',
      skus: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      syncMode: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.categoryIds)) {
      $dara.Model.validateArray(this.categoryIds);
    }
    if(this.product) {
      $dara.Model.validateMap(this.product);
    }
    if(Array.isArray(this.skus)) {
      $dara.Model.validateArray(this.skus);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

