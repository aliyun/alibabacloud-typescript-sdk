// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SearchCityPageResponseBodyDataCities extends $dara.Model {
  /**
   * @remarks
   * The Chinese name.
   * 
   * @example
   * 北京市
   */
  cnName?: string;
  /**
   * @remarks
   * The city code.
   * 
   * @example
   * 110100
   */
  code?: number;
  /**
   * @remarks
   * The country code.
   * 
   * @example
   * 156
   */
  country?: number;
  /**
   * @remarks
   * The country code based on ISO 3166-1 alpha-2.
   * 
   * @example
   * CN
   */
  countryCode?: string;
  /**
   * @remarks
   * The English name.
   * 
   * @example
   * Beijing
   */
  enName?: string;
  /**
   * @remarks
   * The administrative level.
   * 
   * @example
   * 3
   */
  level?: number;
  /**
   * @remarks
   * The code of the parent city.
   * 
   * @example
   * 110000
   */
  parentCode?: number;
  /**
   * @remarks
   * The region.
   * 
   * @example
   * 1
   */
  region?: number;
  /**
   * @remarks
   * The type.
   * 
   * @example
   * 1
   */
  type?: number;
  static names(): { [key: string]: string } {
    return {
      cnName: 'CnName',
      code: 'Code',
      country: 'Country',
      countryCode: 'CountryCode',
      enName: 'EnName',
      level: 'Level',
      parentCode: 'ParentCode',
      region: 'Region',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cnName: 'string',
      code: 'number',
      country: 'number',
      countryCode: 'string',
      enName: 'string',
      level: 'number',
      parentCode: 'number',
      region: 'number',
      type: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SearchCityPageResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of cities.
   * 
   * @example
   * []
   */
  cities?: SearchCityPageResponseBodyDataCities[];
  /**
   * @remarks
   * Indicates whether a next page is available.
   * 
   * @example
   * true
   */
  hasNext?: boolean;
  /**
   * @remarks
   * The total count.
   * 
   * @example
   * 100
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      cities: 'Cities',
      hasNext: 'HasNext',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cities: { 'type': 'array', 'itemType': SearchCityPageResponseBodyDataCities },
      hasNext: 'boolean',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.cities)) {
      $dara.Model.validateArray(this.cities);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SearchCityPageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business data.
   */
  data?: SearchCityPageResponseBodyData;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * CityCodeRequired
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * The city code cannot be empty
   */
  errorMsg?: string;
  /**
   * @remarks
   * The unique ID of the request.
   * 
   * @example
   * 260E4F99-983D-1919-834C-5C42E98E5B2B
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * TraceId
   * 
   * @example
   * TraceId
   */
  tracerId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMsg: 'ErrorMsg',
      requestId: 'RequestId',
      success: 'Success',
      tracerId: 'TracerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: SearchCityPageResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      requestId: 'string',
      success: 'boolean',
      tracerId: 'string',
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

