// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListContextModelsResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The time when the model was created. The time is in RFC 3339 UTC format, such as 2026-07-09T05:33:37Z.
   * 
   * @example
   * 2026-07-09T05:33:37Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The description of the model. The description can be up to 1,024 characters in length. If no description is specified, an empty string "" is returned.
   * 
   * @example
   * End-to-end coverage from order creation to payment
   */
  description?: string;
  /**
   * @remarks
   * The display name. If no display name is set, an empty string `""` is returned, and the value is not backfilled with `name`. When displaying the name, use `displayName || name` as a fallback.
   * 
   * @example
   * Order analysis model
   */
  displayName?: string;
  /**
   * @remarks
   * The identifier of the context model. The identifier is unique within the same Alibaba Cloud account and cannot be modified after creation. It can be passed as a path parameter to operations such as GetContextModel.
   * 
   * @example
   * orders
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      description: 'description',
      displayName: 'displayName',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'string',
      description: 'string',
      displayName: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListContextModelsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of context model summaries on the current page, sorted in descending order of update time. If no matches are found or the page number is out of bounds, an empty array [] is returned. The summaries do not include `sources` and `updatedAt`. To obtain complete information, call GetContextModel.
   */
  items?: ListContextModelsResponseBodyItems[];
  /**
   * @remarks
   * The actual page number that takes effect. If the specified page number is less than 1, it is processed as 1.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The actual page size that takes effect. If the specified value is less than 1, the default value 20 is used. If the specified value is greater than 1000, it is processed as 1000.
   * 
   * @example
   * 20
   */
  size?: number;
  /**
   * @remarks
   * The total number of context models that meet the filter conditions. This value is not affected by pagination.
   * 
   * @example
   * 4
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      items: 'items',
      page: 'page',
      size: 'size',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': ListContextModelsResponseBodyItems },
      page: 'number',
      size: 'number',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

