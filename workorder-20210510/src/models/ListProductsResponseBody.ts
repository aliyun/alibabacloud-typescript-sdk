// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListProductsResponseBodyDataRoots extends $dara.Model {
  categoryId?: number;
  categoryName?: string;
  static names(): { [key: string]: string } {
    return {
      categoryId: 'CategoryId',
      categoryName: 'CategoryName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryId: 'number',
      categoryName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListProductsResponseBodyData extends $dara.Model {
  orderNumber?: number;
  roots?: ListProductsResponseBodyDataRoots[];
  topCategoryId?: number;
  topCategoryName?: string;
  static names(): { [key: string]: string } {
    return {
      orderNumber: 'OrderNumber',
      roots: 'Roots',
      topCategoryId: 'TopCategoryId',
      topCategoryName: 'TopCategoryName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      orderNumber: 'number',
      roots: { 'type': 'array', 'itemType': ListProductsResponseBodyDataRoots },
      topCategoryId: 'number',
      topCategoryName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.roots)) {
      $dara.Model.validateArray(this.roots);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListProductsResponseBody extends $dara.Model {
  code?: number;
  data?: ListProductsResponseBodyData[];
  message?: string;
  requestId?: string;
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
      code: 'number',
      data: { 'type': 'array', 'itemType': ListProductsResponseBodyData },
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

