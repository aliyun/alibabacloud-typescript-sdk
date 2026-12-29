// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListServiceIncidentsResponseBodyDataApiPagination extends $dara.Model {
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

export class ListServiceIncidentsResponseBodyDataDataImpactProductsProductName extends $dara.Model {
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

export class ListServiceIncidentsResponseBodyDataDataImpactProducts extends $dara.Model {
  productCode?: string;
  productName?: ListServiceIncidentsResponseBodyDataDataImpactProductsProductName;
  static names(): { [key: string]: string } {
    return {
      productCode: 'ProductCode',
      productName: 'ProductName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      productCode: 'string',
      productName: ListServiceIncidentsResponseBodyDataDataImpactProductsProductName,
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

export class ListServiceIncidentsResponseBodyDataDataImpactRegionsRegionName extends $dara.Model {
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

export class ListServiceIncidentsResponseBodyDataDataImpactRegions extends $dara.Model {
  regionCode?: string;
  regionName?: ListServiceIncidentsResponseBodyDataDataImpactRegionsRegionName;
  static names(): { [key: string]: string } {
    return {
      regionCode: 'RegionCode',
      regionName: 'RegionName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      regionCode: 'string',
      regionName: ListServiceIncidentsResponseBodyDataDataImpactRegionsRegionName,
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

export class ListServiceIncidentsResponseBodyDataDataTitle extends $dara.Model {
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

export class ListServiceIncidentsResponseBodyDataData extends $dara.Model {
  gmtCreateTimeStamp?: number;
  impactProducts?: ListServiceIncidentsResponseBodyDataDataImpactProducts[];
  impactRegions?: ListServiceIncidentsResponseBodyDataDataImpactRegions[];
  lastUpdateTimeStamp?: number;
  /**
   * @remarks
   * 事件类型，service_failure为服务异常
   */
  phdType?: string;
  startTimeStamp?: number;
  /**
   * @remarks
   * 状态，1处理中，2已完成
   */
  status?: number;
  title?: ListServiceIncidentsResponseBodyDataDataTitle;
  /**
   * @remarks
   * 事件单号
   */
  vid?: string;
  static names(): { [key: string]: string } {
    return {
      gmtCreateTimeStamp: 'GmtCreateTimeStamp',
      impactProducts: 'ImpactProducts',
      impactRegions: 'ImpactRegions',
      lastUpdateTimeStamp: 'LastUpdateTimeStamp',
      phdType: 'PhdType',
      startTimeStamp: 'StartTimeStamp',
      status: 'Status',
      title: 'Title',
      vid: 'Vid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gmtCreateTimeStamp: 'number',
      impactProducts: { 'type': 'array', 'itemType': ListServiceIncidentsResponseBodyDataDataImpactProducts },
      impactRegions: { 'type': 'array', 'itemType': ListServiceIncidentsResponseBodyDataDataImpactRegions },
      lastUpdateTimeStamp: 'number',
      phdType: 'string',
      startTimeStamp: 'number',
      status: 'number',
      title: ListServiceIncidentsResponseBodyDataDataTitle,
      vid: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.impactProducts)) {
      $dara.Model.validateArray(this.impactProducts);
    }
    if(Array.isArray(this.impactRegions)) {
      $dara.Model.validateArray(this.impactRegions);
    }
    if(this.title && typeof (this.title as any).validate === 'function') {
      (this.title as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListServiceIncidentsResponseBodyData extends $dara.Model {
  apiPagination?: ListServiceIncidentsResponseBodyDataApiPagination;
  data?: ListServiceIncidentsResponseBodyDataData[];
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
      apiPagination: ListServiceIncidentsResponseBodyDataApiPagination,
      data: { 'type': 'array', 'itemType': ListServiceIncidentsResponseBodyDataData },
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

export class ListServiceIncidentsResponseBody extends $dara.Model {
  code?: number;
  /**
   * @remarks
   * 分页的服务异常事件列表
   */
  data?: ListServiceIncidentsResponseBodyData;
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
      data: ListServiceIncidentsResponseBodyData,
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

