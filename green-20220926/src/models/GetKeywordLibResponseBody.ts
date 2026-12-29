// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetKeywordLibResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the word distance limit for combined words is enabled.
   */
  distanceEnabled?: boolean;
  /**
   * @remarks
   * The word distance for combined words, which is the maximum number of characters allowed between keywords in a combined word (&). Valid values: 1 to 20000. The default value is 20 when the word distance feature is enabled but not explicitly configured. The value is null when the feature is disabled.
   * 
   * @example
   * 20
   */
  distanceValue?: number;
  /**
   * @remarks
   * The last modification time.
   * 
   * @example
   * 2024-01-29 10:26:00
   */
  gmtModified?: string;
  /**
   * @remarks
   * The number of keywords.
   * 
   * @example
   * 100
   */
  keywordCount?: string;
  /**
   * @remarks
   * The ID of the keyword library.
   * 
   * @example
   * customxx_xxx
   */
  libId?: string;
  /**
   * @remarks
   * The name of the library.
   * 
   * @example
   * Test keyword library
   */
  libName?: string;
  /**
   * @remarks
   * The match mode. sentence indicates exact match, where a hit occurs when the text is exactly identical to the keyword. contain indicates partial match, where a hit occurs when the text contains the keyword. The default value is contain.
   * 
   * @example
   * contain
   */
  matchMode?: string;
  /**
   * @remarks
   * The preprocessing list of the library. An empty array is returned if ServiceCode is not provided or no preprocessing is configured.
   */
  preprocessList?: string[];
  /**
   * @remarks
   * The ID of the primary account.
   * 
   * @example
   * 1825457112123838
   */
  uid?: string;
  static names(): { [key: string]: string } {
    return {
      distanceEnabled: 'DistanceEnabled',
      distanceValue: 'DistanceValue',
      gmtModified: 'GmtModified',
      keywordCount: 'KeywordCount',
      libId: 'LibId',
      libName: 'LibName',
      matchMode: 'MatchMode',
      preprocessList: 'PreprocessList',
      uid: 'Uid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      distanceEnabled: 'boolean',
      distanceValue: 'number',
      gmtModified: 'string',
      keywordCount: 'string',
      libId: 'string',
      libName: 'string',
      matchMode: 'string',
      preprocessList: { 'type': 'array', 'itemType': 'string' },
      uid: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.preprocessList)) {
      $dara.Model.validateArray(this.preprocessList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetKeywordLibResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * 200
   */
  code?: number;
  /**
   * @remarks
   * The returned data.
   */
  data?: GetKeywordLibResponseBodyData;
  /**
   * @remarks
   * The detailed description of the error code.
   * 
   * @example
   * OK
   */
  msg?: string;
  /**
   * @remarks
   * The ID assigned by the backend to uniquely identify the request. You can use this ID to troubleshoot issues.
   * 
   * @example
   * AAAAAA-BBBB-CCCCC-DDDD-EEEEEEEE****
   */
  requestId?: string;
  /**
   * @remarks
   * The success indicator.
   * 
   * @example
   * True
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      msg: 'Msg',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'number',
      data: GetKeywordLibResponseBodyData,
      msg: 'string',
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

