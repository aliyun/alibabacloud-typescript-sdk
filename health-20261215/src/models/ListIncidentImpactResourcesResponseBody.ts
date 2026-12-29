// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIncidentImpactResourcesResponseBodyDataApiPagination extends $dara.Model {
  limit?: number;
  page?: number;
  static names(): { [key: string]: string } {
    return {
      limit: 'Limit',
      page: 'Page',
    };
  }

  static types(): { [key: string]: any } {
    return {
      limit: 'number',
      page: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIncidentImpactResourcesResponseBodyDataDataProductProductName extends $dara.Model {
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

export class ListIncidentImpactResourcesResponseBodyDataDataProduct extends $dara.Model {
  productCode?: string;
  productName?: ListIncidentImpactResourcesResponseBodyDataDataProductProductName;
  static names(): { [key: string]: string } {
    return {
      productCode: 'ProductCode',
      productName: 'ProductName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      productCode: 'string',
      productName: ListIncidentImpactResourcesResponseBodyDataDataProductProductName,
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

export class ListIncidentImpactResourcesResponseBodyDataDataRegionRegionName extends $dara.Model {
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

export class ListIncidentImpactResourcesResponseBodyDataDataRegion extends $dara.Model {
  regionCode?: string;
  regionName?: ListIncidentImpactResourcesResponseBodyDataDataRegionRegionName;
  static names(): { [key: string]: string } {
    return {
      regionCode: 'RegionCode',
      regionName: 'RegionName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      regionCode: 'string',
      regionName: ListIncidentImpactResourcesResponseBodyDataDataRegionRegionName,
    };
  }

  validate() {
    if(this.regionName && typeof (this.regionName as any).validate === 'function') {
      (this.regionName as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIncidentImpactResourcesResponseBodyDataData extends $dara.Model {
  product?: ListIncidentImpactResourcesResponseBodyDataDataProduct;
  region?: ListIncidentImpactResourcesResponseBodyDataDataRegion;
  resourceId?: string;
  static names(): { [key: string]: string } {
    return {
      product: 'Product',
      region: 'Region',
      resourceId: 'ResourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      product: ListIncidentImpactResourcesResponseBodyDataDataProduct,
      region: ListIncidentImpactResourcesResponseBodyDataDataRegion,
      resourceId: 'string',
    };
  }

  validate() {
    if(this.product && typeof (this.product as any).validate === 'function') {
      (this.product as any).validate();
    }
    if(this.region && typeof (this.region as any).validate === 'function') {
      (this.region as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIncidentImpactResourcesResponseBodyData extends $dara.Model {
  apiPagination?: ListIncidentImpactResourcesResponseBodyDataApiPagination;
  data?: ListIncidentImpactResourcesResponseBodyDataData[];
  total?: number;
  static names(): { [key: string]: string } {
    return {
      apiPagination: 'ApiPagination',
      data: 'Data',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiPagination: ListIncidentImpactResourcesResponseBodyDataApiPagination,
      data: { 'type': 'array', 'itemType': ListIncidentImpactResourcesResponseBodyDataData },
      total: 'number',
    };
  }

  validate() {
    if(this.apiPagination && typeof (this.apiPagination as any).validate === 'function') {
      (this.apiPagination as any).validate();
    }
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIncidentImpactResourcesResponseBody extends $dara.Model {
  code?: number;
  /**
   * @remarks
   * 分页的影响资源列表
   */
  data?: ListIncidentImpactResourcesResponseBodyData;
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
      data: ListIncidentImpactResourcesResponseBodyData,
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

