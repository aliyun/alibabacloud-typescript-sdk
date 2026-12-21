// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUserClawInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID for exact filtering. If you do not specify this parameter, all matched instances are returned.
   * 
   * @example
   * b7e2f9a4c1d84e6f9a0b3c5d7e8f1a2b
   */
  clawId?: string;
  /**
   * @remarks
   * The page number. Default value: 1. Note: The server currently only echoes this value and does not actually paginate the list.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * A reserved parameter. The current version of the server does not use this parameter. Specifying this parameter does not take effect.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The number of entries to return on each page. Default value: 20. Note: The server currently only echoes this value and does not actually paginate the list. All matched instances are returned.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The source IP address of the request. You do not need to specify this parameter. The system automatically retrieves it.
   * 
   * @example
   * 1.2.XXX.XXX
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      clawId: 'ClawId',
      currentPage: 'CurrentPage',
      lang: 'Lang',
      pageSize: 'PageSize',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clawId: 'string',
      currentPage: 'number',
      lang: 'string',
      pageSize: 'number',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

