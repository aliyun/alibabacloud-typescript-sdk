// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIncidentImpactProductsResponseBodyDataProductName extends $dara.Model {
  en?: string;
  zh?: string;
  static names(): { [key: string]: string } {
    return {
      en: 'En',
      zh: 'Zh',
    };
  }

  static types(): { [key: string]: any } {
    return {
      en: 'string',
      zh: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIncidentImpactProductsResponseBodyData extends $dara.Model {
  productCode?: string;
  productName?: ListIncidentImpactProductsResponseBodyDataProductName;
  static names(): { [key: string]: string } {
    return {
      productCode: 'ProductCode',
      productName: 'ProductName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      productCode: 'string',
      productName: ListIncidentImpactProductsResponseBodyDataProductName,
    };
  }

  validate() {
    if(this.productName && typeof (this.productName as any).validate === 'function') {
      (this.productName as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIncidentImpactProductsResponseBody extends $dara.Model {
  code?: number;
  /**
   * @remarks
   * 影响产品列表
   */
  data?: ListIncidentImpactProductsResponseBodyData[];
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
      data: { 'type': 'array', 'itemType': ListIncidentImpactProductsResponseBodyData },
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

