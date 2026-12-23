// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeApiListResponseBodyApiList extends $dara.Model {
  /**
   * @remarks
   * The link to the API references of the Alibaba Cloud service.
   * 
   * @example
   * https://xxxxx
   */
  docUrl?: string;
  /**
   * @example
   * false
   */
  hideFlag?: boolean;
  /**
   * @remarks
   * The POP code of the Alibaba Cloud service.
   * 
   * @example
   * Sas
   */
  popCode?: string;
  /**
   * @remarks
   * The name of the Alibaba Cloud service.
   * 
   * @example
   * Cloud Security Center
   */
  productName?: string;
  /**
   * @example
   * {"default":"https://api.example.com","full":"https://api.example.com/v1"}
   */
  requestUrl?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      docUrl: 'DocUrl',
      hideFlag: 'HideFlag',
      popCode: 'PopCode',
      productName: 'ProductName',
      requestUrl: 'RequestUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      docUrl: 'string',
      hideFlag: 'boolean',
      popCode: 'string',
      productName: 'string',
      requestUrl: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.requestUrl) {
      $dara.Model.validateMap(this.requestUrl);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeApiListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The information about the service.
   */
  apiList?: DescribeApiListResponseBodyApiList[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 4A15D31E-B38B-5F7F-8DC0-1C74408875AA
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      apiList: 'ApiList',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiList: { 'type': 'array', 'itemType': DescribeApiListResponseBodyApiList },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.apiList)) {
      $dara.Model.validateArray(this.apiList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

